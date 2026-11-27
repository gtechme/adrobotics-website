import type { CollectionConfig } from 'payload'

/** The people in the photo reel. Pages choose and order them in their People section. */
export const TeamMembers: CollectionConfig = {
  slug: 'team-members',
  labels: { singular: 'Person', plural: 'People' },
  orderable: true,
  access: { read: () => true },
  admin: {
    hideAPIURL: true,
    group: 'Content',
    useAsTitle: 'role',
    description: 'The photo reel in the People section of About Us. That section is currently hidden on the site; switch it on in Pages → About Us → People.',
  },
  fields: [
    { name: 'role', type: 'text', label: 'Role', required: true, admin: { description: 'Shown as the caption under the photo.' } },
    { name: 'name', type: 'text', label: 'Name', admin: { description: 'Not shown on the site yet. Kept for when names are approved.' } },
    { name: 'photo', type: 'upload', relationTo: 'media', label: 'Photo', required: true },
  ],
}
