import type { CollectionConfig } from 'payload'
import { oncePerPage, pageBlocks } from '../blocks'
import { seo } from '../fields/link'

/**
 * Every page of the site. The page with the slug "home" is served at "/"; the rest at "/<slug>".
 * A page is a list of sections (blocks) in the order they appear.
 */
export const Pages: CollectionConfig = {
  slug: 'pages',
  // visitors (and the public API) only ever get published pages; signed-in editors also see drafts
  access: { read: ({ req }) => (req.user ? true : { _status: { equals: 'published' } }) },
  // Drafts, without autosave: "Save draft" stores the edit and updates the live preview; nothing changes on the
  // public site until the editor presses Publish. (Autosave was tried and dropped: the preview reloads on every
  // save, which is distracting while typing.)
  versions: { drafts: true, maxPerDoc: 25 },
  admin: {
    hideAPIURL: true,
    group: 'Pages',
    useAsTitle: 'title',
    defaultColumns: ['title', 'slug', 'updatedAt'],
    description: 'Each page is a list of sections. Open a page to edit, reorder, add or remove its sections. Use Save draft to keep your changes and see them in the live preview; they appear on the site only when you press Publish.',
    preview: (doc) => (doc?.slug === 'home' ? '/' : `/${doc?.slug || ''}`),
  },
  fields: [
    { name: 'title', type: 'text', label: 'Page name', required: true, admin: { description: 'Only used here in the admin. The title visitors see in the browser tab is under "Search and sharing".' } },
    {
      name: 'slug',
      type: 'text',
      label: 'Address',
      required: true,
      unique: true,
      index: true,
      admin: { position: 'sidebar', description: 'Where the page lives: "about" gives /about. The page with the address "home" is the home page. Lowercase, hyphens for spaces. Changing it breaks existing links to the page.' },
      validate: (value: string | null | undefined) => {
        if (!value) return 'A slug is required.'
        if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(value)) return 'Use lowercase letters, numbers and hyphens only.'
        if (['admin', 'api', 'assets', 'media', 'preview', 'brand', 'docs', 'coming-soon'].includes(value)) return 'This address is used by the site itself.'
        return true
      },
    },
    {
      type: 'tabs',
      tabs: [
        {
          label: 'Sections',
          fields: [
            {
              name: 'layout',
              type: 'blocks',
              label: 'Sections',
              labels: { singular: 'Section', plural: 'Sections' },
              blocks: pageBlocks,
              admin: {
                initCollapsed: true,
                description: 'The page, top to bottom. Drag a section to move it, open it to edit, or add one at the end. Most sections can be used once per page; the three plain ones (Text, Text with picture, Text with cards) can repeat.',
              },
              required: true,
              validate: (value: unknown) => {
                const rows = Array.isArray(value) ? (value as { blockType?: string }[]) : []
                if (!rows.length) return 'Add at least one section.'
                const twice = oncePerPage.find((slug) => rows.filter((r) => r.blockType === slug).length > 1)
                if (!twice) return true
                const label = pageBlocks.find((b) => b.slug === twice)?.labels?.singular
                return `"${typeof label === 'string' ? label : twice}" can only be used once on a page. Remove the extra one.`
              },
            },
          ],
        },
        { label: 'Search and sharing', fields: [seo()] },
      ],
    },
  ],
}
