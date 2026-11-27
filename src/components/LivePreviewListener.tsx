'use client'

import { isDocumentEvent, ready } from '@payloadcms/live-preview'
import { useEffect } from 'react'

const KEY = 'adr-preview-scroll'

/**
 * Live preview in the admin shows the page in a frame beside the editor. When the editor saves, Payload posts a
 * message to that frame, and the page reloads to show the saved content, at the place it was scrolled to.
 *
 * It is a full reload, not Next's router.refresh(), on purpose: the site's scripts (public/assets/js) build on the
 * rendered DOM, and a React re-render underneath them would undo their work.
 *
 * Outside the admin's preview frame this does nothing.
 */
export function LivePreviewListener() {
  useEffect(() => {
    const framed = window.self !== window.top || Boolean(window.opener)
    if (!framed) return
    const serverURL = window.location.origin // the admin and the site are the same app

    // back to where the editor was looking before the reload
    let saved = 0
    try {
      saved = Number(sessionStorage.getItem(KEY) || 0)
      sessionStorage.removeItem(KEY)
    } catch {}
    const timers: number[] = []
    if (saved > 0) {
      const restore = () => {
        const lenis = (window as unknown as { lenis?: { scrollTo: (y: number, o: { immediate: boolean }) => void } }).lenis
        if (lenis) lenis.scrollTo(saved, { immediate: true })
        else window.scrollTo(0, saved)
      }
      // once now, and again after the site's scripts and smooth scrolling have started
      for (const ms of [0, 400, 1200]) timers.push(window.setTimeout(restore, ms))
    }

    const onMessage = (event: MessageEvent) => {
      if (!isDocumentEvent(event, serverURL)) return
      try {
        sessionStorage.setItem(KEY, String(Math.round(window.scrollY)))
      } catch {}
      window.location.reload()
    }
    window.addEventListener('message', onMessage)
    ready({ serverURL })
    return () => {
      window.removeEventListener('message', onMessage)
      timers.forEach((t) => window.clearTimeout(t))
    }
  }, [])
  return null
}
