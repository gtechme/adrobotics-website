import type { GlobalConfig } from 'payload'
import { headline } from '../fields/headline'
import { linkFields } from '../fields/link'
import { networks } from '../collections/SocialPosts'

export const Footer: GlobalConfig = {
  slug: 'footer',
  label: 'Footer',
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
              admin: { description: 'The layout is designed for four columns: Solutions, Products, Company and Legal.' },
              fields: [
                { name: 'label', type: 'text', label: 'Column heading', required: true },
                { name: 'links', type: 'array', label: 'Links', labels: { singular: 'Link', plural: 'Links' }, fields: linkFields() },
              ],
            },
          ],
        },
        {
          label: 'Office and social links',
          description: 'The slim row under the link columns: the office on the left, the social links on the right.',
          fields: [
            { name: 'office', type: 'text', label: 'Office line', defaultValue: 'Head office · Abu Dhabi, UAE' },
            {
              name: 'social',
              type: 'array',
              label: 'Social links',
              labels: { singular: 'Link', plural: 'Links' },
              admin: { description: 'Shown as the network names, in this order. Remove one to hide it.' },
              fields: [
                {
                  type: 'row',
                  fields: [
                    { name: 'network', type: 'select', options: networks, required: true, admin: { width: '50%' } },
                    { name: 'href', type: 'text', label: 'Link', required: true, admin: { width: '50%', description: "The company's page on that network, starting with https://. It opens in a new tab." } },
                  ],
                },
              ],
            },
          ],
        },
        {
          label: 'Copyright',
          fields: [
            { name: 'copyright', type: 'text', label: 'Copyright line', defaultValue: '© 2026 AD Robotics. All rights reserved.', admin: { description: 'Beside the logo at the very bottom. The legal links are the fourth link column.' } },
          ],
        },
      ],
    },
  ],
}
