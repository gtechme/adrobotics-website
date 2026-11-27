import type { GlobalConfig } from 'payload'
import { linkFields } from '../fields/link'

export const Header: GlobalConfig = {
  slug: 'header',
  label: 'Menu (top of every page)',
  access: { read: () => true },
  admin: { hideAPIURL: true, group: 'Site-wide', description: 'The logo is part of the design and is not changed here.' },
  fields: [
    { name: 'links', type: 'array', label: 'Menu links', labels: { singular: 'Link', plural: 'Links' }, admin: { description: 'In the order they appear, left to right.' }, fields: linkFields() },
    { name: 'cta', type: 'group', label: 'Button on the right', fields: linkFields() },
  ],
}
