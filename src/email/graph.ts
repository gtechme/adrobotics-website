import { createSign, randomUUID } from 'crypto'
import type { EmailAdapter, SendEmailOptions } from 'payload'

/**
 * Sends email through Microsoft Graph (the client's Microsoft 365), as an application:
 *   1. get a token for the app (client-credentials flow), proving who we are with a certificate or a secret;
 *   2. POST /users/{mailbox}/sendMail.
 * The app registration needs the Graph application permission "Mail.Send" with admin consent, ideally restricted
 * to the one sending mailbox. No redirect URI is involved.
 *
 * Environment:
 *   GRAPH_TENANT_ID, GRAPH_CLIENT_ID      the app registration
 *   MAIL_FROM                             the mailbox the mail is sent from
 *   MAIL_FROM_NAME                        optional display name
 * and one way of authenticating:
 *   GRAPH_CERT_PRIVATE_KEY + GRAPH_CERT_THUMBPRINT   certificate (preferred): our private key, and the SHA-1
 *                                                    thumbprint of the public certificate uploaded to the app
 *   GRAPH_CLIENT_SECRET                              client secret (used only when no certificate is set)
 *
 * Until the app, the mailbox and one way of authenticating are set, nothing is sent: the message is written to
 * the server log instead, so the rest of the site (and Payload's own emails, such as password resets) keeps
 * working in development.
 */

type Address = string | { address?: string; name?: string }

export type GraphAuth = { kind: 'certificate'; privateKey: string; thumbprint: string } | { kind: 'secret'; clientSecret: string }
export type GraphConfig = { tenantId: string; clientId: string; from: string; fromName: string; auth: GraphAuth }

export function graphConfig(env: NodeJS.ProcessEnv = process.env): GraphConfig | null {
  const { GRAPH_TENANT_ID: tenantId, GRAPH_CLIENT_ID: clientId, MAIL_FROM: from } = env
  if (!tenantId || !clientId || !from) return null
  // a key pasted into an environment variable often has its line breaks written as "\n"
  const privateKey = (env.GRAPH_CERT_PRIVATE_KEY || '').replace(/\\n/g, '\n').trim()
  const thumbprint = (env.GRAPH_CERT_THUMBPRINT || '').replace(/[^0-9a-f]/gi, '').toLowerCase()
  let auth: GraphAuth | null = null
  if (privateKey && thumbprint.length === 40) auth = { kind: 'certificate', privateKey, thumbprint }
  else if (env.GRAPH_CLIENT_SECRET) auth = { kind: 'secret', clientSecret: env.GRAPH_CLIENT_SECRET }
  if (!auth) return null
  return { tenantId, clientId, from, fromName: env.MAIL_FROM_NAME || 'AD Robotics website', auth }
}

const tokenUrl = (tenantId: string) => `https://login.microsoftonline.com/${encodeURIComponent(tenantId)}/oauth2/v2.0/token`

const b64url = (input: Buffer | string) => Buffer.from(input).toString('base64url')

/**
 * The signed statement that replaces a client secret: a short-lived JWT, signed with our private key, that
 * Microsoft checks against the public certificate uploaded to the app registration.
 */
export function clientAssertion(c: GraphConfig & { auth: { kind: 'certificate' } }, now = Date.now()): string {
  const header = { alg: 'RS256', typ: 'JWT', x5t: b64url(Buffer.from(c.auth.thumbprint, 'hex')) }
  const seconds = Math.floor(now / 1000)
  const claims = { aud: tokenUrl(c.tenantId), iss: c.clientId, sub: c.clientId, jti: randomUUID(), nbf: seconds - 60, iat: seconds, exp: seconds + 600 }
  const unsigned = `${b64url(JSON.stringify(header))}.${b64url(JSON.stringify(claims))}`
  const signature = createSign('RSA-SHA256').update(unsigned).sign(c.auth.privateKey)
  return `${unsigned}.${b64url(signature)}`
}

const list = (value: unknown): Address[] => (value == null ? [] : Array.isArray(value) ? value : [value]) as Address[]

const recipients = (value: unknown) =>
  list(value)
    .flatMap((a): Address[] => (typeof a === 'string' ? a.split(',') : [a]))
    .map((a): { address: string; name?: string } => (typeof a === 'string' ? { address: a.trim() } : { address: a.address || '', name: a.name }))
    .filter((a) => a.address)
    .map((a) => ({ emailAddress: a.name ? { address: a.address, name: a.name } : { address: a.address } }))

