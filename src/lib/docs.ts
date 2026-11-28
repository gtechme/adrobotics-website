import fs from 'fs'
import path from 'path'
import { Marked, type Tokens } from 'marked'

/**
 * The documentation at /docs is the Markdown in the repository's docs/ folder, so the same files read well on
 * GitHub and in the site. docs/nav.json is the table of contents. Nothing here is cached beyond the request in
 * development, so an edited file shows on reload.
 */

export type NavPage = { slug: string; title: string }
export type NavGuide = { title: string; slug: string; summary: string; pages: NavPage[] }
export type TocItem = { id: string; text: string; depth: 2 | 3 }
export type Doc = { guide: NavGuide; page: NavPage; html: string; toc: TocItem[]; prev?: DocLink; next?: DocLink }
export type DocLink = { href: string; title: string; guide: string }
export type SearchEntry = { href: string; title: string; guide: string; heading: string; text: string }

const DOCS_DIR = path.join(process.cwd(), 'docs')

export const docsNav = (): NavGuide[] => JSON.parse(fs.readFileSync(path.join(DOCS_DIR, 'nav.json'), 'utf8'))

export const docHref = (guide: string, page: string) => `/docs/${guide}/${page}`

const slugify = (text: string) =>
  text.toLowerCase().replace(/<[^>]+>/g, '').replace(/&[a-z]+;/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '')

const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')

const readSource = (guide: string, page: string): string | null => {
  // only files named in nav.json are ever read, so the address can never reach outside docs/
  const known = docsNav().find((g) => g.slug === guide)?.pages.some((p) => p.slug === page)
  if (!known) return null
  const file = path.join(DOCS_DIR, guide, `${page}.md`)
  return fs.existsSync(file) ? fs.readFileSync(file, 'utf8') : null
}

