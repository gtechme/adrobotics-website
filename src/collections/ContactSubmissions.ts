import type { CollectionAfterChangeHook, CollectionConfig, PayloadHandler } from 'payload'
import { enquiryEmail } from '../email/enquiry'
import { isMailConfigured } from '../email/graph'
import { isFreeMail } from '../lib/freeMail'

/* ---------- the public endpoint the contact form posts to: POST /api/contact-submissions/submit ---------- */

// A simple per-visitor limit, kept in memory. It resets when the server restarts and is per server instance,
// which is enough to stop one address hammering the form.
const WINDOW_MS = 10 * 60 * 1000
const MAX_PER_WINDOW = 5
const hits = new Map<string, number[]>()

function limited(ip: string): boolean {
  const now = Date.now()
  const recent = (hits.get(ip) || []).filter((t) => now - t < WINDOW_MS)
  if (recent.length >= MAX_PER_WINDOW) {
    hits.set(ip, recent)
    return true
  }
  recent.push(now)
  hits.set(ip, recent)
  if (hits.size > 5000) for (const [k, v] of hits) if (!v.some((t) => now - t < WINDOW_MS)) hits.delete(k)
  return false
}

const str = (v: unknown, max = 200) => (typeof v === 'string' ? v.trim().slice(0, max) : '')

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
  if (limited(ip)) return Response.json({ ok: false, message: 'Too many enquiries from this connection. Please try again later.' }, { status: 429 })

  try {
    await req.payload.create({
      collection: 'contact-submissions',
      // only these two come from the visitor; status and the email record are set by the server
      data: { name: str(body.name), email: str(body.email, 320) },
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
    const to = (settings.recipients || []).map((r) => r.email).filter(Boolean)
    if (!to.length) result = 'no_recipients'
    else {
      const origin = process.env.SITE_URL || req.headers?.get?.('origin') || `http://${req.headers?.get?.('host') || 'localhost'}`
      const { text, html } = enquiryEmail(doc, `${origin.replace(/\/$/, '')}/admin/collections/contact-submissions/${doc.id}`)
      await payload.sendEmail({ to, replyTo: doc.email, subject: `${settings.subject || 'New website enquiry'}: ${doc.name}`, text, html })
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
        if (!value) return 'Please check the email address.'
        if (isFreeMail(value)) return 'Please use your company email address.'
        return true
      },
    },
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
