import type { GlobalConfig } from 'payload'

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
      fields: [{ name: 'email', type: 'email', label: 'Email address', required: true }],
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
