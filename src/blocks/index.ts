import type { Block, Field } from 'payload'
import { headline } from '../fields/headline'
import { focus, LINK_HELP } from '../fields/link'

/**
 * Page sections. A page (src/collections/Pages.ts) is a list of these, rendered by src/components/Blocks.tsx.
 * Each block is one designed section of the site; the markup, classes and ids it renders are what
 * public/assets/css and public/assets/js expect, so a block's design is fixed and only its content is editable.
 *
 * Admin conventions, so editors are never left guessing:
 * - every field has a plain-language label (no "ctaLabel"-style names showing through);
 * - a section that shows items from a collection lists them in the section itself (pick, order, remove, click to edit);
 * - anything that is fixed by the design, or not shown on the site yet, says so in its help text.
 */

const body: Field = { name: 'body', type: 'textarea', label: 'Text', admin: { rows: 8, description: 'Leave an empty line between paragraphs.' } }

const picture: Field = {
  type: 'row',
  fields: [
    { name: 'image', type: 'upload', relationTo: 'media', label: 'Photo', admin: { width: '50%' } },
    focus('imagePosition', 'Photo focus'),
  ],
}

/** The items a section shows, chosen and ordered inside the section. Empty means "all of them". */
const pick = (name: string, relationTo: 'solutions' | 'robots' | 'social-posts' | 'faqs' | 'team-members', label: string, noun: string, extra = ''): Field => ({
  name,
  type: 'relationship',
  relationTo,
  hasMany: true,
  label,
  admin: {
    description: `The ${noun} shown, in this order. Drag to reorder, remove one to hide it, or add another. Click one to edit it.${extra} If this is left empty, all of them are shown.`,
  },
})

/** The name and text of one of the section's three tabs on the site. Sits inside the matching admin tab, so it has no heading of its own. */
const tab = (name: string): Field => ({
  name,
  type: 'group',
  label: false,
  admin: { hideGutter: true },
  fields: [
    { name: 'title', type: 'text', label: 'Tab name', required: true },
    { name: 'description', type: 'textarea', label: 'Tab text', required: true },
  ],
})

export const Hero: Block = {
  slug: 'hero',
  labels: { singular: 'Hero (opening screen)', plural: 'Hero (opening screen)' },
  admin: { group: 'Home sections', disableBlockName: true },
  fields: [
    {
      // unnamed tabs: they only group the fields in the admin, the stored data keeps its shape
      type: 'tabs',
      tabs: [
        {
          label: 'Text',
          fields: [
            headline({ admin: { description: 'The text before the highlight is line one; the highlighted phrase is line two. The hands photo behind it is part of the design and is not changed here.' } }),
            { name: 'subheading', type: 'textarea', label: 'Text beside the headline', required: true },
          ],
        },
        {
          label: 'Buttons',
          description: 'The main button, and the button that opens the video.',
          fields: [
            {
              type: 'row',
              fields: [
                { name: 'primaryLabel', type: 'text', label: 'Main button text', defaultValue: 'See our solutions', admin: { width: '33%' } },
                { name: 'primaryHref', type: 'text', label: 'Main button link', defaultValue: '/#solutions', admin: { width: '33%', description: LINK_HELP } },
                { name: 'videoLabel', type: 'text', label: 'Video button text', defaultValue: 'Watch video', admin: { width: '33%' } },
              ],
            },
          ],
        },
        {
          label: 'Video',
          fields: [
            {
              type: 'row',
              fields: [
                { name: 'film', type: 'upload', relationTo: 'media', label: 'Video', admin: { width: '50%', description: 'Opens full screen when the video button is pressed.' } },
                { name: 'filmPoster', type: 'upload', relationTo: 'media', label: 'Video cover image', admin: { width: '50%', description: 'Shown before the video starts.' } },
              ],
            },
          ],
        },
      ],
    },
  ],
}

export const SolutionsBlock: Block = {
  slug: 'solutions',
  labels: { singular: 'Solutions', plural: 'Solutions' },
  admin: { group: 'Home sections', disableBlockName: true },
  fields: [
    headline(),
    { name: 'intro', type: 'textarea', label: 'Intro text', admin: { description: 'A line break here is kept on the page.' } },
    pick('banners', 'solutions', 'Solutions', 'solutions', ' Each has its own headline, text, photo and video.'),
    { name: 'ctaLabel', type: 'text', label: 'Button text', defaultValue: 'Contact Us', admin: { description: 'The same button appears on every solution and opens the contact form.' } },
  ],
}