type Attachment = { filename?: string | false; content?: unknown; encoding?: string; contentType?: string; cid?: string }

/**
 * Files carried with the message. Only what the site itself sends is supported: content given as a base64 string
 * or a Buffer. One with a `cid` is an inline image, shown where the HTML says `<img src="cid:...">`.
 */
const attachments = (value: unknown) =>
  (Array.isArray(value) ? (value as Attachment[]) : [])
    .map((a) => ({
      bytes: Buffer.isBuffer(a.content) ? a.content.toString('base64') : typeof a.content === 'string' ? (a.encoding === 'base64' ? a.content : Buffer.from(a.content).toString('base64')) : '',
      a,
    }))
    .filter(({ bytes }) => bytes)
    .map(({ bytes, a }) => ({
      '@odata.type': '#microsoft.graph.fileAttachment',
      name: a.filename || 'attachment',
      contentType: a.contentType || 'application/octet-stream',
      contentBytes: bytes,
      ...(a.cid ? { contentId: a.cid, isInline: true } : {}),
    }))

/** The Graph "message" for a Payload/nodemailer-style email. */
export function graphMessage(message: SendEmailOptions) {
  const html = typeof message.html === 'string' ? message.html : ''
  const text = typeof message.text === 'string' ? message.text : ''
  const files = attachments(message.attachments)
  return {
    subject: message.subject || '',
    body: html ? { contentType: 'HTML', content: html } : { contentType: 'Text', content: text },
    toRecipients: recipients(message.to),
    ccRecipients: recipients(message.cc),
    bccRecipients: recipients(message.bcc),
    replyTo: recipients(message.replyTo),
    ...(files.length ? { attachments: files } : {}),
  }
}

let cached: { token: string; expires: number; key: string } | null = null

async function token(c: GraphConfig): Promise<string> {
  const key = `${c.tenantId}|${c.clientId}|${c.auth.kind}`
  if (cached && cached.key === key && cached.expires > Date.now() + 60_000) return cached.token
  const form = new URLSearchParams({ client_id: c.clientId, scope: 'https://graph.microsoft.com/.default', grant_type: 'client_credentials' })
  if (c.auth.kind === 'certificate') {
    form.set('client_assertion_type', 'urn:ietf:params:oauth:client-assertion-type:jwt-bearer')
    form.set('client_assertion', clientAssertion(c as GraphConfig & { auth: { kind: 'certificate' } }))
  } else {
    form.set('client_secret', c.auth.clientSecret)
  }
  const res = await fetch(tokenUrl(c.tenantId), { method: 'POST', headers: { 'Content-Type': 'application/x-www-form-urlencoded' }, body: form })
  if (!res.ok) throw new Error(`Microsoft sign-in failed (${res.status}): ${(await res.text()).slice(0, 300)}`)
  const data = (await res.json()) as { access_token: string; expires_in: number }
  cached = { token: data.access_token, expires: Date.now() + data.expires_in * 1000, key }
  return cached.token
}

export async function sendWithGraph(c: GraphConfig, message: SendEmailOptions): Promise<{ sent: true }> {
  const send = async () =>
    fetch(`https://graph.microsoft.com/v1.0/users/${encodeURIComponent(c.from)}/sendMail`, {
      method: 'POST',
      headers: { Authorization: `Bearer ${await token(c)}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({ message: graphMessage(message), saveToSentItems: true }),
    })
  let res = await send()
  if (res.status === 401) {
    cached = null // the token was revoked or expired early: sign in once more
    res = await send()
  }
  if (!res.ok) throw new Error(`Microsoft Graph sendMail failed (${res.status}): ${(await res.text()).slice(0, 300)}`)
  return { sent: true }
}

export const isMailConfigured = (): boolean => graphConfig() !== null

export const graphEmailAdapter = (): EmailAdapter<{ sent: boolean }> => ({ payload }) => {
  const c = graphConfig()
  return {
    name: 'microsoft-graph',
    defaultFromAddress: c?.from || 'website@localhost',
    defaultFromName: c?.fromName || 'AD Robotics website',
    sendEmail: async (message) => {
      const live = graphConfig()
      if (!live) {
        payload.logger.info(
          `Email not sent (Microsoft Graph is not set up yet). To: ${JSON.stringify(message.to)} | Subject: ${message.subject}\n${typeof message.text === 'string' ? message.text : ''}`,
        )
        return { sent: false }
      }
      return sendWithGraph(live, message)
    },
  }
}
