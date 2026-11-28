import type { GlobalConfig } from 'payload'

/**
 * The domains enquiries may be sent to, from ENQUIRY_RECIPIENT_DOMAINS (comma-separated, for example
 * "adrobotics.com,unifygroup.ai"). When it is set, the admin refuses any other recipient address, so a signed-in
 * user cannot point enquiries at an outside mailbox. Empty means no restriction (local development).
 */
export const recipientDomains = (env: NodeJS.ProcessEnv = process.env): string[] =>
  (env.ENQUIRY_RECIPIENT_DOMAINS || '').split(',').map((d) => d.trim().toLowerCase().replace(/^@/, '')).filter(Boolean)

/** Who is told about a new enquiry. Signed-in users only: the addresses must not be readable from the public API. */
export const EnquirySettings: GlobalConfig = {
  slug: 'enquiry-settings',
  label: 'Enquiry emails',
  access: { read: ({ req }) => Boolean(req.user), update: ({ req }) => Boolean(req.user) },
  admin: {
    hideAPIURL: true,
    group: 'Enquiries',
    description:
      'When a visitor sends the contact form, the enquiry is saved under Enquiries and an email goes to the people listed here. The visitor does not get an email; they see the success message set on the contact form section of the page.',
  },
  fields: [
    {
      name: 'recipients',
      type: 'array',
      label: 'Send new enquiries to',
      labels: { singular: 'Address', plural: 'Addresses' },
      admin: { description: 'Everyone listed gets each enquiry. With no one listed, enquiries are still saved but no email is sent.' },
      fields: [
        {
          name: 'email',
          type: 'email',
          label: 'Email address',
          required: true,
          validate: (value: string | null | undefined) => {
            if (!value) return 'Enter an email address.'
            const allowed = recipientDomains()
            const domain = value.split('@')[1]?.trim().toLowerCase() || ''
            if (allowed.length && !allowed.includes(domain)) return `Enquiries can only be sent to addresses at ${allowed.join(' or ')}.`
            return true
          },
        },
      ],
    },
    {
      name: 'subject',
      type: 'text',
      label: 'Email subject',
      defaultValue: 'New website enquiry',
      admin: { description: 'The visitor\'s name is added after it, for example "New website enquiry: Jane Smith".' },
    },
  ],
}
