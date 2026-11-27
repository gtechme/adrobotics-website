import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { PageView } from '@/components/PageView'
import { previewUser } from '@/lib/pages'

export const dynamic = 'force-dynamic'

export const metadata: Metadata = { title: 'Preview', robots: { index: false, follow: false } }

/** /preview/<slug>: the draft of a page, as the live preview frame in the admin shows it. Not for visitors. */
export default async function PreviewPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  if (!(await previewUser())) notFound()
  return <PageView slug={slug} preview />
}