export const ProductsBlock: Block = {
  slug: 'products',
  labels: { singular: 'Robots and intelligence layer', plural: 'Robots and intelligence layer' },
  admin: { group: 'Home sections', disableBlockName: true },
  fields: [
    {
      // one admin tab per tab of the section on the site; the tabs are unnamed, so the stored data keeps its shape
      type: 'tabs',
      tabs: [
        {
          label: 'Heading',
          description: 'The headline, intro and button on the left of the section. They stay in place while the visitor switches tabs.',
          fields: [
            headline(),
            { name: 'intro', type: 'textarea', label: 'Intro text' },
            { name: 'ctaLabel', type: 'text', label: 'Button text', defaultValue: 'Contact Us', admin: { description: 'Opens the contact form.' } },
          ],
        },
        {
          label: 'Tab 1: Robots',
          description: 'Opens first and shows the robot cards chosen below.',
          fields: [
            tab('robots'),
            pick('robotCards', 'robots', 'Robots', 'robot cards', ' Each has its own name, text, photo and video. The layout is designed for three.'),
          ],
        },
        {
          label: 'Tab 2: Command and control',
          description: 'Shows the camera-feed panel with its sample alerts. The panel is an illustration that is part of the design, so only the tab name and text are edited here.',
          fields: [tab('commandControl')],
        },
        {
          label: 'Tab 3: Intelligence layer',
          description: 'Shows the animated diagram. The diagram is an illustration that is part of the design, so only the tab name and text are edited here.',
          fields: [tab('intelligenceLayer')],
        },
      ],
    },
  ],
}

export const NewsBlock: Block = {
  slug: 'news',
  labels: { singular: 'News', plural: 'News' },
  admin: { group: 'Home sections', disableBlockName: true },
  fields: [
    headline(),
    {
      name: 'intro',
      type: 'textarea',
      label: 'Intro text',
      admin: {
        description:
          'The three articles are chosen automatically from News in the menu: the one ticked "Featured" is the large story, followed by the two newest others. To change what shows, edit the articles there.',
      },
    },
    {
      type: 'row',
      fields: [
        { name: 'buttonLabel', type: 'text', label: 'Button text', defaultValue: 'All articles', admin: { width: '50%' } },
        { name: 'buttonHref', type: 'text', label: 'Button link', defaultValue: '#', admin: { width: '50%', description: 'There is no "all articles" page yet. Leave as # until there is one, or link to another site.' } },
      ],
    },
  ],
}

export const SocialBlock: Block = {
  slug: 'social',
  labels: { singular: 'Social feed', plural: 'Social feed' },
  admin: { group: 'Home sections', disableBlockName: true },
  fields: [
    headline(),
    { name: 'intro', type: 'textarea', label: 'Intro text' },
    pick('posts', 'social-posts', 'Posts', 'posts', ' The feed scrolls sideways, first post on the left.'),
  ],
}

export const ContactBlock: Block = {
  slug: 'contact',
  labels: { singular: 'Contact form', plural: 'Contact form' },
  admin: { group: 'Home sections', disableBlockName: true },
  fields: [
    {
      // unnamed tabs: they only group the fields in the admin, the stored data keeps its shape
      type: 'tabs',
      tabs: [
        {
          label: 'Text',
          description: 'The headline and text on the left of the form.',
          fields: [
            headline(),
            { name: 'subheading', type: 'text', label: 'Line under the headline' },
            { name: 'body', type: 'textarea', label: 'Text' },
          ],
        },
        {
          label: 'Form',
          fields: [
            {
              type: 'row',
              fields: [
                { name: 'officeLabel', type: 'text', label: 'Office heading', defaultValue: 'Head office', admin: { width: '50%' } },
                { name: 'office', type: 'text', label: 'Office location', defaultValue: 'Abu Dhabi', admin: { width: '50%' } },
              ],
            },
            {
              name: 'submitLabel',
              type: 'text',
              label: 'Send button text',
              defaultValue: 'Send enquiry',
              admin: { description: 'The form asks for a name and a company email (personal addresses such as Gmail are refused). What visitors send is saved under Enquiries and emailed to the people listed under Enquiry emails.' },
            },
            {
              name: 'successMessage',
              type: 'text',
              label: 'Message after sending',
              defaultValue: 'Thank you. Our team will be in touch shortly.',
              admin: { description: 'Shown under the form once the enquiry has been sent. The visitor does not get an email.' },
            },
            {
              name: 'errorMessage',
              type: 'text',
              label: 'Message if sending fails',
              defaultValue: 'Sorry, your enquiry could not be sent. Please try again.',
            },
          ],
        },
      ],
    },
  ],
}

