import React from 'react'
import { RichText } from '@payloadcms/richtext-lexical/react'
import type { Section, SectionOf } from '@/lib/pages'
import type { Faq, Media, Robot, SocialPost, Solution, TeamMember } from '@/payload-types'
import { delay, esc, href, mediaAlt, mediaUrl, paragraphs, partial, payloadClient } from '@/lib/site'
import { personalEmailAllowed } from '@/lib/freeMail'
import { turnstileEnabled, turnstileSiteKey } from '@/lib/turnstile'
import { hasArticle } from './Article'
import { V } from './Document'
import { newTab, socialIcons } from './Chrome'
import { HeadlineText, Highlight, lines } from './Headline'

/**
 * One component per block in src/blocks. The class names, ids and structure are what public/assets/css and
 * public/assets/js select on (they come from the original static build), so keep them when editing.
 */

type Ctx = { onHome: boolean }

const ARROW_R = (
  <svg viewBox="0 0 14 14" fill="none" aria-hidden="true">
    <path d="M2 7h10M8.5 3.5 12 7l-3.5 3.5" stroke="currentColor" strokeWidth="1.4" />
  </svg>
)

/** On every video: no picture-in-picture or cast button, which on phones took the swipe meant for the page (design v9.2). */
const NO_PIP = 'disablepictureinpicture disableremoteplayback x-webkit-airplay="deny"'

/** "Video starts at": a media fragment (#t=seconds) on the address makes the browser open the video at that moment,
 *  so it carries on from the photo shown before it. A loop goes back to the real beginning. */
const at = (start?: number | null) => (typeof start === 'number' && start > 0 ? `#t=${start}` : '')

/** <video> written as a string: React leaves out the "muted" attribute when rendering on the server, and autoplay needs it. */
const film = (cls: string, src: string, position?: string | null, start?: number | null) =>
  src
    ? `<video ${NO_PIP} class="${cls}" src="${esc(src + at(start))}" muted loop playsinline preload="none" aria-hidden="true"${position ? ` style="object-position:${esc(position)}"` : ''}></video>`
    : ''

/**
 * The items an editor picked inside a section, in their order. Sections fall back to the whole collection when
 * nothing is picked. (Entries are ids rather than documents only when the query depth is too shallow.)
 */
const chosen = <T extends object>(list: (number | T)[] | null | undefined): T[] =>
  (list || []).filter((item): item is T => typeof item === 'object' && item !== null)

const json = (v: unknown) => JSON.stringify(v).replace(/</g, '\\u003c')

const PAUSE_ICONS =
  '<svg class="i-pause" viewBox="0 0 12 12" aria-hidden="true"><path d="M3 2h2v8H3zM7 2h2v8H7z" fill="currentColor"/></svg>' +
  '<svg class="i-play" viewBox="0 0 12 12" aria-hidden="true"><path d="M3 1.5v9L10.5 6 3 1.5Z" fill="currentColor"/></svg>'

type ButtonData = { id?: string | null; label: string; href: string }

/** Up to two buttons: the first solid, the second outlined. A link to another site opens in a new tab. */
const Buttons = ({ items, ms = 200 }: { items?: ButtonData[] | null; ms?: number }) =>
  items?.length ? (
    <div className="ab-ctas" data-rv="rise" style={delay(ms)}>
      {items.slice(0, 2).map((b, i) => (
        <a className={i === 0 ? 'sq sq-pri' : 'sq sq-sec'} href={b.href} key={b.id || i} {...newTab(b.href)}>
          <span className="sq-lb">{b.label}</span>
        </a>
      ))}
    </div>
  ) : null

const Body = ({ text }: { text?: string | null }) => (
  <div className="ab-txt-body" data-rv="rise" style={delay(120)}>
    {paragraphs(text).map((p, i) => (<p key={i}>{p}</p>))}
  </div>
)

/* ------------------------------------------------------------------ home sections */

