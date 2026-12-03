import React from 'react'
import { RichText } from '@payloadcms/richtext-lexical/react'
import type { Section, SectionOf } from '@/lib/pages'
import type { Faq, Robot, SocialPost, Solution, TeamMember } from '@/payload-types'
import { delay, esc, href, mediaAlt, mediaSize, mediaUrl, paragraphs, partial, payloadClient, type MediaRef } from '@/lib/site'
import { personalEmailAllowed } from '@/lib/freeMail'
import { turnstileEnabled, turnstileSiteKey } from '@/lib/turnstile'
import { socialIcons } from './Chrome'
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

/** <video> written as a string: React leaves out the "muted" attribute when rendering on the server, and autoplay needs it. */
const film = (cls: string, src: string, position?: string | null) =>
  src
    ? `<video class="${cls}" src="${esc(src)}" muted loop playsinline preload="none" aria-hidden="true"${position ? ` style="object-position:${esc(position)}"` : ''}></video>`
    : ''

/**
 * The items an editor picked inside a section, in their order. Sections fall back to the whole collection when
 * nothing is picked. (Entries are ids rather than documents only when the query depth is too shallow.)
 */
const chosen = <T extends object>(list: (number | T)[] | null | undefined): T[] =>
  (list || []).filter((item): item is T => typeof item === 'object' && item !== null)

const json = (v: unknown) => JSON.stringify(v).replace(/</g, '\\u003c')

