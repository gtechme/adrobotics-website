import type { EmailAdapter, SendEmailOptions } from 'payload'

/**
 * Sends email through Microsoft Graph (the client's Microsoft 365), as an application:
 *   1. get a token with the app's id and secret (client-credentials flow);
 *   2. POST /users/{mailbox}/sendMail.
 * The app registration needs the Graph application permission "Mail.Send" with admin consent.
 *
 * Environment:
 *   GRAPH_TENANT_ID, GRAPH_CLIENT_ID, GRAPH_CLIENT_SECRET   the app registration
 *   MAIL_FROM                                               the mailbox the mail is sent from
 *   MAIL_FROM_NAME                                          optional display name
 *
 * Until all four required values are set, nothing is sent: the message is written to the server log instead,
 * so the rest of the site (and Payload's own emails, such as password resets) keeps working in development.
 */

type Address = string | { address?: string; name?: string }

export type GraphConfig = { tenantId: string; clientId: string; clientSecret: string; from: string; fromName: string }

export function graphConfig(env: NodeJS.ProcessEnv = process.env): GraphConfig | null {
  const { GRAPH_TENANT_ID: tenantId, GRAPH_CLIENT_ID: clientId, GRAPH_CLIENT_SECRET: clientSecret, MAIL_FROM: from } = env
  if (!tenantId || !clientId || !clientSecret || !from) return null
  return { tenantId, clientId, clientSecret, from, fromName: env.MAIL_FROM_NAME || 'AD Robotics website' }
}

const list = (value: unknown): Address[] => (value == null ? [] : Array.isArray(value) ? value : [value]) as Address[]

const recipients = (value: unknown) =>
  list(value)
    .flatMap((a): Address[] => (typeof a === 'string' ? a.split(',') : [a]))
    .map((a): { address: string; name?: string } => (typeof a === 'string' ? { address: a.trim() } : { address: a.address || '', name: a.name }))
    .filter((a) => a.address)
    .map((a) => ({ emailAddress: a.name ? { address: a.address, name: a.name } : { address: a.address } }))

/** The Graph "message" for a Payload/nodemailer-style email. */
export function graphMessage(message: SendEmailOptions) {
  const html = typeof message.html === 'string' ? message.html : ''
  const text = typeof message.text === 'string' ? message.text : ''
  return {
    subject: message.subject || '',
    body: html ? { contentType: 'HTML', content: html } : { contentType: 'Text', content: text },
    toRecipients: recipients(message.to),
    ccRecipients: recipients(message.cc),
    bccRecipients: recipients(message.bcc),
    replyTo: recipients(message.replyTo),
  }
}

let cached: { token: string; expires: number; key: string } | null = null

async function token(c: GraphConfig): Promise<string> {
  const key = `${c.tenantId}|${c.clientId}`
  if (cached && cached.key === key && cached.expires > Date.now() + 60_000) return cached.token
  const res = await fetch(`https://login.microsoftonline.com/${encodeURIComponent(c.tenantId)}/oauth2/v2.0/token`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    body: new URLSearchParams({
      client_id: c.clientId,
      client_secret: c.clientSecret,
      scope: 'https://graph.microsoft.com/.default',
      grant_type: 'client_credentials',
    }),
  })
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