export const PageIntro: Block = {
  slug: 'pageIntro',
  labels: { singular: 'Page title and intro', plural: 'Page title and intro' },
  admin: { group: 'Page sections', disableBlockName: true },
  fields: [
    headline({ label: 'Page title', admin: { description: 'The large title at the top of the page. The text before the highlight is line one; the highlighted phrase is line two.' } }),
    { name: 'lede', type: 'textarea', label: 'Intro text', admin: { description: 'Sits to the right of the title.' } },
  ],
}

export const TextWithCards: Block = {
  slug: 'textWithCards',
  labels: { singular: 'Text with cards', plural: 'Text with cards' },
  admin: { group: 'Page sections', disableBlockName: true },
  fields: [
    headline(),
    body,
    {
      name: 'cards',
      type: 'array',
      labels: { singular: 'Card', plural: 'Cards' },
      admin: { description: 'Stacked to the right of the text, for example Vision and Mission. Each card title is circled in Sage.' },
      fields: [
        { name: 'label', type: 'text', label: 'Card title', required: true },
        { name: 'text', type: 'textarea', label: 'Card text', required: true },
      ],
    },
  ],
}

export const TextWithPicture: Block = {
  slug: 'textWithPicture',
  labels: { singular: 'Text with picture', plural: 'Text with picture' },
  admin: { group: 'Page sections', disableBlockName: true },
  fields: [
    headline(),
    body,
    picture,
    { name: 'flip', type: 'checkbox', label: 'Put the picture on the left', defaultValue: false, admin: { description: 'Unticked, the picture is on the right. Alternate them down the page.' } },
  ],
}

export const TeamBlock: Block = {
  slug: 'team',
  labels: { singular: 'People (photo reel)', plural: 'People (photo reel)' },
  admin: { group: 'Page sections', disableBlockName: true },
  fields: [
    { name: 'hidden', type: 'checkbox', label: 'Hide this section on the site', defaultValue: false, admin: { description: 'Keeps the content here but leaves the section off the page until it is ready.' } },
    headline(),
    { name: 'body', type: 'textarea', label: 'Text' },
    pick('members', 'team-members', 'People', 'people', ' The reel shows one photo at a time and moves on every few seconds.'),
  ],
}

export const CareersBlock: Block = {
  slug: 'careers',
  labels: { singular: 'Careers (job listing)', plural: 'Careers (job listing)' },
  admin: { group: 'Page sections', disableBlockName: true },
  fields: [
    headline({ admin: { description: 'The open roles are not edited here: they come live from the AD Robotics Greenhouse job board and appear beside the photo.' } }),
    picture,
    {
      type: 'row',
      fields: [
        { name: 'jobBoardUrl', type: 'text', label: 'Job board link', admin: { width: '50%', description: 'A fallback link, shown only until the live listing loads or if it is blocked.' } },
        { name: 'jobBoardLabel', type: 'text', label: 'Job board link text', admin: { width: '50%' } },
      ],
    },
  ],
}

export const FaqBlock: Block = {
  slug: 'faq',
  labels: { singular: 'Questions and answers', plural: 'Questions and answers' },
  admin: { group: 'Page sections', disableBlockName: true },
  fields: [
    headline(),
    pick('items', 'faqs', 'Questions', 'questions', ' The first one starts open.'),
  ],
}

export const RichTextBlock: Block = {
  slug: 'richText',
  labels: { singular: 'Text', plural: 'Text' },
  admin: { group: 'Page sections', disableBlockName: true },
  fields: [
    headline({ label: 'Section heading (optional)' }),
    { name: 'content', type: 'richText', label: 'Text', required: true, admin: { description: 'For longer writing such as terms or a privacy policy.' } },
  ],
}

export const pageBlocks: Block[] = [
  Hero, SolutionsBlock, ProductsBlock, NewsBlock, SocialBlock, ContactBlock,
  PageIntro, TextWithCards, TextWithPicture, TeamBlock, CareersBlock, FaqBlock, RichTextBlock,
]

/** These sections are driven by scripts that expect exactly one of them on a page. */
export const oncePerPage = ['hero', 'solutions', 'products', 'news', 'social', 'contact', 'pageIntro', 'team', 'careers', 'faq']
