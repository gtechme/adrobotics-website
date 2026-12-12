import type { CollectionConfig } from 'payload'
import type { Block } from 'payload'
import { headline } from '../fields/headline'
import { focus } from '../fields/link'

/**
 * The parts of an article page (/news/<link name>), rendered by src/components/Article.tsx. Each is a heading on the
 * left with its content on the right, as on the About page.
 */
const ArticleText: Block = {
  slug: 'articleText',
  labels: { singular: 'Text', plural: 'Text' },
  admin: { disableBlockName: true },
  fields: [
    headline({ label: 'Heading', admin: { description: 'Shown on the left of the text, for example "The announcement".' } }),
    { name: 'content', type: 'richText', label: 'Text', required: true },
    { name: 'quote', type: 'textarea', label: 'Quote (optional)', admin: { rows: 5, description: 'Shown after the text, set apart by a line. Quotation marks are added for you.' } },
    { name: 'quoteBy', type: 'text', label: 'Who said it', admin: { description: 'Name and role, for example "Reda Nidhakou, Co-founder and Interim CEO, AD Robotics".' } },
  ],
}

const ArticleList: Block = {
  slug: 'articleList',
  labels: { singular: 'List with headings', plural: 'Lists with headings' },
  admin: { disableBlockName: true },
  fields: [
    headline({ label: 'Heading', admin: { description: 'Shown on the left of the list, for example "About the companies".' } }),
    {
      name: 'items',
      type: 'array',
      label: 'Items',
      labels: { singular: 'Item', plural: 'Items' },
      admin: { description: 'Each item is a small heading with its text under it, separated from the next by a line.' },
      fields: [
        { name: 'title', type: 'text', label: 'Item heading', required: true },
        { name: 'text', type: 'richText', label: 'Text', required: true },
      ],
    },
  ],
}


export const News: CollectionConfig = {
  slug: 'news',
  labels: { singular: 'News article', plural: 'News' },
  access: { read: () => true },
  admin: {
    hideAPIURL: true,
    group: 'Content',
    useAsTitle: 'title',
    defaultColumns: ['title', 'publishedAt', 'featured'],
    description: 'The home page shows up to three: the article ticked "Featured" as the large story, then the two newest others. A single article takes the full width. An article with sections under "Full article" gets its own page, which its card opens.',
    preview: (doc) => (doc?.slug ? `/news/${doc.slug}` : null),
  },
  defaultSort: '-publishedAt',
  fields: [
    {
      // unnamed tabs: they only group the fields in the admin, the stored data keeps its shape
      type: 'tabs',
      tabs: [
        {
          label: 'Card',
          description: 'What shows on the home page.',
          fields: [
            { name: 'title', type: 'text', required: true },
            { name: 'summary', type: 'textarea', required: true, admin: { description: 'One or two sentences, shown on the card under the title.' } },
            {
              type: 'row',
              fields: [
                { name: 'image', type: 'upload', relationTo: 'media', label: 'Photo', required: true, admin: { width: '50%', description: 'Also the large photo at the top of the article page.' } },
                focus('imagePosition', 'Photo focus'),
              ],
            },
            { name: 'externalUrl', type: 'text', label: 'Article link', admin: { description: 'Only for an article that lives on another site: its full address, starting with https://. Leave it empty to open the full article on this website. With neither a link nor a full article, the card does not go anywhere.' } },
          ],
        },
        {
          label: 'Full article',
          description: 'The article\'s own page on this website. It needs at least one section; the card on the home page then opens it.',
          fields: [
            headline({ label: 'Title on the article page', admin: { description: 'Optional. Use it to give the title a highlighted phrase. Left empty, the card\'s title is used.' } }),
            { name: 'lede', type: 'textarea', label: 'Line under the title', admin: { rows: 2 } },
            { name: 'dateline', type: 'text', label: 'Small line under that', admin: { description: 'For example "Press release · Abu Dhabi · December 2026". Shown in small capitals.' } },
            {
              name: 'sections',
              type: 'blocks',
              label: 'Sections',
              labels: { singular: 'Section', plural: 'Sections' },
              blocks: [ArticleText, ArticleList],
              admin: { initCollapsed: true, description: 'The article, top to bottom. Each section has a heading on the left and its content on the right.' },
            },
            // An earlier single text field, never shown on the site. It stays in the database (hidden here) so that taking
            // this version does not drop a column; it can be removed with a migration of its own.
            { name: 'content', type: 'richText', label: 'Full article (old field)', admin: { hidden: true } },
          ],
        },
      ],
    },
    { name: 'publishedAt', type: 'date', label: 'Publication date', required: true, defaultValue: () => new Date().toISOString(), admin: { position: 'sidebar', description: 'Decides the order: the most recent articles show on the home page. Not shown on the card.' } },
    { name: 'featured', type: 'checkbox', label: 'Featured', defaultValue: false, admin: { position: 'sidebar', description: 'Makes this the large story on the home page. If several are ticked, the newest wins.' } },
    { name: 'slug', type: 'text', label: 'Link name', required: true, unique: true, index: true, admin: { position: 'sidebar', description: 'The address of the article page: "ad-robotics-launches" gives /news/ad-robotics-launches. Lowercase, hyphens for spaces. Changing it breaks existing links to the article.' },
      validate: (value: string | null | undefined) => {
        if (!value) return 'A link name is required.'
        if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(value)) return 'Use lowercase letters, numbers and hyphens only.'
        return true
      },
    },
  ],
}
