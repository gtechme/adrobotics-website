import type { CollectionConfig } from 'payload'

export const networks = [
  { label: 'LinkedIn', value: 'linkedin' },
  { label: 'Instagram', value: 'instagram' },
  { label: 'YouTube', value: 'youtube' },
  { label: 'X', value: 'x' },
  { label: 'TikTok', value: 'tiktok' },
]

/** The cards in the "Follow us" feed. Pages choose and order them in their Social feed section. */
export const SocialPosts: CollectionConfig = {
  slug: 'social-posts',
  orderable: true,
  access: { read: () => true },
  admin: {
    hideAPIURL: true,
    group: 'Content',
    useAsTitle: 'text',
    defaultColumns: ['text', 'network', 'dateLabel'],
    description: 'The cards in the "Follow us" feed. They are entered by hand, not pulled from the networks. Which ones appear, and in what order, is set in Pages → Home → Social feed.',
  },
  fields: [
    {
      type: 'row',
      fields: [
        { name: 'network', type: 'select', options: networks, required: true, admin: { width: '33%' } },
        { name: 'dateLabel', type: 'text', label: 'Date text', admin: { width: '33%', description: 'Written exactly as it should read, for example "2 days ago". It does not update by itself.' } },
        { name: 'isVideo', type: 'checkbox', label: 'This post is a video', defaultValue: false, admin: { width: '33%', description: 'Adds a play icon to the card.' } },
      ],
    },
    { name: 'handle', type: 'text', label: 'Account name', admin: { description: 'Shown on the card, for example "@adrobotics_". Left empty, the card says "@adrobotics".' } },
    { name: 'url', type: 'text', label: 'Link to the post', required: true, admin: { description: 'The post on its network, starting with https://. Opens in a new tab.' } },
    { name: 'image', type: 'upload', relationTo: 'media', label: 'Photo', required: true },
    { name: 'text', type: 'textarea', label: 'Post text', required: true },
  ],
}
