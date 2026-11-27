import type { Metadata } from 'next'
import { permanentRedirect } from 'next/navigation'
import { PageView, pageMetadata } from '@/components/PageView'

export const dynamic = 'force-dynamic'

type Props = { params: Promise<{ slug: string }> }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  return pageMetadata((await params).slug)
}

export default async function Page({ params }: Props) {
  const { slug } = await params
  if (slug === 'home') permanentRedirect('/')
  return <PageView slug={slug} />
}
