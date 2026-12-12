import type { CollectionConfig } from 'payload'
import { focus } from '../fields/link'

/** The robot cards. Pages choose and order them in their "Robots and intelligence layer" section. */
export const Robots: CollectionConfig = {
  slug: 'robots',
  orderable: true,
  access: { read: () => true },
  admin: {
    hideAPIURL: true,
    group: 'Content',
    useAsTitle: 'name',
    description: 'The robot cards on the home page. Which ones appear, and in what order, is set in Pages → Home → Robots and intelligence layer.',
  },
  fields: [
    {
      // unnamed tabs: they only group the fields in the admin, the stored data keeps its shape
      type: 'tabs',
      tabs: [
        {
          label: 'Text',
          fields: [
            {
              type: 'row',
              fields: [
                { name: 'name', type: 'text', required: true, admin: { width: '50%' } },
                { name: 'tag', type: 'text', label: 'Tag after the name', admin: { width: '50%', description: 'Optional, for a robot that is not available yet, for example "coming soon". It shows on its own line under the name. Keep it short.' } },
              ],
            },
            { name: 'description', type: 'textarea', label: 'Text', required: true, admin: { description: 'Shown when the card opens.' } },
          ],
        },
        {
          label: 'Photo and video',
          fields: [
            {
              type: 'row',
              fields: [
                { name: 'image', type: 'upload', relationTo: 'media', label: 'Photo', required: true, admin: { width: '50%' } },
                { name: 'film', type: 'upload', relationTo: 'media', label: 'Video', admin: { width: '50%', description: 'Optional. Plays when the card is pointed at; on phones it plays by itself while the card is on screen.' } },
              ],
            },
            { type: 'row', fields: [focus('imagePosition', 'Photo focus'), focus('filmPosition', 'Video focus')] },
          ],
        },
      ],
    },
  ],
}
