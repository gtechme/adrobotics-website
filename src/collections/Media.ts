import type { CollectionConfig } from 'payload'

export const Media: CollectionConfig = {
  slug: 'media',
  labels: { singular: 'Photo or video', plural: 'Photos and videos' },
  access: { read: () => true },
  admin: {
    hideAPIURL: true,
    group: 'Library',
    useAsTitle: 'filename',
    description: 'Every photo and video used on the site. You can also upload from any photo or video field while editing.',
  },
  fields: [
    {
      name: 'alt',
      type: 'text',
      label: 'Description for screen readers',
      admin: { description: 'One sentence saying what the photo shows. Leave empty for videos and purely decorative images.' },
    },
  ],
  upload: { mimeTypes: ['image/*', 'video/*'] },
}
