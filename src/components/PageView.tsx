import React from 'react'
import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { findSection, getPage } from '@/lib/pages'
import { partial, payloadClient } from '@/lib/site'
import { RenderBlocks } from './Blocks'
import { Brand, Footer, Header } from './Chrome'

export async function pageMetadata(slug: string): Promise<Metadata> {
  const page = await getPage(slug)
  return page ? { title: page.meta?.title, description: page.meta?.description } : {}
}

// Runs before anything paints. It decides whether the loader plays (html.ld-lock) or is skipped (html.ld-skip), and,
// when it plays, sets a safety net: the loader is only lifted by loader.js, so if that script is slow or stops, the
// page would stay black and locked. The net lifts it after 6.5 seconds, at once after a script error, and when the
// page comes back from the browser's back/forward cache.
const LOADER_GATE = `(function(){var d=document.documentElement,skip=false;try{var n=performance.getEntriesByType('navigation')[0],t=n&&n.type;skip=t==='back_forward'||(t==='navigate'&&!!document.referrer&&new URL(document.referrer).origin===location.origin)}catch(e){}try{if(window.self!==window.top)skip=true}catch(e){skip=true}d.classList.add(skip?'ld-skip':'ld-lock');try{history.scrollRestoration=skip?'auto':'manual';if(!skip&&!location.hash)window.scrollTo(0,0)}catch(e){}if(!skip){var free=function(){d.classList.remove('ld-lock');var l=document.getElementById('ldr');if(l&&l.parentNode)l.parentNode.removeChild(l)};setTimeout(free,6500);addEventListener('error',function(){setTimeout(free,400)});addEventListener('pageshow',function(e){if(e.persisted)free()})}})()`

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
        <main id="top" tabIndex={-1}>
          <RenderBlocks sections={page.layout || []} onHome={onHome} />
          <Footer data={footer} onHome={onHome} />
        </main>
      </div>
    </>
  )
}
