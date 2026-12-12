import React from 'react'
import { RichText } from '@payloadcms/richtext-lexical/react'
import type { JSXConvertersFunction } from '@payloadcms/richtext-lexical/react'
import type { News } from '@/payload-types'
import { delay, mediaAlt, mediaUrl } from '@/lib/site'
import { HeadlineText } from './Headline'

/**
 * A news article's own page (/news/<link name>), from design v9.2's press release. It is built from the About page's
 * blocks (the opening grid, then heading-left / text-right rows) with a few `.pr-*` additions in brand.css.
 */

type Section = NonNullable<News['sections']>[number]

/** An article has a page of its own once it has at least one section. */
export const hasArticle = (n: Pick<News, 'sections'>): boolean => Boolean(n.sections?.length)

/**
 * The design keeps hyphenated words ("seed-funded") and "Abu Dhabi" on one line, so a phone never splits them.
 * In the build that is written by hand (`<span class="nb">`, `&nbsp;`); here it is done to whatever the editor types.
 */
const NBSP = String.fromCharCode(160) // a no-break space

/** The text cut at its hyphenated words: those are the odd entries. */
const pieces = (s: string): string[] => s.replace(/Abu Dhabi/g, 'Abu' + NBSP + 'Dhabi').split(/([\p{L}\p{N}]+(?:-[\p{L}\p{N}]+)+)/u)
const tidy = (s: string): React.ReactNode[] => pieces(s).map((part, i) => (i % 2 ? <span className="nb" key={i}>{part}</span> : part))

const converters: JSXConvertersFunction = ({ defaultConverters }) => ({
  ...defaultConverters,
  text: (args) => {
    const plain = defaultConverters.text
    const one = (text: string) => (typeof plain === 'function' ? plain({ ...args, node: { ...args.node, text } }) : text)
    // bold, italic and the rest are kept: each piece goes through the editor's own text converter
    return <>{pieces(args.node.text).map((part, i) => (i % 2 ? <span className="nb" key={i}>{one(part)}</span> : <React.Fragment key={i}>{one(part)}</React.Fragment>))}</>
  },
})

const Text = ({ data }: { data: Parameters<typeof RichText>[0]['data'] }) => <RichText data={data} converters={converters} disableContainer />

const quoted = (s: string) => (/^[“"]/.test(s.trim()) ? s.trim() : `“${s.trim()}”`)

function ArticleSection({ s }: { s: Section }) {
  const id = `pr-${s.id}`
  const heading = (
    <h2 className="nh-h" id={id} data-rv="rise"><HeadlineText h={s.headline} /></h2>
  )
  if (s.blockType === 'articleList') {
    return (
      <section className="ab-faq pr-sec" aria-labelledby={id}>
        <div className="ab-faq-grid">
          {heading}
          <div className="faq-list pr-list" data-rv="rise" style={delay(120)}>
            {(s.items || []).map((it) => (
              <div className="pr-row" key={it.id}>
                <h3>{tidy(it.title)}</h3>
                <Text data={it.text} />
              </div>
            ))}
          </div>
        </div>
      </section>
    )
  }
  return (
    <section className="ab-faq pr-sec" aria-labelledby={id}>
      <div className="ab-faq-grid">
        {heading}
        <div className="pr-text" data-rv="rise" style={delay(120)}>
          <Text data={s.content} />
          {s.quote && (
            <figure className="pr-quote">
              <blockquote>{tidy(quoted(s.quote))}</blockquote>
              {s.quoteBy && <figcaption>{tidy(s.quoteBy)}</figcaption>}
            </figure>
          )}
        </div>
      </div>
    </section>
  )
}

export function Article({ article }: { article: News }) {
  const titled = Boolean(article.headline?.before || article.headline?.highlight)
  return (
    <>
      <section className="ab-intro pr-intro" aria-labelledby="pr-title">
        <div className="ab-intro-grid ab-intro-v2">
          <div className="ab-intro-copy">
            <a className="pr-back" href="/#news">
              <svg viewBox="0 0 14 14" fill="none" aria-hidden="true"><path d="M12 7H2M5.5 3.5 2 7l3.5 3.5" stroke="currentColor" strokeWidth="1.4" /></svg>
              News
            </a>
            <h1 className="nh-h" id="pr-title" data-rv="rise" style={delay(80)}>
              {titled ? <HeadlineText h={article.headline} /> : article.title}
            </h1>
            {article.lede && <p className="ab-lede" data-rv="rise" style={delay(160)}>{tidy(article.lede)}</p>}
            {article.dateline && <p className="pr-date" data-rv="rise" style={delay(220)}>{tidy(article.dateline)}</p>}
          </div>
          <div className="ab-film" data-rv="open" style={delay(160)}>
            <div className="ab-reel pr-cover"><img src={mediaUrl(article.image)} alt={mediaAlt(article.image)} /></div>
          </div>
        </div>
      </section>
      {(article.sections || []).map((s) => (<ArticleSection s={s} key={s.id} />))}
    </>
  )
}
