import type { CollectionConfig } from 'payload'
import { focus } from '../fields/link'

export const News: CollectionConfig = {
  slug: 'news',
  labels: { singular: 'News article', plural: 'News' },
  access: { read: () => true },
  admin: {
    hideAPIURL: true,
    group: 'Content',
    useAsTitle: 'title',
    defaultColumns: ['title', 'publishedAt', 'featured'],
    description: 'The home page shows up to three: the article ticked "Featured" as the large story, then the two newest others. A single article takes the full width.',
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
                { name: 'image', type: 'upload', relationTo: 'media', label: 'Photo', required: true, admin: { width: '50%' } },
                focus('imagePosition', 'Photo focus'),
              ],
            },
            { name: 'externalUrl', type: 'text', label: 'Article link', admin: { description: 'Where "Read article" goes, for example the article on another site. The website has no article pages of its own yet, so without a link the card does not go anywhere.' } },
          ],
        },
        {
          label: 'Full article',
          description: 'Not shown on the site yet: there are no article pages. You can write it now so it is ready.',
          fields: [
            { name: 'content', type: 'richText', label: 'Full article' },
          ],
        },
      ],
    },
    { name: 'publishedAt', type: 'date', label: 'Publication date', required: true, defaultValue: () => new Date().toISOString(), admin: { position: 'sidebar', description: 'Decides the order: the most recent articles show on the home page. Not shown on the card.' } },
    { name: 'featured', type: 'checkbox', label: 'Featured', defaultValue: false, admin: { position: 'sidebar', description: 'Makes this the large story on the home page. If several are ticked, the newest wins.' } },
    { name: 'slug', type: 'text', label: 'Link name', required: true, unique: true, index: true, admin: { position: 'sidebar', description: 'Not used on the site yet. Kept for article pages later. Lowercase, hyphens for spaces.' } },
  ],
}
