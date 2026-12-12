import type { CollectionConfig } from 'payload'
import { focus } from '../fields/link'

/** The full-screen solutions on the home page, one per industry. Pages choose and order them in their Solutions section. */
export const Solutions: CollectionConfig = {
  slug: 'solutions',
  orderable: true,
  access: { read: () => true },
  admin: {
    hideAPIURL: true,
    group: 'Content',
    useAsTitle: 'name',
    defaultColumns: ['name', 'slug'],
    description: 'One full-screen panel per industry. Which ones appear on the home page, and in what order, is set in Pages → Home → Solutions.',
  },
  fields: [
    {
      // unnamed tabs: they only group the fields in the admin, the stored data keeps its shape
      type: 'tabs',
      tabs: [
        {
          label: 'Text',
          fields: [
            { name: 'name', type: 'text', label: 'Industry name', required: true, admin: { description: 'For example Security. The large heading of the panel, also shown in the small list at its side.' } },
            { name: 'tagline', type: 'text', label: 'Tagline', required: true, admin: { description: 'The line under the industry name, for example "Patrols taken on, your teams in command". No full stop.' } },
            { name: 'description', type: 'textarea', label: 'Text', required: true },
          ],
        },
        {
          label: 'Photo and video',
          fields: [
            {
              type: 'row',
              fields: [
                { name: 'still', type: 'upload', relationTo: 'media', label: 'Photo', required: true, admin: { width: '50%', description: 'Shown first, filling the screen, before the video fades in.' } },
                { name: 'film', type: 'upload', relationTo: 'media', label: 'Video', admin: { width: '50%', description: 'Optional. A short silent loop. On phones it plays under the text.' } },
              ],
            },
            { type: 'row', fields: [focus('stillPosition', 'Photo focus'), { name: 'filmStart', type: 'number', min: 0, label: 'Video starts at (seconds)', admin: { step: 0.1, width: '50%', description: 'Optional. Where the video starts the first time it plays, for example 8.5. Use the moment the photo was taken from, so the video carries on from it. Leave empty to start at the beginning. When the video repeats, it plays from the beginning.' } }] },
          ],
        },
      ],
    },
    { name: 'slug', type: 'text', label: 'Link name', required: true, unique: true, index: true, admin: { position: 'sidebar', description: 'Used in links: "security" makes /#security jump to this solution. Lowercase, hyphens for spaces. Changing it breaks existing links, including the footer.' } },
  ],
}
