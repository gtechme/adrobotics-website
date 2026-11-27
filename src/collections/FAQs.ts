import type { CollectionConfig } from 'payload'

/** Questions and answers. Pages choose and order them in their "Questions and answers" section. */
export const FAQs: CollectionConfig = {
  slug: 'faqs',
  labels: { singular: 'Question', plural: 'Questions and answers' },
  orderable: true,
  access: { read: () => true },
  admin: {
    hideAPIURL: true,
    group: 'Content',
    useAsTitle: 'question',
    description: 'Which questions appear, and in what order, is set in Pages → About Us → Questions and answers.',
  },
  fields: [
    { name: 'question', type: 'text', required: true },
    { name: 'answer', type: 'richText', required: true },
  ],
}
