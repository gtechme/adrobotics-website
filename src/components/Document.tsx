import React from 'react'
import { LivePreviewListener } from './LivePreviewListener'
import { SiteScripts } from './SiteScripts'

/** Bump when a file in public/assets changes, so browsers fetch the new one. */
const V = '20261211c'

const base = [`/assets/vendor/lenis.min.js`, `/assets/js/site.js?v=${V}`, `/assets/js/brand.js?v=${V}`]

export function Document({
  bodyClass,
  children,
  extraScripts = [],
  preview = false,
}: {
  bodyClass?: string
  children: React.ReactNode
  extraScripts?: string[]
  /** The admin's live preview: entrance animations are switched off (html.in-preview) because it reloads on every save. */
  preview?: boolean
}) {
  const scripts = [...base, ...extraScripts.map((s) => (s.startsWith('/') ? `${s}?v=${V}` : s))]
  return (
    <html lang="en" className={preview ? 'in-preview' : undefined} suppressHydrationWarning>
      <head>
        {preview && <meta name="robots" content="noindex, nofollow" />}
        {/* the page is black from the first paint, before the stylesheets arrive (no white flash on phones) */}
        <style dangerouslySetInnerHTML={{ __html: 'html,body{background:#000;color:#FFFEFA}' }} />
        <link rel="icon" type="image/png" href="/brand/favicon.png" />
        <link rel="apple-touch-icon" href="/brand/apple-touch-icon.png" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=IBM+Plex+Mono:wght@400&display=swap" />
        <link rel="stylesheet" href={`/assets/css/site.css?v=${V}`} />
        <link rel="stylesheet" href={`/assets/css/v2.css?v=${V}`} />
        <link rel="stylesheet" href={`/assets/css/brand.css?v=${V}`} />
      </head>
      <body className={bodyClass} suppressHydrationWarning>
        {children}
        <SiteScripts scripts={scripts} />
        <LivePreviewListener />
      </body>
    </html>
  )
}
