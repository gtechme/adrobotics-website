import React from 'react'
import type { Viewport } from 'next'
import { Document } from '@/components/Document'

export const viewport: Viewport = { width: 'device-width', initialScale: 1, viewportFit: 'cover' }

/** An article page takes the inner-page styles, plus the black fade under the menu that long text pages have. */
export default function ArticleLayout({ children }: { children: React.ReactNode }) {
  return <Document bodyClass="about legal pr">{children}</Document>
}
