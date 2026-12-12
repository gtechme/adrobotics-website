import type { Metadata } from 'next'
import { notFound, redirect } from 'next/navigation'
import { cache } from 'react'
import { Article, hasArticle } from '@/components/Article'
import { Shell } from '@/components/PageView'
import { showComingSoon } from '@/lib/comingSoon'
import { payloadClient } from '@/lib/site'

export const dynamic = 'force-dynamic'

type Props = { params: Promise<{ slug: string }> }

/** One news article by its link name. Only articles with a full article (at least one section) have a page. */
const getArticle = cache(async (slug: string) => {
  const payload = await payloadClient()
  const doc = (await payload.find({ collection: 'news', where: { slug: { equals: slug } }, limit: 1, depth: 1 })).docs[0]
  return doc && hasArticle(doc) ? doc : null
})

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const article = await getArticle((await params).slug)
  return article ? { title: `${article.title} · AD Robotics`, description: article.lede || article.summary } : {}
}

export default async function ArticlePage({ params }: Props) {
  const { slug } = await params
  if (await showComingSoon()) redirect('/') // coming soon mode: every page leads to the coming soon page, temporarily
  const article = await getArticle(slug)
  if (!article) notFound()
  return (
    <Shell>
      <Article article={article} />
    </Shell>
  )
}
