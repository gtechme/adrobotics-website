import React from 'react'
import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { findSection, getPage } from '@/lib/pages'
import { partial, payloadClient } from '@/lib/site'
import { FilmBox, RenderBlocks } from './Blocks'
import { Brand, Footer, Header } from './Chrome'

export async function pageMetadata(slug: string): Promise<Metadata> {
  const page = await getPage(slug)
  return page ? { title: page.meta?.title, description: page.meta?.description } : {}
}

export const LOADER_GATE = `(function(){var d=document.documentElement,skip=false;try{var n=performance.getEntriesByType('navigation')[0],t=n&&n.type;skip=t==='back_forward'||(t==='navigate'&&!!document.referrer&&new URL(document.referrer).origin===location.origin)}catch(e){}try{if(window.self!==window.top)skip=true}catch(e){skip=true}d.classList.add(skip?'ld-skip':'ld-lock');try{history.scrollRestoration=skip?'auto':'manual';if(!skip&&!location.hash)window.scrollTo(0,0)}catch(e){}})()`

/** A whole page: skip link, loader (pages with a hero), logo, menu, the page's sections, footer. */
export async function PageView({ slug, preview = false }: { slug: string; preview?: boolean }) {
  const page = await getPage(slug, preview)
  if (!page) notFound()

  const payload = await payloadClient()
  const [header, footer] = await Promise.all([
    payload.findGlobal({ slug: 'header', depth: 0 }),
    payload.findGlobal({ slug: 'footer', depth: 0 }),
  ])
  const onHome = slug === 'home'
  const hero = findSection(page, 'hero')
  const loader = Boolean(hero) && !preview // the preview reloads on every save, so it never plays the loader

  return (
    <>
      {/* The loader plays on arrival and on reload: it holds the page (html.ld-lock) until public/assets/js/loader.js
          has played and removes the class. Coming from another page of the site, or back/forward, it is skipped
          (html.ld-skip hides it before it can paint). When the loader does play, the page starts at the top: otherwise a
          reload would lift the loader on wherever the browser had restored the scroll to, for example the footer. It is also skipped inside a frame, which is how the admin's
          live preview shows the page: the preview reloads on every save. */}
      {loader && <script dangerouslySetInnerHTML={{ __html: LOADER_GATE }} />}
      <a className="skip" href="#top">Skip to content</a>
      {loader && <div dangerouslySetInnerHTML={{ __html: partial('loader.html') }} style={{ display: 'contents' }} />}
      <div id="app">
        <Brand onHome={onHome} />
        <Header data={header} onHome={onHome} current={onHome ? undefined : `/${slug}`} />
        {hero && <FilmBox b={hero} />}
        <main id="top" tabIndex={-1}>
          <RenderBlocks sections={page.layout || []} onHome={onHome} />
          <Footer data={footer} onHome={onHome} />
        </main>
      </div>
    </>
  )
}
