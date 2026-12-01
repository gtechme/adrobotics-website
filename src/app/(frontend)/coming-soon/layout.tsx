import React from 'react'
import type { Viewport } from 'next'
import { ComingSoonDocument } from '@/components/ComingSoon'

export const viewport: Viewport = { width: 'device-width', initialScale: 1, viewportFit: 'cover' }

export default function ComingSoonLayout({ children }: { children: React.ReactNode }) {
  return <ComingSoonDocument>{children}</ComingSoonDocument>
}
