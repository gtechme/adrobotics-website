import { createHash } from 'crypto'
import type { CollectionAfterChangeHook, CollectionConfig, Payload, PayloadHandler } from 'payload'
import { enquiryEmail } from '../email/enquiry'
import { isMailConfigured } from '../email/graph'
import { recipientDomains } from '../globals/EnquirySettings'
import { isEmail, isFreeMail, personalEmailAllowed } from '../lib/freeMail'
import { turnstileEnabled, verifyTurnstile } from '../lib/turnstile'

/* ---------- the public endpoint the contact form posts to: POST /api/contact-submissions/submit ---------- */

// A per-visitor limit kept in the database (Payload's key-value store), so it holds across server instances and
// restarts. The visitor's address is stored only as a salted hash. It is "read, then write", so a burst of
// simultaneous requests can slip one or two past the limit; that is acceptable here.
const WINDOW_MS = 10 * 60 * 1000
const MAX_PER_WINDOW = 5

async function limited(payload: Payload, ip: string): Promise<boolean> {
  const key = `rate:contact:${createHash('sha256').update(`${ip}|${process.env.PAYLOAD_SECRET || ''}`).digest('hex').slice(0, 32)}`
  const now = Date.now()
  try {
    const recent = ((await payload.kv.get<number[]>(key)) || []).filter((t) => now - t < WINDOW_MS)
    if (recent.length >= MAX_PER_WINDOW) return true
    await payload.kv.set(key, [...recent, now])
    return false
  } catch (err) {
    // a problem with the limiter must not take the form down
    payload.logger.error({ err }, 'Contact form: the rate limit could not be checked')
    return false
  }
}

// Text typed by a visitor: no line breaks or control characters (the name goes into the email's subject line),
// trimmed, and capped in length. The message is the one field that keeps its line breaks (see `message` below).
const str = (v: unknown, max = 200) =>
  typeof v === 'string' ? v.replace(/[\u0000-\u001f\u007f\u2028\u2029]+/g, ' ').replace(/\s+/g, ' ').trim().slice(0, max) : ''

// The optional message: line breaks are kept (at most two in a row), every other control character is removed,
// and it is capped at MESSAGE_MAX characters. It is only ever shown as plain text, in the admin and in the email.
const MESSAGE_MAX = 2000
const message = (v: unknown) =>
  typeof v === 'string'
    ? v
        .replace(/\r\n?/g, '\n')
        .replace(/[\u0000-\u0009\u000b-\u001f\u007f\u2028\u2029]+/g, ' ')
        .replace(/[^\S\n]+/g, ' ')
        .replace(/ ?\n ?/g, '\n')
        .replace(/\n{3,}/g, '\n\n')
        .trim()
        .slice(0, MESSAGE_MAX)
    : ''

const submit: PayloadHandler = async (req) => {
  let body: Record<string, unknown> = {}
  try {
    body = (await req.json?.()) as Record<string, unknown>
  } catch {
    return Response.json({ ok: false, message: 'Please complete the highlighted fields.' }, { status: 400 })
  }

  // the form has a field people never see; only automated senders fill it in. Pretend it worked and store nothing.
  if (str(body.company_website)) return Response.json({ ok: true })

  const ip = (req.headers.get('x-forwarded-for') || '').split(',')[0].trim() || req.headers.get('x-real-ip') || 'unknown'
  if (await limited(req.payload, ip)) return Response.json({ ok: false, message: 'Too many enquiries from this connection. Please try again later.' }, { status: 429 })

  // CAPTCHA (Cloudflare Turnstile), when its keys are set: the browser's token is checked with Cloudflare
  if (turnstileEnabled()) {
    const human = await verifyTurnstile(str(body.turnstile_token, 4096), ip)
    if (!human) return Response.json({ ok: false, message: 'We could not confirm you are not a robot. Please try again.' }, { status: 400 })
  }

  try {
    await req.payload.create({
      collection: 'contact-submissions',
      // only these three come from the visitor; status and the email record are set by the server
      data: { name: str(body.name), email: str(body.email, 320), message: message(body.message) || undefined },
      req,
      overrideAccess: true,
    })
    return Response.json({ ok: true })
  } catch (err) {
    const e = err as { name?: string; data?: { errors?: { message?: string }[] } }
    if (e?.name === 'ValidationError') {
      return Response.json({ ok: false, message: e.data?.errors?.[0]?.message || 'Please complete the highlighted fields.' }, { status: 422 })
    }
    req.payload.logger.error({ err }, 'Contact form: the enquiry could not be saved')
    return Response.json({ ok: false }, { status: 500 })
  }
}

