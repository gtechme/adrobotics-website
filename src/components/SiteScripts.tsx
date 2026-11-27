'use client'

import { useEffect } from 'react'

let started = false

function load(src: string): Promise<void> {
  return new Promise((resolve) => {
    const s = document.createElement('script')
    s.src = src
    s.async = false
    s.onload = s.onerror = () => resolve()
    document.body.appendChild(s)
  })
}

/**
 * The site's behaviour lives in plain scripts (public/assets/js) that work on the rendered DOM.
 * They are loaded in order, once, after React has hydrated, so their DOM changes are never undone.
 * Page-to-page links are ordinary full page loads, so this runs once per page view.
 */
export function SiteScripts({ scripts }: { scripts: string[] }) {
  useEffect(() => {
    if (started) return
    started = true
    ;(async () => {
      for (const src of scripts) await load(src)
    })()
  }, [scripts])
  return null
}
