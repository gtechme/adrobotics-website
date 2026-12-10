import type { Field, GroupField } from 'payload'

/** The hand-drawn brand marks from brand.js (the official drawings in ADR Brand Assets): six underlines, three loops and a spiral. */
export const markShapes = [
  { label: 'No mark', value: 'none' },
  { label: 'Underline: bold stroke', value: 'u1' },
  { label: 'Underline: second style', value: 'u2' },
  { label: 'Underline: third style', value: 'u3' },
  { label: 'Underline: fourth style', value: 'u4' },
  { label: 'Underline: fifth style', value: 'u5' },
  { label: 'Underline: sixth style', value: 'u6' },
  { label: 'Circle around the phrase', value: 'e1' },
  { label: 'Circle: second style', value: 'e2' },
  { label: 'Circle: third style', value: 'e3' },
  { label: 'Spiral', value: 's1' },
]

export const markColours = [
  { label: 'Raw Amber', value: 'amber' },
  { label: 'Sky Blue', value: 'sky' },
  { label: 'Sage', value: 'sage' },
  { label: 'Terracotta', value: 'terracotta' },
  { label: 'Cloud White', value: 'white' },
]

const num = (name: string, label: string, description: string): Field => ({
  name,
  type: 'number',
  label,
  admin: { description, step: 0.01, width: '20%' },
})

/**
 * A brand headline: PP Mori text with one phrase in PP Eiko Thin, optionally carrying a hand-drawn mark.
 * Rendered by src/components/Headline.tsx.
 */
export const headline = (overrides: Partial<GroupField> = {}): GroupField => ({
  name: 'headline',
  type: 'group',
  label: 'Headline',
  ...overrides,
  fields: [
    {
      name: 'before',
      type: 'textarea',
      label: 'Text before the highlight',
      admin: { rows: 2, description: 'The plain part of the headline. A line break here is kept on the page.' },
    },
    {
      type: 'row',
      fields: [
        { name: 'highlight', type: 'text', label: 'Highlighted phrase', admin: { width: '50%', description: 'One or two words, set in the thin serif face and marked by hand.' } },
        { name: 'after', type: 'text', label: 'Text after the highlight', admin: { width: '50%', description: 'Usually empty.' } },
      ],
    },
    {
      type: 'row',
      fields: [
        {
          name: 'breakBeforeHighlight',
          type: 'checkbox',
          label: 'Highlight starts a new line',
          defaultValue: false,
          admin: { width: '50%' },
        },
        {
          name: 'stop',
          type: 'checkbox',
          label: 'Add a blue full stop after the highlight',
          defaultValue: false,
          admin: {
            width: '50%',
            description: 'Only for multi-sentence headlines. One-sentence headlines take no full stop.',
          },
        },
      ],
    },
    {
      type: 'collapsible',
      label: 'Hand-drawn mark on the highlighted phrase',
      admin: { initCollapsed: true, description: 'The underline or loop drawn on the highlighted phrase. The five numbers nudge its size and position; leave them as they are unless the mark sits badly after a wording change.' },
      fields: [
        {
          name: 'mark',
          type: 'group',
          label: false,
          fields: [
            {
              type: 'row',
              fields: [
                { name: 'shape', type: 'select', label: 'Mark', options: markShapes, defaultValue: 'none', admin: { width: '50%' } },
                { name: 'colour', type: 'select', label: 'Mark colour', options: markColours, defaultValue: 'amber', admin: { width: '50%' } },
              ],
            },
            {
              type: 'row',
              fields: [
                num('width', 'Width', '1 = as wide as the phrase.'),
                num('flatten', 'Height', 'Lower is flatter.'),
                num('x', 'Move right', 'Negative moves left.'),
                num('y', 'Move down', 'Lower values move up.'),
                num('bold', 'Thickness', 'Above 1 is heavier.'),
              ],
            },
          ],
        },
      ],
    },
  ],
})
