import { afterEach, describe, expect, it, vi } from 'vitest'
import { createVerify, generateKeyPairSync } from 'crypto'
import { clientAssertion, graphConfig, graphMessage, sendWithGraph, type GraphConfig } from '@/email/graph'

const config: GraphConfig = { tenantId: 'tenant-1', clientId: 'client-1', from: 'website@example.com', fromName: 'Site', auth: { kind: 'secret', clientSecret: 'secret-1' } }
const message = { to: ['a@example.com', 'b@example.com'], replyTo: 'visitor@company.com', subject: 'New website enquiry: Jane', text: 'plain', html: '<p>html</p>' }

const json = (body: unknown, status = 200) => new Response(JSON.stringify(body), { status, headers: { 'Content-Type': 'application/json' } })

afterEach(() => vi.unstubAllGlobals())

describe('Microsoft Graph mail', () => {
  it('is off until every required value is set', () => {
    expect(graphConfig({} as NodeJS.ProcessEnv)).toBeNull()
    expect(graphConfig({ GRAPH_TENANT_ID: 't', GRAPH_CLIENT_ID: 'c', GRAPH_CLIENT_SECRET: 's' } as unknown as NodeJS.ProcessEnv)).toBeNull()
    expect(graphConfig({ GRAPH_TENANT_ID: 't', GRAPH_CLIENT_ID: 'c', GRAPH_CLIENT_SECRET: 's', MAIL_FROM: 'f@x.com' } as unknown as NodeJS.ProcessEnv)).toMatchObject({ from: 'f@x.com', auth: { kind: 'secret' } })
    // app and mailbox but no way of authenticating
    expect(graphConfig({ GRAPH_TENANT_ID: 't', GRAPH_CLIENT_ID: 'c', MAIL_FROM: 'f@x.com' } as unknown as NodeJS.ProcessEnv)).toBeNull()
  })

  it('prefers the certificate when both a certificate and a secret are set', () => {
    const c = graphConfig({
      GRAPH_TENANT_ID: 't', GRAPH_CLIENT_ID: 'c', MAIL_FROM: 'f@x.com', GRAPH_CLIENT_SECRET: 's',
      GRAPH_CERT_PRIVATE_KEY: '-----BEGIN PRIVATE KEY-----\\nabc\\n-----END PRIVATE KEY-----',
      GRAPH_CERT_THUMBPRINT: 'AA:BB:CC:DD:EE:FF:00:11:22:33:44:55:66:77:88:99:AA:BB:CC:DD',
    } as unknown as NodeJS.ProcessEnv)
    expect(c?.auth).toEqual({ kind: 'certificate', privateKey: '-----BEGIN PRIVATE KEY-----\nabc\n-----END PRIVATE KEY-----', thumbprint: 'aabbccddeeff00112233445566778899aabbccdd' })
  })

  it('signs in with a certificate: a signed assertion, and no secret in the request', async () => {
    const { privateKey, publicKey } = generateKeyPairSync('rsa', { modulusLength: 2048 })
    const thumbprint = '00112233445566778899aabbccddeeff00112233'
    const cert: GraphConfig = { ...config, tenantId: 'tenant-cert', auth: { kind: 'certificate', privateKey: privateKey.export({ type: 'pkcs8', format: 'pem' }) as string, thumbprint } }

    // the assertion itself: right header and claims, and a signature the public key accepts
    const jwt = clientAssertion(cert as GraphConfig & { auth: { kind: 'certificate' } })
    const [h, p, sig] = jwt.split('.')
    const header = JSON.parse(Buffer.from(h, 'base64url').toString())
    const claims = JSON.parse(Buffer.from(p, 'base64url').toString())
    expect(header).toEqual({ alg: 'RS256', typ: 'JWT', x5t: Buffer.from(thumbprint, 'hex').toString('base64url') })
    expect(claims.iss).toBe('client-1')
    expect(claims.sub).toBe('client-1')
    expect(claims.aud).toBe('https://login.microsoftonline.com/tenant-cert/oauth2/v2.0/token')
    expect(claims.exp - claims.iat).toBe(600)
    expect(createVerify('RSA-SHA256').update(`${h}.${p}`).verify(publicKey, Buffer.from(sig, 'base64url'))).toBe(true)

    // and the sign-in request carries it instead of a secret
    let form: URLSearchParams | undefined
    vi.stubGlobal('fetch', vi.fn(async (url: string, init: RequestInit) => {
      if (url.includes('login.microsoftonline.com')) {
        form = init.body as URLSearchParams
        return json({ access_token: 'tok-cert', expires_in: 3600 })
      }
      return new Response(null, { status: 202 })
    }))
    await expect(sendWithGraph(cert, message)).resolves.toEqual({ sent: true })
    expect(form?.get('client_assertion_type')).toBe('urn:ietf:params:oauth:client-assertion-type:jwt-bearer')
    expect(form?.get('client_assertion')?.split('.')).toHaveLength(3)
    expect(form?.has('client_secret')).toBe(false)
  })

  it('builds the Graph message: HTML body, every recipient, reply-to the visitor', () => {
    const m = graphMessage(message)
    expect(m.subject).toBe('New website enquiry: Jane')
    expect(m.body).toEqual({ contentType: 'HTML', content: '<p>html</p>' })
    expect(m.toRecipients).toEqual([{ emailAddress: { address: 'a@example.com' } }, { emailAddress: { address: 'b@example.com' } }])
    expect(m.replyTo).toEqual([{ emailAddress: { address: 'visitor@company.com' } }])
  })

  it('carries an inline image as a Graph file attachment, and adds no attachments key without one', () => {
    expect('attachments' in graphMessage(message)).toBe(false)
    const m = graphMessage({ ...message, attachments: [{ filename: 'logo.png', content: 'aGVsbG8=', encoding: 'base64', contentType: 'image/png', cid: 'logo' }] })
    expect(m.attachments).toEqual([
      { '@odata.type': '#microsoft.graph.fileAttachment', name: 'logo.png', contentType: 'image/png', contentBytes: 'aGVsbG8=', contentId: 'logo', isInline: true },
    ])
  })

  it('signs in with the app credentials, then sends from the configured mailbox', async () => {
    const calls: { url: string; init: RequestInit }[] = []
    vi.stubGlobal('fetch', vi.fn(async (url: string, init: RequestInit) => {
      calls.push({ url, init })
      return url.includes('login.microsoftonline.com') ? json({ access_token: 'tok-123', expires_in: 3600 }) : new Response(null, { status: 202 })
    }))

    await expect(sendWithGraph(config, message)).resolves.toEqual({ sent: true })

    expect(calls[0].url).toBe('https://login.microsoftonline.com/tenant-1/oauth2/v2.0/token')
    const form = calls[0].init.body as URLSearchParams
    expect(form.get('grant_type')).toBe('client_credentials')
    expect(form.get('scope')).toBe('https://graph.microsoft.com/.default')
    expect(form.get('client_id')).toBe('client-1')

    expect(calls[1].url).toBe('https://graph.microsoft.com/v1.0/users/website%40example.com/sendMail')
    expect((calls[1].init.headers as Record<string, string>).Authorization).toBe('Bearer tok-123')
    const sent = JSON.parse(calls[1].init.body as string)
    expect(sent.saveToSentItems).toBe(true)
    expect(sent.message.toRecipients).toHaveLength(2)
  })

  it('reports a refusal from Graph as an error', async () => {
    vi.stubGlobal('fetch', vi.fn(async (url: string) =>
      url.includes('login.microsoftonline.com') ? json({ access_token: 'tok', expires_in: 3600 }) : json({ error: { code: 'ErrorAccessDenied' } }, 403),
    ))
    await expect(sendWithGraph({ ...config, tenantId: 'tenant-2' }, message)).rejects.toThrow(/sendMail failed \(403\)/)
  })
})
