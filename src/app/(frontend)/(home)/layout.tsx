import React from 'react'
import type { Viewport } from 'next'
import { ComingSoonDocument } from '@/components/ComingSoon'
import { Document } from '@/components/Document'
import { showComingSoon } from '@/lib/comingSoon'
import { bodyClass, getPage, hasHero } from '@/lib/pages'

export const viewport: Viewport = { width: 'device-width', initialScale: 1, viewportFit: 'cover' }

export default async function HomeLayout({ children }: { children: React.ReactNode }) {
  if (await showComingSoon()) {
    return <ComingSoonDocument>{children}</ComingSoonDocument>
  }
  const page = await getPage('home')
  return (
    <Document bodyClass={bodyClass(page)} extraScripts={hasHero(page) ? ['/assets/js/loader.js'] : []}>
      {children}
    </Document>
  )
}
