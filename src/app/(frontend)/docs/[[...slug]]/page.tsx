import React from 'react'
import type { Metadata } from 'next'
import { notFound, redirect } from 'next/navigation'
import { DocsSearch } from '@/components/docs/DocsSearch'
import { docHref, docsNav, getDoc, searchIndex } from '@/lib/docs'
import { previewUser } from '@/lib/pages'

export const dynamic = 'force-dynamic'

type Props = { params: Promise<{ slug?: string[] }> }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const [guide, page] = (await params).slug || []
  const doc = guide && page ? getDoc(guide, page) : null
  return doc ? { title: doc.page.title } : {}
}

/**
 * /docs: the project's documentation, rendered from the Markdown in docs/.
 * Only signed-in admin users may read it; anyone else is sent to the sign-in screen and brought back afterwards.
 */
export default async function DocsPage({ params }: Props) {
  const slug = (await params).slug || []
  const here = `/docs${slug.length ? `/${slug.join('/')}` : ''}`
  if (!(await previewUser())) redirect(`/admin/login?redirect=${encodeURIComponent(here)}`)

  const nav = docsNav()
  const [guideSlug, pageSlug] = slug
  if (slug.length > 2) notFound()
  // /docs/<guide> opens that guide's first page
  if (guideSlug && !pageSlug) {
    const guide = nav.find((g) => g.slug === guideSlug)
    if (!guide) notFound()
    redirect(docHref(guide.slug, guide.pages[0].slug))
  }
  const doc = guideSlug && pageSlug ? getDoc(guideSlug, pageSlug) : null
  if (guideSlug && !doc) notFound()

  return (
    <div className="docs">
      <input type="checkbox" id="docs-menu" className="docs-menu-toggle" aria-hidden="true" />
      <header className="docs-top">
        <label htmlFor="docs-menu" className="docs-burger" aria-label="Open the contents"><span></span><span></span><span></span></label>
        <a className="docs-brand" href="/docs">
          <img src="/assets/media/image-02-04c23deb85.png" alt="AD Robotics" />
          <span>Documentation</span>
        </a>
        <DocsSearch index={searchIndex()} />
        <nav className="docs-top-links" aria-label="Site">
          <a href="/admin">Admin</a>
          <a href="/">Website</a>
        </nav>
      </header>

      <aside className="docs-side" aria-label="Contents">
        {nav.map((guide) => (
          <div className="docs-group" key={guide.slug}>
            <p className="docs-group-title">{guide.title}</p>
            <ul>
              {guide.pages.map((p) => {
                const href = docHref(guide.slug, p.slug)
                const current = doc?.guide.slug === guide.slug && doc.page.slug === p.slug
                return (
                  <li key={p.slug}>
                    <a href={href} aria-current={current ? 'page' : undefined}>{p.title}</a>
                  </li>
                )
              })}
            </ul>
          </div>
        ))}
      </aside>
      <label htmlFor="docs-menu" className="docs-scrim" aria-hidden="true"></label>

      {doc ? (
        <>
          <main className="docs-main">
            <p className="docs-crumb">{doc.guide.title}</p>
            <article className="doc" dangerouslySetInnerHTML={{ __html: doc.html }} />
            <nav className="docs-pager" aria-label="More pages">
              {doc.prev ? (<a href={doc.prev.href} className="prev"><span>Previous</span><strong>{doc.prev.title}</strong></a>) : <span />}
              {doc.next ? (<a href={doc.next.href} className="next"><span>Next</span><strong>{doc.next.title}</strong></a>) : <span />}
            </nav>
          </main>
          <aside className="docs-toc" aria-label="On this page">
            {doc.toc.length > 1 && (
              <>
                <p>On this page</p>
                <ul>
                  {doc.toc.map((t) => (<li key={t.id} className={t.depth === 3 ? 'sub' : undefined}><a href={`#${t.id}`}>{t.text}</a></li>))}
                </ul>
              </>
            )}
          </aside>
        </>
      ) : (
        <main className="docs-main docs-home">
          <h1>AD Robotics <span className="eiko">documentation</span></h1>
          <p className="docs-lede">How to look after the content of the website, and how the website is built.</p>
          <div className="docs-cards">
            {nav.map((guide) => (
              <section className="docs-card" key={guide.slug}>
                <h2><a href={docHref(guide.slug, guide.pages[0].slug)}>{guide.title}</a></h2>
                <p>{guide.summary}</p>
                <ul>
                  {guide.pages.map((p) => (<li key={p.slug}><a href={docHref(guide.slug, p.slug)}>{p.title}</a></li>))}
                </ul>
              </section>
            ))}
          </div>
        </main>
      )}
    </div>
  )
}
