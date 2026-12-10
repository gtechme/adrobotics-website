import type { GlobalConfig } from 'payload'
import { linkFields } from '../fields/link'

export const Header: GlobalConfig = {
  slug: 'header',
  label: 'Menu',
  access: { read: () => true },
  admin: {
    hideAPIURL: true,
    group: 'Site-wide',
    description: 'The links at the top of every page. On phones they open from the menu button, numbered in the same order, followed by the button on the right. The logo is part of the design and is not changed here.',
  },
  fields: [
    {
      name: 'links',
      type: 'array',
      label: 'Menu links',
      labels: { singular: 'Link', plural: 'Links' },
      admin: { description: 'In the order they appear, left to right.' },
      fields: [
        ...linkFields(),
        {
          name: 'dropdown',
          type: 'array',
          label: 'Links under this one',
          labels: { singular: 'Link', plural: 'Links' },
          admin: {
            initCollapsed: true,
            description: 'Optional. Shown in a small box when the menu link is pointed at, for example "Join us" under About Us. On phones they sit at the bottom of the menu. A link to another site opens in a new tab.',
          },
          fields: linkFields(),
        },
      ],
    },
    { name: 'cta', type: 'group', label: 'Button on the right', fields: linkFields() },
  ],
}
