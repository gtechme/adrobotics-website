import React from 'react'
import type { Viewport } from 'next'
import { Document } from '@/components/Document'
import { bodyClass, getPage, hasHero } from '@/lib/pages'

export const viewport: Viewport = { width: 'device-width', initialScale: 1, viewportFit: 'cover' }

export default async function PageLayout({ children, params }: { children: React.ReactNode; params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const page = await getPage(slug)
  return (
    <Document bodyClass={bodyClass(page)} extraScripts={hasHero(page) ? ['/assets/js/loader.js'] : []}>
      {children}
    </Document>
  )
}
