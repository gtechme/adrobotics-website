import { afterEach, describe, expect, it, vi } from 'vitest'
import { graphConfig, graphMessage, sendWithGraph } from '@/email/graph'

const config = { tenantId: 'tenant-1', clientId: 'client-1', clientSecret: 'secret-1', from: 'website@example.com', fromName: 'Site' }
const message = { to: ['a@example.com', 'b@example.com'], replyTo: 'visitor@company.com', subject: 'New website enquiry: Jane', text: 'plain', html: '<p>html</p>' }

const json = (body: unknown, status = 200) => new Response(JSON.stringify(body), { status, headers: { 'Content-Type': 'application/json' } })

afterEach(() => vi.unstubAllGlobals())

describe('Microsoft Graph mail', () => {
  it('is off until every required value is set', () => {
    expect(graphConfig({} as NodeJS.ProcessEnv)).toBeNull()
    expect(graphConfig({ GRAPH_TENANT_ID: 't', GRAPH_CLIENT_ID: 'c', GRAPH_CLIENT_SECRET: 's' } as unknown as NodeJS.ProcessEnv)).toBeNull()
    expect(graphConfig({ GRAPH_TENANT_ID: 't', GRAPH_CLIENT_ID: 'c', GRAPH_CLIENT_SECRET: 's', MAIL_FROM: 'f@x.com' } as unknown as NodeJS.ProcessEnv)).toMatchObject({ from: 'f@x.com' })
  })

  it('builds the Graph message: HTML body, every recipient, reply-to the visitor', () => {
    const m = graphMessage(message)
    expect(m.subject).toBe('New website enquiry: Jane')
    expect(m.body).toEqual({ contentType: 'HTML', content: '<p>html</p>' })
    expect(m.toRecipients).toEqual([{ emailAddress: { address: 'a@example.com' } }, { emailAddress: { address: 'b@example.com' } }])
    expect(m.replyTo).toEqual([{ emailAddress: { address: 'visitor@company.com' } }])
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
