import React from 'react'
import type { Viewport } from 'next'
import { Document } from '@/components/Document'

export const viewport: Viewport = { width: 'device-width', initialScale: 1, viewportFit: 'cover' }

export default function ComingSoonLayout({ children }: { children: React.ReactNode }) {
  return (
    <Document bodyClass="cs" extraScripts={['/assets/js/loader.js']}>
      {children}
    </Document>
  )
}
