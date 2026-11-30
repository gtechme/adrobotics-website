import type { Metadata } from 'next'
import { permanentRedirect, redirect } from 'next/navigation'
import { PageView, pageMetadata } from '@/components/PageView'
import { showComingSoon } from '@/lib/comingSoon'

export const dynamic = 'force-dynamic'

type Props = { params: Promise<{ slug: string }> }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  return pageMetadata((await params).slug)
}

export default async function Page({ params }: Props) {
  const { slug } = await params
  if (await showComingSoon()) redirect('/') // coming soon mode: every page leads to the coming soon page, temporarily
  if (slug === 'home') permanentRedirect('/')
  return <PageView slug={slug} />
}
