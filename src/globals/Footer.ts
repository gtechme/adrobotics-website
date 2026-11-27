import type { GlobalConfig } from 'payload'
import { headline } from '../fields/headline'
import { LINK_HELP, linkFields } from '../fields/link'
import { networks } from '../collections/SocialPosts'

export const Footer: GlobalConfig = {
  slug: 'footer',
  label: 'Footer (bottom of every page)',
  access: { read: () => true },
  admin: { hideAPIURL: true, group: 'Site-wide' },
  fields: [
    {
      // unnamed tabs: they only group the fields in the admin, the stored data keeps its shape
      type: 'tabs',
      tabs: [
        {
          label: 'Closing line',
          fields: [
            headline({ label: 'Closing line', admin: { description: 'The large line above the footer links.' } }),
          ],
        },
        {
          label: 'Link columns',
          fields: [
            {
              name: 'columns',
              type: 'array',
              label: 'Link columns',
              labels: { singular: 'Column', plural: 'Columns' },
              admin: { description: 'The layout is designed for three columns.' },
              fields: [
                { name: 'label', type: 'text', label: 'Column heading', required: true },
                { name: 'links', type: 'array', label: 'Links', labels: { singular: 'Link', plural: 'Links' }, fields: linkFields() },
              ],
            },
          ],
        },
        {
          label: 'Social links',
          fields: [
            { name: 'followLabel', type: 'text', label: 'Heading above the social links', defaultValue: 'Follow' },
            {
              name: 'social',
              type: 'array',
              label: 'Social links',
              labels: { singular: 'Link', plural: 'Links' },
              admin: { description: 'One tile per network. The layout is designed for four.' },
              fields: [
                {
                  type: 'row',
                  fields: [
                    { name: 'network', type: 'select', options: networks, required: true, admin: { width: '50%' } },
                    { name: 'href', type: 'text', label: 'Link', required: true, admin: { width: '50%', description: `The company's page on that network, starting with https://. ${LINK_HELP}` } },
                  ],
                },
              ],
            },
          ],
        },
        {
          label: 'Copyright and legal',
          fields: [
            { name: 'copyright', type: 'text', label: 'Copyright line', defaultValue: '© 2026. All rights reserved.' },
            { name: 'legal', type: 'array', label: 'Legal links', labels: { singular: 'Link', plural: 'Links' }, admin: { description: 'For example Terms and Privacy, beside the copyright line.' }, fields: linkFields() },
          ],
        },
      ],
    },
  ],
}
