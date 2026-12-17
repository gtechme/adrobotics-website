import type { Block, Field } from 'payload'
import { headline } from '../fields/headline'
import { buttons, LINK_HELP } from '../fields/link'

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
const tab = (name: string, start?: { title: string; description: string }): Field => ({
  name,
  type: 'group',
  label: false,
  admin: { hideGutter: true },
  fields: [
    { name: 'title', type: 'text', label: 'Product name', required: true, defaultValue: start?.title },
    {
      name: 'description',
      type: 'textarea',
      label: 'Product text',
      required: true,
      defaultValue: start?.description,
      admin: {
        rows: 8,
        description:
          'Leave an empty line between paragraphs. To make a list, start each row with a dash and a space (- ). To show words in white, put two stars on each side of them, like **One brain, any robot.**',
      },
    },
  ],
})

export const Hero: Block = {
  slug: 'hero',
  labels: { singular: 'Hero (opening screen)', plural: 'Hero (opening screen)' },
  admin: { group: 'Home sections', disableBlockName: true },
  fields: [
    headline({ admin: { description: 'The text before the highlight is line one; the highlighted phrase is line two. The photo behind it is part of the design and is not changed here.' } }),
    { name: 'subheading', type: 'textarea', label: 'Text beside the headline', required: true },
    {
      type: 'row',
      fields: [
        { name: 'primaryLabel', type: 'text', label: 'Button text', defaultValue: 'See our solutions', admin: { width: '50%' } },
        { name: 'primaryHref', type: 'text', label: 'Button link', defaultValue: '/#solutions', admin: { width: '50%', description: LINK_HELP } },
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
    pick('banners', 'solutions', 'Solutions', 'solutions', ' Each has its own name, tagline, text, photo and video.'),
    { name: 'ctaLabel', type: 'text', label: 'Button text', defaultValue: 'Contact Us', admin: { description: 'The same button appears on every solution and opens the contact form.' } },
  ],
}

export const ProductsBlock: Block = {
  slug: 'products',
  labels: { singular: 'Products', plural: 'Products' },
  admin: { group: 'Home sections', disableBlockName: true },
  fields: [
    {
      // one admin tab per product of the section on the site; the tabs are unnamed, so the stored data keeps its shape
      type: 'tabs',
      tabs: [
        {
          label: 'Heading',
          description: 'The headline and button at the top of the section. They stay in place while the visitor switches products.',
          fields: [
            headline(),
            { name: 'ctaLabel', type: 'text', label: 'Button text', defaultValue: 'Tell us about your challenge', admin: { description: 'Opens the contact form.' } },
          ],
        },
        {
          label: '1: Our robots',
          description: 'Shows first, with the robot cards chosen below.',
          fields: [
            tab('robots'),
            pick('robotCards', 'robots', 'Robots', 'robot cards', ' Each has its own name, text, photo and video. The layout is designed for three.'),
          ],
        },
        {
          label: '2: One brain',
          description: 'Shows the animated diagram. The diagram is an illustration that is part of the design, so only the name and text are edited here.',
          fields: [tab('intelligenceLayer')],
        },
        {
          label: '3: Fleet orchestration',
          description: 'Shows a video that plays by itself while this product is on screen. The video is part of the design, so only the name and text are edited here.',
          fields: [tab('fleetOrchestration', { title: 'Fleet orchestration', description: 'Our robots do not work in isolation. A powerful orchestration layer runs them as one fleet. It coordinates every robot across your sites. Our fleet orchestration system integrates cleanly into workflows your business already runs on.' })],
        },
        {
          label: '4: Robots as a service',
          description: 'Shows a video that plays by itself while this product is on screen. The video is part of the design, so only the name and text are edited here.',
          fields: [tab('robotsAsAService', { title: 'Robots as a service', description: 'You can deploy our robots on a robots-as-a-service based model, with no hardware to buy, own, or maintain. It all runs on our own platform, built to manage our robots for you.\n\nThe platform brings different robots and connected devices into one system, so you do not have to run each one separately. It scales from a single robot to a full fleet as your needs change. Our platform fits cleanly into workflows your business already runs on.' })],
        },
        {
          label: '5: Command and control',
          description: 'Shows a video that plays by itself while this product is on screen. The video is part of the design, so only the name and text are edited here.',
          fields: [tab('commandControl')],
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
    headline({
      admin: {
        description:
          'The articles are chosen automatically from News in the menu: the one ticked "Featured" is the large story, followed by the two newest others. With a single article, it takes the full width. To change what shows, edit the articles there.',
      },
    }),
  ],
}

export const SocialBlock: Block = {
  slug: 'social',
  labels: { singular: 'Social feed', plural: 'Social feed' },
  admin: { group: 'Home sections', disableBlockName: true },
  fields: [
    { name: 'hidden', type: 'checkbox', label: 'Hide this section on the site', defaultValue: false, admin: { description: 'Keeps the content here but leaves the section off the page until it is wanted.' } },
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
              name: 'submitLabel',
              type: 'text',
              label: 'Send button text',
              defaultValue: 'Send enquiry',
              admin: { description: 'The form asks for a name, a company email (personal addresses such as Gmail are refused) and an optional message. What visitors send is saved under Enquiries and emailed to the people listed under Enquiry emails.' },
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
  labels: { singular: 'Page opening (title, buttons, video)', plural: 'Page opening (title, buttons, video)' },
  admin: { group: 'Page sections', disableBlockName: true },
  fields: [
    headline({ label: 'Page title', admin: { description: 'The large title at the top of the page.' } }),
    buttons('Shown under the title. Up to two. The first is the main, solid button; the second is outlined.'),
    {
      type: 'row',
      fields: [
        { name: 'video', type: 'upload', relationTo: 'media', label: 'Video', admin: { width: '50%', description: 'Optional. Plays silently on a loop beside the title, with a pause button. Without one, the title stands alone.' } },
        { name: 'videoPoster', type: 'upload', relationTo: 'media', label: 'Video cover image', admin: { width: '50%', description: 'Shown until the video starts.' } },
      ],
    },
    { name: 'videoStart', type: 'number', min: 0, label: 'Video starts at (seconds)', admin: { step: 0.1, description: 'Optional. Where the video starts the first time it plays, for example 8.5. Use the moment the cover image was taken from, so the video carries on from it. Leave empty to start at the beginning. When the video repeats, it plays from the beginning.' } },
  ],
}

export const TextWithVideo: Block = {
  slug: 'textWithVideo',
  labels: { singular: 'Text with video', plural: 'Text with video' },
  admin: { group: 'Page sections', disableBlockName: true },
  fields: [
    headline(),
    body,
    {
      name: 'videos',
      type: 'upload',
      relationTo: 'media',
      hasMany: true,
      label: 'Videos',
      admin: { description: 'One or more silent videos. They play one after the other, on a loop, while the section is on screen. The visitor can pause them.' },
    },
    { name: 'videoPoster', type: 'upload', relationTo: 'media', label: 'Video cover image', admin: { description: 'Shown until the first video starts.' } },
    { name: 'videoStart', type: 'number', min: 0, label: 'Video starts at (seconds)', admin: { step: 0.1, description: 'Optional. Where the video starts the first time it plays, for example 8.5. Use the moment the cover image was taken from, so the video carries on from it. Leave empty to start at the beginning. When the video repeats, it plays from the beginning.' } },
    { name: 'flip', type: 'checkbox', label: 'Put the video on the right', defaultValue: false, admin: { description: 'Unticked, the video is on the left and the text on the right.' } },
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
    buttons('Shown under the text.'),
    pick('members', 'team-members', 'Photos', 'photos', ' The reel shows one photo at a time and moves on every few seconds.'),
  ],
}

export const FaqBlock: Block = {
  slug: 'faq',
  labels: { singular: 'Questions and answers', plural: 'Questions and answers' },
  admin: { group: 'Page sections', disableBlockName: true },
  fields: [
    headline(),
    pick('items', 'faqs', 'Questions', 'questions', ' The first one starts open, and only one is open at a time.'),
  ],
}

export const RichTextBlock: Block = {
  slug: 'richText',
  labels: { singular: 'Text', plural: 'Text' },
  admin: { group: 'Page sections', disableBlockName: true },
  fields: [
    headline({ label: 'Section heading (optional)' }),
    { name: 'content', type: 'richText', label: 'Text', required: true, admin: { description: 'For a longer piece of writing inside a page. A whole policy page (privacy, terms) has its own section: "Policy page".' } },
  ],
}

export const LegalBlock: Block = {
  slug: 'legal',
  labels: { singular: 'Policy page (title and long text)', plural: 'Policy page (title and long text)' },
  admin: { group: 'Page sections', disableBlockName: true },
  fields: [
    headline({ label: 'Page title', admin: { description: 'The large title, which stays on the left while the text scrolls.' } }),
    { name: 'dateLine', type: 'text', label: 'Small line under the title', admin: { description: 'For example "Last updated: December 2026".' } },
    { name: 'content', type: 'richText', label: 'Text', required: true, admin: { description: 'The whole policy. Use "Heading 2" for each part\'s heading.' } },
  ],
}

export const pageBlocks: Block[] = [
  Hero, SolutionsBlock, ProductsBlock, NewsBlock, SocialBlock, ContactBlock,
  PageIntro, TextWithVideo, TeamBlock, FaqBlock, RichTextBlock, LegalBlock,
]

/** These sections are driven by scripts that expect exactly one of them on a page. */
export const oncePerPage = ['hero', 'solutions', 'products', 'news', 'social', 'contact', 'pageIntro', 'team', 'faq', 'legal']