const Figure = ({ image, position, className = 'ab-fig', ms = 160 }: { image: MediaRef; position?: string | null; className?: string; ms?: number }) =>
  mediaUrl(image) ? (
    <figure className={className} data-rv="unveil" style={delay(ms)}>
      <img decoding="async" src={mediaUrl(image)} alt={mediaAlt(image)} {...mediaSize(image)} loading="lazy" style={{ objectPosition: position || undefined }} />
    </figure>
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
        {/* three layers on one frame with the photo's aspect: clean background, robot arm, human hand (v2.css · hero entrance) */}
        <div className="h-img">
          <div className="h-frame" id="hFrame">
            <img className="h-plate" src="/assets/media/hero-plate.webp" alt="A robotic hand reaching toward a human hand" fetchPriority="high" />
            <img className="h-hand h-robot" src="/assets/media/hero-robot.webp" alt="" style={{ left: '-20%', top: '26.89%', width: '64.808%', height: '32.372%' }} />
            <img className="h-hand h-human" src="/assets/media/hero-human.webp" alt="" style={{ left: '59.615%', top: '45.47%', width: '60.385%', height: '24.582%' }} />
          </div>
        </div>
        <div className="shade" aria-hidden="true"></div>
        <canvas id="fx" aria-hidden="true"></canvas>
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
              <button className="sq sq-sec" type="button" data-film><span className="sq-lb">{b.videoLabel}</span></button>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

/** The full-screen video the hero's button opens. Rendered outside <main> by PageView. */
export function FilmBox({ b }: { b: SectionOf<'hero'> }) {
  return (
    <div className="film-box" id="filmBox" hidden role="dialog" aria-modal="true" aria-label={b.videoLabel || 'Watch video'}>
      <button className="close" id="filmClose" type="button" aria-label="Close video">
        <svg viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M2 2l12 12M14 2L2 14" stroke="currentColor" strokeWidth="1.4"></path></svg>
      </button>
      <video id="filmVid" controls playsInline preload="none" poster={mediaUrl(b.filmPoster) || undefined}>
        {mediaUrl(b.film) && <source src={mediaUrl(b.film)} type="video/mp4" />}
      </video>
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
          <article className="sv-card" id={s.slug} data-i={i} aria-labelledby={`sv-n${i}`} key={s.id}>
            <div
              className="sv-media"
              dangerouslySetInnerHTML={{
                __html:
                  `<img class="sv-still" src="${esc(mediaUrl(s.still))}" alt="${esc(mediaAlt(s.still))}"${i > 0 ? ' decoding="async" loading="lazy"' : ''}>` +
                  film('sv-film', mediaUrl(s.film)),
              }}
            />
            <div className="sv-shade" aria-hidden="true"></div>
            <div className="sv-body">
              <span className="sv-num">{String(i + 1).padStart(2, '0')}</span>
              <h3 className="sv-name" id={`sv-n${i}`}>
                <span className="sr">{s.name}: </span>
                <HeadlineText h={s.headline} />
              </h3>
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

async function Products({ b, onHome }: { b: SectionOf<'products'> } & Ctx) {
  const payload = await payloadClient()
  const pickedRobots = chosen<Robot>(b.robotCards)
  const robots = pickedRobots.length ? pickedRobots : (await payload.find({ collection: 'robots', sort: '_order', limit: 12, depth: 1 })).docs
  // tab order and ids are fixed: site.js (PROD_KEYS) and the footer links rely on them
  const tabs = [
    { id: 'robots', t: b.robots },
    { id: 'command-control', t: b.commandControl },
    { id: 'intelligence-layer', t: b.intelligenceLayer },
  ]
  return (
    <section className="cp2" id="products" aria-label="Products">
      <span className="sx-anchor" id="capabilities" aria-hidden="true"></span>
      <span className="sx-anchor" id="platform" aria-hidden="true"></span>
      <div className="cp-body">
        <div className="cp-text">
          <h2 className="cp-h"><HeadlineText h={b.headline} /></h2>
          <p className="cp-intro">{b.intro}</p>
          <ol className="cp-list" role="tablist" aria-label="Products">
            {tabs.map(({ id, t }, i) => (
              <li className={i === 0 ? 'cp-it on' : 'cp-it'} id={id} role="presentation" key={id}>
                <button type="button" role="tab" id={`pt-${id}`} aria-selected={i === 0} data-p={i}>
                  <span className="cp-b"><span className="cp-t">{t?.title}</span><span className="cp-d">{t?.description}</span></span>
                </button>
              </li>
            ))}
          </ol>
          <a className="sq sq-pri cp-cta" href={href('/#contact', onHome)} data-reason="Product demo"><span className="sq-lb">{b.ctaLabel}</span></a>
        </div>
        <div className="cp-stage" id="cpStage">
          <div dangerouslySetInnerHTML={{ __html: partial('cc-diagram.html') }} style={{ display: 'contents' }} />
          <div className="cp-panel cp-robots on" data-panel="0" role="tabpanel" aria-labelledby="pt-robots">
            <div className="prod-row">
              {robots.map((r) => (
                <article className="prod" tabIndex={0} aria-label={r.name} key={r.id}>
                  <div
                    className="prod-media"
                    dangerouslySetInnerHTML={{
                      __html:
                        `<img decoding="async" src="${esc(mediaUrl(r.image))}" alt="${esc(r.name)}" loading="lazy" style="object-position:${esc(r.imagePosition || '50% 50%')}">` +
                        film('prod-film', mediaUrl(r.film), r.filmPosition),
                    }}
                  />
                  <div className="prod-shade" aria-hidden="true"></div>
                  <div className="prod-bot">
                    <h3 className="prod-name">{r.name}</h3>
                    <div className="prod-info"><p className="prod-desc">{r.description}</p></div>
                  </div>
                </article>
              ))}
            </div>
          </div>
          <div dangerouslySetInnerHTML={{ __html: partial('command-control.html') }} style={{ display: 'contents' }} />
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
  const card = (n: (typeof docs)[number], cls: string) => (
    <a className={`nw-card ${cls}`} href={n.externalUrl || '#'} data-rv="rise" key={n.id}>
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
        <div className="nw-aside">
          <p className="nh-p">{b.intro}</p>
          <a className="sq sq-pri" href={b.buttonHref || '#'}><span className="sq-lb">{b.buttonLabel}</span></a>
        </div>
      </div>
      {featured && (
        <div className="nw-grid" data-rv-stagger="110">
          {card(featured, 'nw-feat')}
          <div className="nw-list">{others.map((n) => card(n, 'nw-row'))}</div>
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
    ...(p.isVideo ? { video: true } : {}),
  }))
  return (
    <section className="soc pulse" id="social" aria-labelledby="pulse-title">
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
          <dl className="ct-direct ct-office"><div><dt>{b.officeLabel}</dt><dd>{b.office}</dd></div></dl>
          {/* a trap for automated senders: people never see or reach this field, and anything that fills it in is ignored */}
          <div aria-hidden="true" style={{ position: 'absolute', left: '-9999px', width: 1, height: 1, overflow: 'hidden' }}>
            <label>Company website<input name="company_website" type="text" tabIndex={-1} autoComplete="off" /></label>
          </div>
          <label className="fld"><span>Name</span><input name="name" autoComplete="name" required /></label>
          <label className="fld"><span>Company email</span><input name="email" type="email" autoComplete="email" inputMode="email" required /></label>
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

function PageIntro({ b }: { b: SectionOf<'pageIntro'> }) {
  return (
    <section className="ab-intro" aria-labelledby="ab-title">
      <div className="ab-intro-grid ab-intro-v1">
        <div className="ab-intro-copy">
          <h1 className="nh-h ab-h1" id="ab-title" data-rv="rise" style={delay(80)}>
            <span className="ab-ln">{b.headline?.before}</span>{' '}
            <span className="ab-ln"><Highlight h={b.headline} /></span>
          </h1>
        </div>
        <div className="ab-intro-side" data-rv="rise" style={delay(220)}>
          <p className="ab-lede">{b.lede}</p>
        </div>
      </div>
    </section>
  )
}

function TextWithCards({ b }: { b: SectionOf<'textWithCards'> }) {
  const id = `sec-${b.id}`
  return (
    <section className="ab-txt ab-do" aria-labelledby={id}>
      <div className="ab-txt-grid">
        <div className="ab-do-copy">
          <h2 className="nh-h" id={id} data-rv="rise"><HeadlineText h={b.headline} /></h2>
          <Body text={b.body} />
        </div>
        <div className="ab-vm" data-rv-stagger="140">
          {(b.cards || []).map((c) => (
            <div className="ab-vm-card" data-rv="rise" key={c.id}>
              <h2><span data-hl="e1" data-hl-c="sage" data-hl-w="1.5">{c.label}</span></h2>
              <p>{c.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

function TextWithPicture({ b }: { b: SectionOf<'textWithPicture'> }) {
  const id = `sec-${b.id}`
  return (
    <section className={b.flip ? 'ab-txt ab-pic ab-pic--flip' : 'ab-txt ab-pic'} aria-labelledby={id}>
      <div className="ab-txt-grid">
        <div className="ab-pic-copy">
          <h2 className="nh-h" id={id} data-rv="rise"><HeadlineText h={b.headline} /></h2>
          <Body text={b.body} />
        </div>
        <Figure image={b.image} position={b.imagePosition} />
      </div>
    </section>
  )
}

async function Team({ b }: { b: SectionOf<'team'> }) {
  const payload = await payloadClient()
  const pickedTeam = chosen<TeamMember>(b.members)
  const team = pickedTeam.length ? pickedTeam : (await payload.find({ collection: 'team-members', sort: '_order', limit: 12, depth: 1 })).docs
  return (
    <section className="ab-txt ab-team" aria-labelledby="ab-people-title" hidden={Boolean(b.hidden)}>
      <div className="ab-txt-grid">
        <div className="ab-people-copy">
          <h2 className="nh-h" id="ab-people-title" data-rv="rise"><HeadlineText h={b.headline} /></h2>
          <p data-rv="rise" style={delay(120)}>{b.body}</p>
          <div className="ab-ctas" data-rv="rise" style={delay(200)}>
            <a className="sq sq-pri" href="/#solutions"><span className="sq-lb">See our solutions</span></a>
            <a className="sq sq-sec" href="/#contact"><span className="sq-lb">Contact Us</span></a>
          </div>
        </div>
        <div className="ab-reel" id="abReel" role="region" aria-roledescription="carousel" aria-label="The engineers behind the robots" data-rv="open" style={delay(160)}>
          <div className="ab-reel-bars" aria-hidden="true">{team.map((m) => (<i key={m.id}><b></b></i>))}</div>
          {team.map((m, i) => (
            <figure className={i === 0 ? 'ab-slide on' : 'ab-slide'} data-i={i} aria-hidden={i !== 0} key={m.id}>
              <img decoding={i ? 'async' : undefined} loading={i ? 'lazy' : undefined} src={mediaUrl(m.photo)} alt={mediaAlt(m.photo)} />
              <figcaption><span className="ab-role">{m.role}</span></figcaption>
            </figure>
          ))}
          <button className="ab-pause" id="abReelPause" type="button" aria-pressed="false" aria-label="Pause the slideshow">
            <svg className="i-pause" viewBox="0 0 12 12" aria-hidden="true"><path d="M3 2h2v8H3zM7 2h2v8H7z" fill="currentColor" /></svg>
            <svg className="i-play" viewBox="0 0 12 12" aria-hidden="true"><path d="M3 1.5v9L10.5 6 3 1.5Z" fill="currentColor" /></svg>
          </button>
        </div>
      </div>
    </section>
  )
}

function Careers({ b }: { b: SectionOf<'careers'> }) {
  return (
    <section className="ab-txt ab-jobs" id="careers" aria-labelledby="ab-jobs-title">
      <div className="ab-txt-grid">
        <h2 className="nh-h" id="ab-jobs-title" data-rv="rise"><HeadlineText h={b.headline} /></h2>
        <Figure image={b.image} position={b.imagePosition} className="ab-fig ab-jobs-fig" ms={120} />
        {/* Greenhouse replaces the contents of #grnhse_app with its listing, so React must not manage what is inside */}
        <div
          className="jb-embed"
          data-rv="rise"
          style={delay(160)}
          suppressHydrationWarning
          dangerouslySetInnerHTML={{
            __html: `<div id="grnhse_app">${b.jobBoardUrl ? `<a class="jb-fallback" href="${esc(b.jobBoardUrl)}" target="_blank" rel="noopener">${esc(b.jobBoardLabel || '')}</a>` : ''}</div>`,
          }}
        />
      </div>
      {/* Greenhouse starts on the window "load" event, so it has to be in the page itself, not added afterwards */}
      <script src="https://boards.eu.greenhouse.io/embed/job_board/js?for=adrobotics" async />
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
          case 'textWithCards': return <TextWithCards b={b} key={b.id} />
          case 'textWithPicture': return <TextWithPicture b={b} key={b.id} />
          case 'team': return <Team b={b} key={b.id} />
          case 'careers': return <Careers b={b} key={b.id} />
          case 'faq': return <Faq b={b} key={b.id} />
          case 'richText': return <RichTextSection b={b} key={b.id} />
          default: return null
        }
      })}
    </>
  )
}
