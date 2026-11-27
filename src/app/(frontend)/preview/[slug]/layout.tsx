import React from 'react'
import type { Viewport } from 'next'
import { Document } from '@/components/Document'
import { bodyClass, getPage, previewUser } from '@/lib/pages'

export const viewport: Viewport = { width: 'device-width', initialScale: 1, viewportFit: 'cover' }

/** The admin's live preview of a page: the latest draft, for signed-in editors only. */
export default async function PreviewLayout({ children, params }: { children: React.ReactNode; params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const page = (await previewUser()) ? await getPage(slug, true) : null
  return (
    <Document bodyClass={bodyClass(page)} preview>
      {children}
    </Document>
  )
}
