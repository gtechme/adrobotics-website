import { headers } from 'next/headers'
import { cache } from 'react'
import type { Page } from '@/payload-types'
import { payloadClient } from './site'

export type Section = NonNullable<Page['layout']>[number]
export type SectionOf<T extends Section['blockType']> = Extract<Section, { blockType: T }>

/**
 * One page by slug, with its media filled in. Cached per request, so the layout and the page share one query.
 * By default only the published page. With `draft`, the latest draft instead: that is for the admin's live preview
 * only, and callers must have checked that an editor is signed in (see previewUser).
 */
export const getPage = cache(async (slug: string, draft = false): Promise<Page | null> => {
  const payload = await payloadClient()
  const find = (asDraft: boolean, publishedOnly: boolean) =>
    payload.find({
      collection: 'pages',
      where: publishedOnly ? { and: [{ slug: { equals: slug } }, { _status: { equals: 'published' } }] } : { slug: { equals: slug } },
      draft: asDraft,
      limit: 1,
      depth: 2,
    })
  if (!draft) return (await find(false, true)).docs[0] || null
  // the latest draft; a page that has never been saved since drafts were switched on has no draft yet, so use the page itself
  return (await find(true, false)).docs[0] || (await find(false, false)).docs[0] || null
})

/** The signed-in admin user making this request, if any. */
export const previewUser = cache(async () => {
  const payload = await payloadClient()
  const { user } = await payload.auth({ headers: await headers() })
  return user
})

export const findSection = <T extends Section['blockType']>(page: Page | null, type: T): SectionOf<T> | undefined =>
  (page?.layout || []).find((b): b is SectionOf<T> => b.blockType === type)

/**
 * Pages that open on the full-screen hero are styled as the home page and play the loader.
 * Every other page takes the inner-page styles, which the stylesheets key off <body class="about">. A policy page adds
 * "legal": a black fade under the menu, so the long text does not show through it while scrolling.
 */
export const hasHero = (page: Page | null): boolean => Boolean(findSection(page, 'hero'))
export const bodyClass = (page: Page | null): string | undefined =>
  hasHero(page) ? undefined : findSection(page, 'legal') ? 'about legal' : 'about'