/** A relative link or image address in a Markdown file, as an address in the site. */
function resolve(guide: string, target: string, kind: 'link' | 'image'): string {
  if (/^([a-z]+:|\/|#)/i.test(target)) return target
  const [file, hash = ''] = target.split('#')
  const joined = path.posix.normalize(path.posix.join(guide, file))
  if (joined.startsWith('..')) return target // points outside docs/ (for example CHANGELOG.md): leave it as written
  if (kind === 'image') return `/docs/asset/${joined}`
  return joined.endsWith('.md') ? `/docs/${joined.slice(0, -3)}${hash ? `#${hash}` : ''}` : target
}

function render(guide: string, source: string): { html: string; toc: TocItem[] } {
  const toc: TocItem[] = []
  const used = new Map<string, number>()
  const marked = new Marked({ gfm: true })
  marked.use({
    renderer: {
      heading(this: { parser: { parseInline: (t: Tokens.Generic[]) => string } }, token: Tokens.Heading) {
        const inner = this.parser.parseInline(token.tokens)
        if (token.depth === 1) return `<h1>${inner}</h1>\n`
        let id = slugify(token.text) || 'section'
        const n = used.get(id) || 0
        used.set(id, n + 1)
        if (n) id = `${id}-${n + 1}`
        if (token.depth === 2 || token.depth === 3) toc.push({ id, text: token.text.replace(/[*_`]/g, ''), depth: token.depth })
        return `<h${token.depth} id="${id}"><a class="doc-anchor" href="#${id}" aria-label="Link to this section">#</a>${inner}</h${token.depth}>\n`
      },
      image(token: Tokens.Image) {
        const src = resolve(guide, token.href, 'image')
        return `<figure class="doc-shot"><a href="${esc(src)}" target="_blank" rel="noopener"><img src="${esc(src)}" alt="${esc(token.text)}" loading="lazy"></a>${token.text ? `<figcaption>${esc(token.text)}</figcaption>` : ''}</figure>`
      },
      link(this: { parser: { parseInline: (t: Tokens.Generic[]) => string } }, token: Tokens.Link) {
        const href = resolve(guide, token.href, 'link')
        const external = /^https?:/i.test(href)
        return `<a href="${esc(href)}"${external ? ' target="_blank" rel="noopener"' : ''}>${this.parser.parseInline(token.tokens)}</a>`
      },
      table(this: { parser: { parseInline: (t: Tokens.Generic[]) => string } }, token: Tokens.Table) {
        const cell = (c: Tokens.TableCell, tag: string) => `<${tag}${c.align ? ` style="text-align:${c.align}"` : ''}>${this.parser.parseInline(c.tokens)}</${tag}>`
        const head = `<tr>${token.header.map((c) => cell(c, 'th')).join('')}</tr>`
        const body = token.rows.map((r) => `<tr>${r.map((c) => cell(c, 'td')).join('')}</tr>`).join('')
        return `<div class="doc-table"><table><thead>${head}</thead><tbody>${body}</tbody></table></div>\n`
      },
    },
  })
  // a paragraph that is only an image would otherwise wrap the <figure> in a <p>
  const html = (marked.parse(source) as string).replace(/<p>(<figure class="doc-shot">[\s\S]*?<\/figure>)<\/p>/g, '$1')
  return { html, toc }
}

const flat = (): { guide: NavGuide; page: NavPage }[] => docsNav().flatMap((guide) => guide.pages.map((page) => ({ guide, page })))

export function getDoc(guideSlug: string, pageSlug: string): Doc | null {
  const source = readSource(guideSlug, pageSlug)
  if (source == null) return null
  const all = flat()
  const i = all.findIndex((d) => d.guide.slug === guideSlug && d.page.slug === pageSlug)
  const link = (d?: { guide: NavGuide; page: NavPage }): DocLink | undefined =>
    d && { href: docHref(d.guide.slug, d.page.slug), title: d.page.title, guide: d.guide.title }
  return { guide: all[i].guide, page: all[i].page, ...render(guideSlug, source), prev: link(all[i - 1]), next: link(all[i + 1]) }
}

/** One entry per section of every page, for the search box. */
export function searchIndex(): SearchEntry[] {
  const plain = (md: string) =>
    md
      .replace(/```[\s\S]*?```/g, ' ')
      .replace(/!\[[^\]]*\]\([^)]*\)/g, ' ')
      .replace(/\[([^\]]+)\]\([^)]*\)/g, '$1')
      .replace(/^\|[\s:|-]+\|$/gm, ' ')
      .replace(/[|*_`>#]/g, ' ')
      .replace(/\s+/g, ' ')
      .trim()
  const out: SearchEntry[] = []
  for (const { guide, page } of flat()) {
    const source = readSource(guide.slug, page.slug)
    if (!source) continue
    const href = docHref(guide.slug, page.slug)
    const used = new Map<string, number>()
    const parts = source.split(/^(?=#{2,3} )/m)
    parts.forEach((part, i) => {
      const m = i === 0 ? null : part.match(/^#{2,3} (.+)$/m)
      let id = ''
      if (m) {
        id = slugify(m[1]) || 'section'
        const n = used.get(id) || 0
        used.set(id, n + 1)
        if (n) id = `${id}-${n + 1}`
      }
      const text = plain(m ? part.slice(part.indexOf('\n') + 1) : part.replace(/^# .+$/m, ''))
      if (text || m) out.push({ href: id ? `${href}#${id}` : href, title: page.title, guide: guide.title, heading: m ? m[1].replace(/[*_`]/g, '') : '', text: text.slice(0, 600) })
    })
  }
  return out
}

/** A file under docs/ that the pages may show: images only. */
export function docAsset(parts: string[]): { file: string; type: string } | null {
  const rel = path.posix.normalize(parts.join('/'))
  const types: Record<string, string> = { '.png': 'image/png', '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg', '.webp': 'image/webp', '.gif': 'image/gif', '.svg': 'image/svg+xml' }
  const type = types[path.extname(rel).toLowerCase()]
  if (!type || rel.startsWith('..') || rel.includes('\0')) return null
  const file = path.join(DOCS_DIR, rel)
  if (!file.startsWith(DOCS_DIR + path.sep) || !fs.existsSync(file)) return null
  return { file, type }
}
