import type { CollectionConfig } from 'payload'

/** The photos in the People reel. Pages choose and order them in their People section. */
export const TeamMembers: CollectionConfig = {
  slug: 'team-members',
  labels: { singular: 'Photo', plural: 'People' },
  orderable: true,
  access: { read: () => true },
  admin: {
    hideAPIURL: true,
    group: 'Content',
    useAsTitle: 'label',
    description: 'The photo reel in the People section of About Us. Which photos appear, and in what order, is set in Pages → About Us → People.',
  },
  fields: [
    { name: 'label', type: 'text', label: 'Label', required: true, admin: { description: 'Only used here in the admin, to tell the photos apart. The reel shows the photos without captions.' } },
    { name: 'photo', type: 'upload', relationTo: 'media', label: 'Photo', required: true, admin: { description: 'Its description (in the media library) is read out by screen readers.' } },
  ],
}