function Hero({ b, onHome }: { b: SectionOf<'hero'> } & Ctx) {
  return (
    <div className="hero-pin" id="heroPin">
      <section className="hero2" id="hero" aria-label="AD Robotics">
        {/* hero banner: the humanoid silhouette (client asset), one frame with the photo's aspect */}
        <div className="h-img">
          <div className="h-frame" id="hFrame" style={{ '--hAR': '2560 / 1384' } as React.CSSProperties}>
            <img className="h-plate" src="/assets/media/hero-humanoid.jpg" alt="Silhouette of our humanoid against a blue light" fetchPriority="high" />
          </div>
        </div>
        <div className="shade" aria-hidden="true"></div>
        <svg className="grain" aria-hidden="true">
          <filter id="grainF"><feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves="2" stitchTiles="stitch"></feTurbulence></filter>
          <rect width="100%" height="100%" filter="url(#grainF)"></rect>
        </svg>
        <div className="content">
          <h1 className="hl">
            <span className="ln" id="l1">
              {(b.headline?.before || '').trim().split(/\s+/).filter(Boolean).map((w, i) => (
                <React.Fragment key={i}>
                  {i > 0 && ' '}
                  <span className="w"><span className="wi">{w}</span></span>
                </React.Fragment>
              ))}
            </span>{' '}
            <span className="ln" id="l2">
              <span className="w"><Highlight h={b.headline} className="wi eiko" /></span>
            </span>
          </h1>
          <div className="side" id="side">
            <p id="para">{b.subheading}</p>
            <div className="ctas" id="ctas">
              <a className="sq sq-pri" href={href(b.primaryHref, onHome)}><span className="sq-lb">{b.primaryLabel}</span></a>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

async function Solutions({ b, onHome }: { b: SectionOf<'solutions'> } & Ctx) {
  const payload = await payloadClient()
  const picked = chosen<Solution>(b.banners)
  const sols = picked.length ? picked : (await payload.find({ collection: 'solutions', sort: '_order', limit: 12, depth: 1 })).docs
  return (
    <section className="sv" id="solutions" aria-labelledby="sv-title">
      <div className="sv-intro">
        <h2 className="nh-h" id="sv-title" data-rv="rise"><HeadlineText h={b.headline} /></h2>
        <p className="nh-p" data-rv="rise" style={delay(120)}>{lines(b.intro || '')}</p>
      </div>
      <div className="sv-stack" id="svStack">
        {sols.map((s, i) => (
          <article className={s.filmStart ? 'sv-card sv-held' : 'sv-card'} id={s.slug} data-i={i} aria-labelledby={`sv-n${i}`} key={s.id}>
            <div
              className="sv-media"
              dangerouslySetInnerHTML={{
                __html:
                  `<img class="sv-still" src="${esc(mediaUrl(s.still))}" alt="${esc(mediaAlt(s.still))}" style="object-position:${esc(s.stillPosition || '50% 50%')}"${i > 0 ? ' decoding="async" loading="lazy"' : ''}>` +
                  film('sv-film', mediaUrl(s.film), s.stillPosition, s.filmStart),   // same focus as the photo, so the two sit exactly on top of each other
              }}
            />
            <div className="sv-shade" aria-hidden="true"></div>
            <div className="sv-body">
              <span className="sv-num">{String(i + 1).padStart(2, '0')}</span>
              <h3 className="sv-name" id={`sv-n${i}`}>{s.name}</h3>
              <p className="sv-line">{s.tagline}</p>
              <p className="sv-desc">{s.description}</p>
              <a className="sq sq-pri sv-cta" href={href('/#contact', onHome)} data-reason="Solutions enquiry" data-industry={s.name} aria-label={`${b.ctaLabel} about ${s.name.toLowerCase()}`}>
                <span className="sq-lb">{b.ctaLabel}</span>
              </a>
            </div>
            <ol className="sv-index" aria-hidden="true">
              {sols.map((o) => (<li className={o.id === s.id ? 'on' : undefined} key={o.id}>{o.name}</li>))}
            </ol>
          </article>
        ))}
      </div>
    </section>
  )
}

/**
 * A product's text, as editors type it: an empty line starts a new paragraph, rows that start with "- " make a list,
 * and **words** show in white. Everything is a span, because the text sits inside the product's <button>.
 */
function productText(text: string | null | undefined): React.ReactNode {
  const white = (line: string, cls?: string) =>
    line.split(/\*\*(.+?)\*\*/g).map((part, i) => (i % 2 ? <b className={cls} key={i}>{part}</b> : part))
  const out: React.ReactNode[] = []
  for (const block of (text || '').replace(/\r/g, '').split(/\n\s*\n/)) {
    let para: string[] = []
    let rows: string[] = []
    const flush = () => {
      // a paragraph that is nothing but **words** is the product's headline
      if (para.length) out.push(<span className={/^\*\*[^*]+\*\*$/.test(para.join(' ')) ? 'cp-p cp-hd' : 'cp-p'} key={out.length}>{white(para.join(' '), 'cp-lead')}</span>)
      if (rows.length) out.push(<span className="cp-ul" key={out.length}>{rows.map((r, i) => <span className="cp-li" key={i}>{white(r)}</span>)}</span>)
      para = []
      rows = []
    }
    for (const line of block.split('\n').map((l) => l.trim()).filter(Boolean)) {
      const row = /^[-–•]\s+(.*)$/.exec(line)
      if (row) { if (para.length) flush(); rows.push(row[1]) }
      else { if (rows.length) flush(); para.push(line) }
    }
    flush()
  }
  return out
}

async function Products({ b, onHome }: { b: SectionOf<'products'> } & Ctx) {
  const payload = await payloadClient()
  const pickedRobots = chosen<Robot>(b.robotCards)
  const robots = pickedRobots.length ? pickedRobots : (await payload.find({ collection: 'robots', sort: '_order', limit: 12, depth: 1 })).docs
  // tab order and ids are fixed: site.js (PROD_KEYS) and the footer links rely on them
  const tabs = [
    { id: 'robots', t: b.robots },
    { id: 'one-brain', t: b.intelligenceLayer },
    { id: 'fleet-orchestration', t: b.fleetOrchestration },
    { id: 'robots-as-a-service', t: b.robotsAsAService },
    { id: 'command-control', t: b.commandControl },
  ]
  // a tab that shows a video, as on Solutions: the photo is the video's frame at `start` seconds, and the video comes in
  // over it from that moment while its tab is open and on screen (site.js, .ccx-feed--main and filmEnter)
  const feed = (panel: number, id: string, name: string, start: number, alt: string) =>
    `<div class="cp-panel cp-ccx" data-panel="${panel}" role="tabpanel" aria-labelledby="pt-${id}"><div class="ccx-main">` +
    `<figure class="ccx-feed ccx-feed--main ccx-clean">` +
    `<img src="/assets/media/${name}.jpg?v=${V}" alt="${esc(alt)}" loading="lazy">` +
    `<video ${NO_PIP} class="ccx-film" src="/assets/media/${name}.mp4?v=${V}${at(start)}" muted loop playsinline preload="none" aria-hidden="true"></video>` +
    `</figure></div></div>`
  // each product's media, in tab order: the robot cards, the diagram, then the three videos
  const html = (__html: string) => <div className="cp-stage cp-stage-m cp-media" dangerouslySetInnerHTML={{ __html }} />
  const media = [
    <div className="cp-stage cp-stage-m cp-media" key="robots">
            <div className="cp-panel cp-robots on" data-panel="0" role="tabpanel" aria-labelledby="pt-robots">
              <div className="prod-row" style={{ '--n': robots.length } as React.CSSProperties}>
                {robots.map((r) => (
                  <article className="prod" tabIndex={0} aria-label={r.name} key={r.id}>
                    <div
                      className="prod-media"
                      dangerouslySetInnerHTML={{
                        __html:
                          `<img decoding="async" src="${esc(mediaUrl(r.image))}" alt="${esc(mediaAlt(r.image) || r.name)}" loading="lazy" style="object-position:${esc(r.imagePosition || '50% 50%')}">` +
                          film('prod-film', mediaUrl(r.film), r.filmPosition),
                      }}
                    />
                    <div className="prod-shade" aria-hidden="true"></div>
                    <div className="prod-bot">
                      <h3 className="prod-name">
                        {r.name}
                        {r.tag && (<span className="prod-soon-tag"><span className="prod-soon-dash">: </span>{r.tag}</span>)}
                      </h3>
                      <div className="prod-info"><p className="prod-desc">{r.description}</p></div>
                    </div>
                  </article>
                ))}
              </div>
            </div>
    </div>,
    html(partial('cc-diagram.html')),
    html(feed(2, 'fleet-orchestration', 'fleet-desert-fence', 0.8, 'One of our robots patrolling along a desert fence line')),
    html(feed(3, 'robots-as-a-service', 'raas-farm', 7.58, 'Our robodog finding a leaking pipe on a farm')),
    html(feed(4, 'command-control', 'ccx-light', 0.01, 'One of our robots on a night patrol, city lights behind it')),
  ]
  // One screen: the product names are a row of tabs (.cp-idx) and each product (.cp-it) holds its media and its text.
  // site.js slides the chosen product in; this is the structure it expects (see "Products" in docs/developer/frontend.md).
  return (
    <section className="cp2 cp-hz" id="products" aria-label="Products">
      <span className="sx-anchor" id="capabilities" aria-hidden="true"></span>
      <span className="sx-anchor" id="platform" aria-hidden="true"></span>
      <div className="cp-body">
        <div className="cp-text">
          <h2 className="cp-h"><HeadlineText h={b.headline} /></h2>
          <div className="cp-idx" role="tablist" aria-label="Products">
            {tabs.map(({ id, t }, i) => (
              <button type="button" role="tab" id={`pt-${id}`} className={i === 0 ? 'on' : undefined} aria-selected={i === 0} tabIndex={i === 0 ? 0 : -1} key={id}>
                <span className="cp-idx-n">0{i + 1}</span><span className="cp-idx-t">{t?.title}</span>
              </button>
            ))}
            {/* phones and tablets, where the names do not all fit: an arrow at the edge the row continues past. They are
                after the tabs so the tabs' own first/next styles hold; site.js shows them and moves to the next product. */}
            <span className="cp-more cp-more-l" aria-hidden="true"><i><svg viewBox="0 0 20 20" fill="none"><path d="M12.5 5 7.5 10 12.5 15" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" /></svg></i></span>
            <span className="cp-more cp-more-r" aria-hidden="true"><i><svg viewBox="0 0 20 20" fill="none"><path d="M7.5 5 12.5 10 7.5 15" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" /></svg></i></span>
          </div>
          <ol className="cp-list">
            {tabs.map(({ id, t }, i) => (
              <li className={i === 0 ? 'cp-it on' : 'cp-it'} id={id} aria-hidden={i !== 0} key={id}>
                {media[i]}
                {/* the text sits in a <button> because the design's styles are written for one; it does nothing when pressed */}
                <button type="button" tabIndex={-1} data-p={i}>
                  <span className="cp-b"><span className="cp-t"><span className="cp-tx">{t?.title}</span><svg className="cp-ar" viewBox="0 0 20 20" fill="none" aria-hidden="true"><path d="M5 7.5 10 12.5 15 7.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" /></svg></span><span className="cp-d"><span className="cp-di">{productText(t?.description)}</span></span></span>
                </button>
              </li>
            ))}
          </ol>
          <a className="sq sq-pri cp-cta" href={href('/#contact', onHome)} data-reason="Product demo"><span className="sq-lb">{b.ctaLabel}</span></a>
        </div>
      </div>
    </section>
  )
}

async function News({ b }: { b: SectionOf<'news'> }) {
  const payload = await payloadClient()
  const docs = (await payload.find({ collection: 'news', sort: '-publishedAt', limit: 12, depth: 1 })).docs
  const featured = docs.find((n) => n.featured) || docs[0]
  const others = docs.filter((n) => n !== featured).slice(0, 2)
  // another site's article if a link is given, otherwise the article's own page when it has one
  const to = (n: (typeof docs)[number]) => n.externalUrl || (hasArticle(n) ? `/news/${n.slug}` : '#')
  const card = (n: (typeof docs)[number], cls: string) => (
    <a className={`nw-card ${cls}`} href={to(n)} data-rv="rise" key={n.id} {...newTab(n.externalUrl)}>
      <span className="nw-media">
        <img decoding="async" src={mediaUrl(n.image)} alt="" loading="lazy" style={{ objectPosition: n.imagePosition || undefined }} />
      </span>
      <span className="nw-body">
        <span className="nw-t">{n.title}</span>
        <span className="nw-x">{n.summary}</span>
        <span className="nw-go">Read article{ARROW_R}</span>
      </span>
    </a>
  )
  return (
    <section className="news nw" id="news" aria-labelledby="nw-title">
      <div className="nw-head">
        <h2 className="nh-h" id="nw-title" data-rv="rise"><HeadlineText h={b.headline} /></h2>
      </div>
      {featured && (
        <div className={others.length ? 'nw-grid' : 'nw-grid nw-one'} data-rv-stagger="110">
          {card(featured, 'nw-feat')}
          {others.length > 0 && <div className="nw-list">{others.map((n) => card(n, 'nw-row'))}</div>}
        </div>
      )}
    </section>
  )
}

async function Social({ b }: { b: SectionOf<'social'> }) {
  const payload = await payloadClient()
  const pickedPosts = chosen<SocialPost>(b.posts)
  const posts = pickedPosts.length ? pickedPosts : (await payload.find({ collection: 'social-posts', sort: '_order', limit: 24, depth: 1 })).docs
  // site.js renders the cards from this JSON through <template id="pulseCard"> (in pulse-shell.html)
  const pulse = posts.map((p) => ({
    net: p.network,
    url: p.url,
    img: mediaUrl(p.image),
    date: p.dateLabel || '',
    text: p.text,
    ...(p.handle ? { handle: p.handle } : {}),
    ...(p.isVideo ? { video: true } : {}),
  }))
  return (
    <section className="soc pulse" id="social" aria-labelledby="pulse-title" hidden={Boolean(b.hidden)}>
      <div className="soc-head">
        <h2 className="nh-h" id="pulse-title" data-rv="rise"><HeadlineText h={b.headline} /></h2>
        <p className="nh-p">{b.intro}</p>
      </div>
      <div dangerouslySetInnerHTML={{ __html: partial('pulse-shell.html') }} style={{ display: 'contents' }} />
      <script type="application/json" id="pulseData" dangerouslySetInnerHTML={{ __html: json(pulse) }} />
      <script type="application/json" id="pulseIcons" dangerouslySetInnerHTML={{ __html: json(socialIcons()) }} />
    </section>
  )
}

function Contact({ b }: { b: SectionOf<'contact'> }) {
  const captcha = turnstileEnabled() ? turnstileSiteKey() : ''
  return (
    <section className="ct" id="contact" aria-label="Contact">
      {/* what the widget reports, for the form's script: set here, in the page, so it exists before the widget starts */}
      {captcha && (
        <script
          dangerouslySetInnerHTML={{
            __html:
              'window.ctCaptcha={failed:false,ask:false};' +
              'window.ctCaptchaOk=function(){ctCaptcha.failed=false;ctCaptcha.ask=false};' +
              'window.ctCaptchaError=function(){ctCaptcha.failed=true;return true};' +
              'window.ctCaptchaAsk=function(){ctCaptcha.ask=true};',
          }}
        />
      )}
      {captcha && <script src="https://challenges.cloudflare.com/turnstile/v0/api.js" async defer />}
      <div className="ct-grid">
        <div className="ct-intro">
          <h2 className="nh-h" data-rv="rise"><HeadlineText h={b.headline} /></h2>
          <p className="ct-sub">{b.subheading}</p>
          <p>{b.body}</p>
        </div>
        <form
          className="ct-form ct-min"
          id="ctForm"
          noValidate
          data-any-email={personalEmailAllowed() ? '' : undefined}
          data-success={b.successMessage || 'Thank you. Our team will be in touch shortly.'}
          data-error={b.errorMessage || 'Sorry, your enquiry could not be sent. Please try again.'}
        >
          {/* a trap for automated senders: people never see or reach this field, and anything that fills it in is ignored */}
          <div aria-hidden="true" style={{ position: 'absolute', left: '-9999px', width: 1, height: 1, overflow: 'hidden' }}>
            <label>Company website<input name="company_website" type="text" tabIndex={-1} autoComplete="off" /></label>
          </div>
          <label className="fld"><span>Name <em aria-hidden="true">required</em></span><input name="name" autoComplete="name" placeholder="Your full name" aria-describedby="ctErrName" required /><small className="fld-err" id="ctErrName"></small></label>
          <label className="fld"><span>Company email <em aria-hidden="true">required</em></span><input name="email" type="email" autoComplete="email" inputMode="email" placeholder="Your company email" aria-describedby="ctErrEmail" required /><small className="fld-err" id="ctErrEmail"></small></label>
          <label className="fld full"><span>Message <em>optional</em></span><textarea name="message" id="ctMsg" rows={6} placeholder="How can we help?" maxLength={2000} data-lenis-prevent></textarea></label>
          {/* CAPTCHA (Cloudflare Turnstile), only when its keys are set. It stays out of sight unless Cloudflare
              wants the visitor to confirm. Turnstile fills this element itself, so React must not manage it. */}
          {captcha && (
            <div
              className="ct-captcha"
              suppressHydrationWarning
              dangerouslySetInnerHTML={{
                __html: `<div class="cf-turnstile" data-sitekey="${esc(captcha)}" data-theme="dark" data-appearance="interaction-only" data-size="flexible" data-callback="ctCaptchaOk" data-error-callback="ctCaptchaError" data-before-interactive-callback="ctCaptchaAsk"></div>`,
              }}
            />
          )}
          <div className="ct-foot">
            <p className="ct-status" id="ctStatus" role="status"></p>
            <button className="sq sq-pri" type="submit"><span className="sq-lb">{b.submitLabel}</span></button>
          </div>
        </form>
      </div>
    </section>
  )
}

/* ------------------------------------------------------------------ page sections */

/**
 * The opening of an inner page. With a video: the title and buttons on the left, the video on the right, looping
 * silently with a pause button (site.js). Without one, the title stands on its own with the buttons beside it.
 */
function PageIntro({ b }: { b: SectionOf<'pageIntro'> }) {
  const video = mediaUrl(b.video)
  if (!video) {
    return (
      <section className="ab-intro" aria-labelledby="ab-title">
        <div className="ab-intro-grid ab-intro-v1">
          <div className="ab-intro-copy">
            <h1 className="nh-h ab-h1" id="ab-title" data-rv="rise" style={delay(80)}><HeadlineText h={b.headline} /></h1>
          </div>
          <div className="ab-intro-side"><Buttons items={b.buttons} ms={220} /></div>
        </div>
      </section>
    )
  }
  return (
    <section className="ab-intro" aria-labelledby="ab-title">
      <div className="ab-intro-grid ab-intro-v2">
        <div className="ab-intro-copy">
          <h1 className="nh-h" id="ab-title" data-rv="rise" style={delay(80)}><HeadlineText h={b.headline} /></h1>
          <Buttons items={b.buttons} ms={300} />
        </div>
        <div className="ab-film" data-rv="open" style={delay(160)}>
          {/* written as a string: React leaves out "muted", and autoplay needs it */}
          <div
            className="ab-reel ab-video"
            role="region"
            aria-label="Video"
            dangerouslySetInnerHTML={{
              __html:
                `<video ${NO_PIP} src="${esc(video + at(b.videoStart))}"${mediaUrl(b.videoPoster) ? ` poster="${esc(mediaUrl(b.videoPoster))}"` : ''} muted loop playsinline autoplay data-autoplay preload="auto" aria-hidden="true"></video>` +
                `<button class="ab-pause" type="button" aria-pressed="false" aria-label="Pause the video">${PAUSE_ICONS}</button>`,
            }}
          />
        </div>
      </div>
    </section>
  )
}

/**
 * Text beside a video ("What we do"). The videos play one after the other, on a loop, while the section is on
 * screen (site.js); the button pauses them. The video comes first in the markup, so on phones the text is moved above it.
 */
function TextWithVideo({ b }: { b: SectionOf<'textWithVideo'> }) {
  const id = `sec-${b.id}`
  const films = (b.videos || []).filter((v): v is Media => typeof v === 'object' && v !== null).map((v) => v.url || '').filter(Boolean)
  const film = films.length ? (
    <div
      className="ab-reel ab-video ab-people-film"
      data-rv="open"
      dangerouslySetInnerHTML={{
        __html:
          `<video ${NO_PIP} src="${esc(films[0] + at(b.videoStart))}" data-films="${esc(films.join('|'))}"${mediaUrl(b.videoPoster) ? ` poster="${esc(mediaUrl(b.videoPoster))}"` : ''} muted playsinline preload="metadata" aria-hidden="true"></video>` +
          `<button class="ab-pause is-paused" type="button" aria-pressed="true" aria-label="Play the video">${PAUSE_ICONS}</button>`,
      }}
    />
  ) : null
  const copy = (
    <div className="ab-split-copy">
      <h2 className="nh-h" id={id} data-rv="rise"><HeadlineText h={b.headline} /></h2>
      <Body text={b.body} />
    </div>
  )
  return (
    <section className="ab-txt ab-do2" aria-labelledby={id}>
      {b.flip ? (
        <div className="ab-split">{copy}{film}</div>
      ) : (
        <div className="ab-split ab-split--rev">{film}{copy}</div>
      )}
    </section>
  )
}

async function Team({ b }: { b: SectionOf<'team'> }) {
  const payload = await payloadClient()
  const pickedTeam = chosen<TeamMember>(b.members)
  const team = pickedTeam.length ? pickedTeam : (await payload.find({ collection: 'team-members', sort: '_order', limit: 12, depth: 1 })).docs
  return (
    <section className="ab-txt ab-people2" aria-labelledby="ab-people-title" hidden={Boolean(b.hidden)}>
      <div className="ab-people-grid">
        <div className="ab-people-copy">
          <h2 className="nh-h" id="ab-people-title" data-rv="rise"><HeadlineText h={b.headline} /></h2>
          <p data-rv="rise" style={delay(120)}>{b.body}</p>
          <Buttons items={b.buttons} ms={200} />
        </div>
        <div className="ab-reel ab-people-film" id="abReel" role="region" aria-roledescription="carousel" aria-label="The engineers behind the robots" data-rv="open" style={delay(160)}>
          <div className="ab-reel-bars" aria-hidden="true">{team.map((m) => (<i key={m.id}><b></b></i>))}</div>
          {team.map((m, i) => (
            <figure className={i === 0 ? 'ab-slide on' : 'ab-slide'} data-i={i} aria-hidden={i !== 0} key={m.id}>
              <img decoding={i ? 'async' : undefined} loading={i ? 'lazy' : undefined} src={mediaUrl(m.photo)} alt={mediaAlt(m.photo)} />
            </figure>
          ))}
          <button className="ab-pause" id="abReelPause" type="button" aria-pressed="false" aria-label="Pause the slideshow" dangerouslySetInnerHTML={{ __html: PAUSE_ICONS }} />
        </div>
      </div>
    </section>
  )
}

async function Faq({ b }: { b: SectionOf<'faq'> }) {
  const payload = await payloadClient()
  const pickedFaqs = chosen<Faq>(b.items)
  const faqs = pickedFaqs.length ? pickedFaqs : (await payload.find({ collection: 'faqs', sort: '_order', limit: 50, depth: 0 })).docs
  return (
    <section className="ab-faq" aria-labelledby="ab-faq-title">
      <div className="ab-faq-grid">
        <h2 className="nh-h" id="ab-faq-title" data-rv="rise"><HeadlineText h={b.headline} /></h2>
        <div className="faq-list" data-rv="rise" style={delay(120)}>
          {faqs.map((f, i) => (
            <details className="faq-it" name="faq" open={i === 0} key={f.id}>
              <summary><span>{f.question}</span><i aria-hidden="true"></i></summary>
              <div className="faq-a"><RichText data={f.answer} disableContainer /></div>
            </details>
          ))}
        </div>
      </div>
    </section>
  )
}

function RichTextSection({ b }: { b: SectionOf<'richText'> }) {
  const id = `sec-${b.id}`
  const titled = Boolean(b.headline?.before || b.headline?.highlight)
  return (
    <section className="ab-txt ab-rich" aria-labelledby={titled ? id : undefined}>
      <div className="ab-txt-grid">
        {titled && <h2 className="nh-h" id={id} data-rv="rise"><HeadlineText h={b.headline} /></h2>}
        <div className="ab-txt-body" data-rv="rise" style={delay(120)}>
          <RichText data={b.content} disableContainer />
        </div>
      </div>
    </section>
  )
}

/** A policy page (privacy, terms): the title stays on the left while the long text scrolls on the right. */
function Legal({ b }: { b: SectionOf<'legal'> }) {
  return (
    <section className="lg" aria-labelledby="lg-title">
      <div className="lg-grid">
        <div className="lg-head">
          <h1 className="nh-h" id="lg-title" data-rv="rise"><HeadlineText h={b.headline} /></h1>
        </div>
        {/* website change (12 Dec, client request): the date sits over the text column's top line, not under the title */}
        <div className="lg-main">
          {b.dateLine && <p className="lg-date">{b.dateLine}</p>}
          <div className="lg-body">
            <RichText data={b.content} disableContainer />
          </div>
        </div>
      </div>
    </section>
  )
}

export function RenderBlocks({ sections, onHome }: { sections: Section[] } & Ctx) {
  return (
    <>
      {sections.map((b) => {
        switch (b.blockType) {
          case 'hero': return <Hero b={b} onHome={onHome} key={b.id} />
          case 'solutions': return <Solutions b={b} onHome={onHome} key={b.id} />
          case 'products': return <Products b={b} onHome={onHome} key={b.id} />
          case 'news': return <News b={b} key={b.id} />
          case 'social': return <Social b={b} key={b.id} />
          case 'contact': return <Contact b={b} key={b.id} />
          case 'pageIntro': return <PageIntro b={b} key={b.id} />
          case 'textWithVideo': return <TextWithVideo b={b} key={b.id} />
          case 'team': return <Team b={b} key={b.id} />
          case 'faq': return <Faq b={b} key={b.id} />
          case 'richText': return <RichTextSection b={b} key={b.id} />
          case 'legal': return <Legal b={b} key={b.id} />
          default: return null
        }
      })}
    </>
  )
}
