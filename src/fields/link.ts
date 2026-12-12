import type { Field } from 'payload'

export const LINK_HELP = 'A section of the home page: /#solutions, /#products, /#news, /#social, /#contact. A page: /about, /privacy. Another site: the full address starting with https://'

/** A piece of link text and where it goes. */
export const linkFields = (): Field[] => [
  {
    type: 'row',
    fields: [
      { name: 'label', type: 'text', label: 'Text', required: true, admin: { width: '50%' } },
      { name: 'href', type: 'text', label: 'Link', required: true, admin: { width: '50%', description: LINK_HELP } },
    ],
  },
]

/** Up to two buttons under a piece of text. The first is the solid (main) button, the second the outlined one. */
export const buttons = (description = 'Up to two. The first is the main, solid button; the second is outlined.'): Field => ({
  name: 'buttons',
  type: 'array',
  label: 'Buttons',
  labels: { singular: 'Button', plural: 'Buttons' },
  maxRows: 2,
  admin: { description: `${description} A link to another site opens in a new tab.` },
  fields: linkFields(),
})

export const seo = (): Field => ({
  name: 'meta',
  type: 'group',
  label: false,
  fields: [
    { name: 'title', type: 'text', label: 'Page title', required: true, admin: { description: 'Shown in the browser tab and as the headline in search results.' } },
    { name: 'description', type: 'textarea', label: 'Page description', admin: { description: 'The short text under the title in search results and when the page is shared.' } },
  ],
})

/** Which part of a photo or video stays in view when it is cropped to fit. */
export const focus = (name: string, label: string, width = '50%'): Field => ({
  name,
  type: 'text',
  label,
  defaultValue: '50% 50%',
  admin: {
    width,
    description: 'Across then down, as two percentages. "50% 50%" is the centre, "50% 30%" keeps more of the top, "70% 50%" more of the right.',
  },
})