/* ---------- after an enquiry is saved: email the people listed under Enquiry emails ---------- */

const notify: CollectionAfterChangeHook = async ({ doc, operation, req }) => {
  if (operation !== 'create') return doc
  const { payload } = req
  let result: 'sent' | 'failed' | 'not_set_up' | 'no_recipients' = 'failed'
  try {
    const settings = await payload.findGlobal({ slug: 'enquiry-settings', overrideAccess: true })
    const allowed = recipientDomains()
    const to = (settings.recipients || [])
      .map((r) => r.email)
      .filter(Boolean)
      // only the configured company domains, even for an address saved before the rule was switched on
      .filter((email) => !allowed.length || allowed.includes(email.split('@')[1]?.toLowerCase() || ''))
    if (!to.length) result = 'no_recipients'
    else {
      const { text, html, attachments } = enquiryEmail(doc)
      await payload.sendEmail({ to, replyTo: doc.email, subject: `${settings.subject || 'New website enquiry'}: ${doc.name}`, text, html, attachments })
      result = isMailConfigured() ? 'sent' : 'not_set_up'
    }
  } catch (err) {
    // the enquiry is already saved; a mail problem must never lose it or show the visitor an error
    payload.logger.error({ err }, `Contact form: the notification email for enquiry ${doc.id} failed`)
  }
  try {
    await payload.update({ collection: 'contact-submissions', id: doc.id, data: { notification: result }, req, overrideAccess: true })
  } catch (err) {
    payload.logger.error({ err }, `Contact form: could not record the email result for enquiry ${doc.id}`)
  }
  return { ...doc, notification: result }
}

/** Enquiries sent from the contact form. The public can only send one through the endpoint above. */
export const ContactSubmissions: CollectionConfig = {
  slug: 'contact-submissions',
  labels: { singular: 'Enquiry', plural: 'Enquiries' },
  access: {
    create: ({ req }) => Boolean(req.user),
    read: ({ req }) => Boolean(req.user),
    update: ({ req }) => Boolean(req.user),
    delete: ({ req }) => Boolean(req.user),
  },
  admin: {
    hideAPIURL: true,
    group: 'Enquiries',
    useAsTitle: 'email',
    defaultColumns: ['name', 'email', 'status', 'createdAt'],
    description: 'What visitors send through the contact form, newest first. Each one is also emailed to the people listed under Enquiry emails.',
  },
  defaultSort: '-createdAt',
  endpoints: [{ path: '/submit', method: 'post', handler: submit }],
  hooks: { afterChange: [notify] },
  fields: [
    { name: 'name', type: 'text', required: true, maxLength: 200 },
    {
      name: 'email',
      type: 'email',
      label: 'Company email',
      required: true,
      validate: (value: string | null | undefined) => {
        if (!value || !isEmail(value)) return 'Please check the email address.'
        if (!personalEmailAllowed() && isFreeMail(value)) return 'Please use your company email address.'
        return true
      },
    },
    { name: 'message', type: 'textarea', label: 'Message', maxLength: MESSAGE_MAX, admin: { description: 'Optional on the form, so it can be empty.' } },
    {
      name: 'status',
      type: 'select',
      label: 'Status',
      defaultValue: 'new',
      options: [
        { label: 'New', value: 'new' },
        { label: 'Replied', value: 'replied' },
        { label: 'Closed', value: 'closed' },
      ],
      admin: { position: 'sidebar', description: 'For the team to keep track. Change it once someone has answered.' },
    },
    {
      name: 'notification',
      type: 'select',
      label: 'Notification email',
      options: [
        { label: 'Sent', value: 'sent' },
        { label: 'Failed (see the server log)', value: 'failed' },
        { label: 'Not sent: email is not set up on the server yet', value: 'not_set_up' },
        { label: 'Not sent: no addresses under Enquiry emails', value: 'no_recipients' },
      ],
      admin: { position: 'sidebar', readOnly: true, description: 'Whether the team was emailed about this enquiry. Set automatically.' },
    },
  ],
}
