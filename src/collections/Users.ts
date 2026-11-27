import type { CollectionConfig } from 'payload'

export const Users: CollectionConfig = {
  slug: 'users',
  labels: { singular: 'Admin user', plural: 'Admin users' },
  admin: {
    hideAPIURL: true,
    group: 'Settings',
    useAsTitle: 'email',
    description: 'People who can sign in here and edit the site.',
  },
  auth: true,
  fields: [
    // Email added by default
  ],
}
