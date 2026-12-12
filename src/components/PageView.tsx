import React from 'react'
import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { findSection, getPage } from '@/lib/pages'
import { partial, payloadClient } from '@/lib/site'
import { RenderBlocks } from './Blocks'
import { Brand, Footer, Header, ToTop } from './Chrome'

export async function pageMetadata(slug: string): Promise<Metadata> {
  const page = await getPage(slug)
  return page ? { title: page.meta?.title, description: page.meta?.description } : {}
}

// Runs before anything paints. It decides whether the loader plays (html.ld-lock) or is skipped (html.ld-skip), and,
// when it plays, sets a safety net: the loader is only lifted by loader.js, so if that script is slow or stops, the
// page would stay black and locked. The net lifts it after 6.5 seconds, at once after a script error, and when the
// page comes back from the browser's back/forward cache.
const LOADER_GATE = `(function(){var d=document.documentElement,skip=false;try{var n=performance.getEntriesByType('navigation')[0],t=n&&n.type;skip=t==='back_forward'||(t==='navigate'&&!!document.referrer&&new URL(document.referrer).origin===location.origin)}catch(e){}try{if(window.self!==window.top)skip=true}catch(e){skip=true}d.classList.add(skip?'ld-skip':'ld-lock');try{history.scrollRestoration=skip?'auto':'manual';if(!skip&&!location.hash)window.scrollTo(0,0)}catch(e){}if(!skip){var free=function(){d.classList.remove('ld-lock');var l=document.getElementById('ldr');if(l&&l.parentNode)l.parentNode.removeChild(l)};setTimeout(free,6500);addEventListener('error',function(){setTimeout(free,400)});addEventListener('pageshow',function(e){if(e.persisted)free()})}})()`

// Runs before anything paints, on pages with a hero. It tells the stylesheet that the script will bring the hero's
// paragraph in line by line (html.h-js: brand.css holds the paragraph back until site.js has split it), and shows the
// paragraph anyway after 3 seconds if that script never ran.
const HERO_GATE = `(function(){document.documentElement.classList.add('h-js');setTimeout(function(){var p=document.getElementById('para');if(p)p.classList.add('is-in')},3000)})()`

/** What every page of the site has around its own content: the skip link, the logo, the menu and the footer. */
export async function Shell({ onHome = false, current, before, children }: { onHome?: boolean; current?: string; before?: React.ReactNode; children: React.ReactNode }) {
  const payload = await payloadClient()
  const [header, footer] = await Promise.all([
    payload.findGlobal({ slug: 'header', depth: 0 }),
    payload.findGlobal({ slug: 'footer', depth: 0 }),
  ])
  return (
    <>
      <a className="skip" href="#top">Skip to content</a>
      {before}
      <div id="app">
        <Brand onHome={onHome} />
        <Header data={header} onHome={onHome} current={current} />
        <main id="top" tabIndex={-1}>
          {children}
          <Footer data={footer} onHome={onHome} />
        </main>
        <ToTop />
      </div>
    </>
  )
}

/** A whole page: skip link, loader (pages with a hero), logo, menu, the page's sections, footer. */
export async function PageView({ slug, preview = false }: { slug: string; preview?: boolean }) {
  const page = await getPage(slug, preview)
  if (!page) notFound()

  const onHome = slug === 'home'
  const hero = findSection(page, 'hero')
  // SKIP_LOADER=1 in a developer's own .env switches the loader off while working locally. It is ignored in production.
  const skipLoader = process.env.SKIP_LOADER === '1' && process.env.NODE_ENV !== 'production'
  const loader = Boolean(hero) && !preview && !skipLoader // the preview reloads on every save, so it never plays the loader

  return (
    <>
      {/* The loader plays on arrival and on reload: it holds the page (html.ld-lock) until public/assets/js/loader.js
          has played and removes the class. Coming from another page of the site, or back/forward, it is skipped
          (html.ld-skip hides it before it can paint). When the loader does play, the page starts at the top: otherwise a
          reload would lift the loader on wherever the browser had restored the scroll to, for example the footer. It is also skipped inside a frame, which is how the admin's
          live preview shows the page: the preview reloads on every save. */}
      {loader && <script dangerouslySetInnerHTML={{ __html: LOADER_GATE }} />}
      {Boolean(hero) && !preview && <script dangerouslySetInnerHTML={{ __html: HERO_GATE }} />}
      <Shell
        onHome={onHome}
        current={onHome ? undefined : `/${slug}`}
        before={loader && <div dangerouslySetInnerHTML={{ __html: partial('loader.html') }} style={{ display: 'contents' }} />}
      >
        <RenderBlocks sections={page.layout || []} onHome={onHome} />
      </Shell>
    </>
  )
}
