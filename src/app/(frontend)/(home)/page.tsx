import type { Metadata } from 'next'
import { ComingSoon } from '@/components/ComingSoon'
import { PageView, pageMetadata } from '@/components/PageView'
import { comingSoonMeta, showComingSoon } from '@/lib/comingSoon'

export const dynamic = 'force-dynamic'

export const generateMetadata = async (): Promise<Metadata> => ((await showComingSoon()) ? comingSoonMeta : pageMetadata('home'))

export default async function HomePage() {
  if (await showComingSoon()) return <ComingSoon />
  return <PageView slug="home" />
}
