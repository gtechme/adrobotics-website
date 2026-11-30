import type { Metadata } from 'next'
import { ComingSoon } from '@/components/ComingSoon'
import { comingSoonMeta } from '@/lib/comingSoon'

export const dynamic = 'force-dynamic'

/** Always available, so the page can be checked before coming soon mode is switched on. Kept out of search engines. */
export const metadata: Metadata = { ...comingSoonMeta, robots: { index: false, follow: false } }

export default function ComingSoonPage() {
  return <ComingSoon />
}
