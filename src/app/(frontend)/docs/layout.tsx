import React from 'react'
import type { Metadata, Viewport } from 'next'
import './docs.css'

export const metadata: Metadata = {
  title: { default: 'Documentation · AD Robotics', template: '%s · AD Robotics docs' },
  robots: { index: false, follow: false },
  icons: { icon: '/brand/favicon.png', apple: '/brand/apple-touch-icon.png' },
}

export const viewport: Viewport = { width: 'device-width', initialScale: 1 }

/** The documentation has its own page shell: none of the public site's stylesheets or scripts are loaded here. */
export default function DocsLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
