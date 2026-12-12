import React from 'react'
import type { CSSProperties } from 'react'
import type { Footer as FooterData, Header as HeaderData } from '@/payload-types'
import { href, partial } from '@/lib/site'
import { Highlight, lines } from './Headline'

/** The official primary logo (white SVG). The loader keeps the earlier artwork its emblem drawing was traced from. */
const LOGO = '/assets/media/adr-logo-white.svg'

type Icons = Record<string, { name: string; svg: string }>
export const socialIcons = (): Icons => JSON.parse(partial('pulse-icons.json'))

const ARROW_R = (
  <svg viewBox="0 0 14 14" fill="none" aria-hidden="true">
    <path d="M2 7h10M8.5 3.5 12 7l-3.5 3.5" stroke="currentColor" strokeWidth="1.4" />
  </svg>
)

/** A link to another site opens in a new tab. */
export const newTab = (to: string | null | undefined) => (/^https?:/.test(to || '') ? { target: '_blank', rel: 'noopener' } : {})

export function Brand({ onHome }: { onHome: boolean }) {
  return (
    <a className="brand" id="brand" href={onHome ? '#top' : '/'} aria-label="AD Robotics home">
      <img src={LOGO} alt="" />
    </a>
  )
}

/**
 * The menu. Wide screens: the row of links, each with an optional small dropdown. Phones (760px and below): the row is
 * replaced by the menu button, which opens the full-screen menu (#mnav) with the same links, numbered, then the button's
 * link, and the dropdown links at the bottom. site.js opens and closes it.
 */
export function Header({ data, onHome, current }: { data: HeaderData; onHome: boolean; current?: string }) {
  const links = data.links || []
  const isCurrent = (to: string) => Boolean(current && to === current)
  // on phones the button on the right ("Contact Us") is also the last numbered item of the menu
  const numbered = [...links.map((l) => ({ id: l.id, label: l.label, href: l.href })), ...(data.cta?.label ? [{ id: 'cta', label: data.cta.label, href: data.cta.href }] : [])]
  const under = links.flatMap((l) => l.dropdown || [])
  return (
    <>
      <header className="nav" id="nav">
        <span className="nav-spacer" aria-hidden="true"></span>
        <nav className="nav-links" aria-label="Primary">
          {links.map((l) => (
            <div className="nav-item" key={l.id}>
              <a href={href(l.href, onHome)} aria-current={isCurrent(l.href) ? 'true' : undefined} {...newTab(l.href)}>
                {l.label}
              </a>
              {Boolean(l.dropdown?.length) && (
                <div className="nav-dd">
                  {(l.dropdown || []).map((d) => (
                    <a key={d.id} href={href(d.href, onHome)} {...newTab(d.href)}>
                      <span>{d.label}</span>
                      {ARROW_R}
                    </a>
                  ))}
                </div>
              )}
            </div>
          ))}
        </nav>
        <div className="nav-right">
          {data.cta?.label && (
            <a className="sq sq-pri sq-sm" href={href(data.cta.href, onHome)}>
              <span className="sq-lb">{data.cta.label}</span>
            </a>
          )}
          <button className="nav-burger" type="button" aria-label="Open menu" aria-expanded="false" aria-controls="mnav">
            <span></span><span></span><span></span>
          </button>
        </div>
      </header>
      <div className="mnav" id="mnav" aria-hidden="true">
        <nav aria-label="Menu">
          <ul>
            {numbered.map((l, i) => (
              <li key={l.id}>
                <a className="mi" href={href(l.href, onHome)} style={{ '--i': i } as CSSProperties} aria-current={isCurrent(l.href) ? 'page' : undefined} {...newTab(l.href)}>
                  <span className="n">{String(i + 1).padStart(2, '0')}</span>
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
          {under.map((d) => (
            <a className="mnav-join" key={d.id} href={href(d.href, onHome)} {...newTab(d.href)}>
              <span>{d.label}</span>
              {ARROW_R}
            </a>
          ))}
        </nav>
      </div>
    </>
  )
}

/**
 * The footer: the closing line, four link columns under solid label bars, a slim row with the office on the left and
 * the social links (as text) on the right, then the logo and the copyright line. ("Back to top" is ToTop, below.)
 */
export function Footer({ data, onHome }: { data: FooterData; onHome: boolean }) {
  const icons = socialIcons()
  const h = data.headline
  return (
    <footer className="ft3" id="footer">
      <div className="ft3-bg" aria-hidden="true"></div>
      <div className="ft3-in">
        <div className="ft3-top">
          <h2 className="ft3-h">
            {h?.before && lines(h.before.trim())}
            {h?.before && h?.highlight && (h.breakBeforeHighlight ? <br /> : ' ')}
            <Highlight h={h} />
            {h?.after && ` ${h.after.trim()}`}
          </h2>
        </div>
        <nav className="ft4" aria-label="Site">
          {(data.columns || []).map((col) => (
            <div className="ft4-col" key={col.id}>
              <span className="ft4-lb">{col.label}</span>
              {(col.links || []).map((l) => (
                <a key={l.id} href={href(l.href, onHome)} {...newTab(l.href)}>{l.label}</a>
              ))}
            </div>
          ))}
        </nav>
        <div className="ft4-bar">
          <span className="ft4-hq">{data.office && (<><i aria-hidden="true"></i>{data.office}</>)}</span>
          <span className="ft4-soc">
            {(data.social || []).map((s) => (
              <a key={s.id} className="ft4-soc-a" href={href(s.href, onHome)} data-net={s.network} {...newTab(s.href)}>
                {icons[s.network]?.name || s.network}
              </a>
            ))}
          </span>
        </div>
        <div className="ft3-sign">
          <a className="ft3-logo" id="ftMark" href="#top" aria-label="AD Robotics, back to the top">
            <img decoding="async" src={LOGO} alt="AD Robotics" loading="lazy" />
          </a>
          <div className="ft3-meta">
            <span>{data.copyright}</span>
          </div>
        </div>
      </div>
    </footer>
  )
}

/**
 * "Back to top": a round button fixed to the bottom right corner, shown once the visitor has scrolled down a screen
 * (site.js sets .on). In the design build it is the last thing in the footer's bottom row; the client asked for it to
 * follow the page instead, with the copyright line taking its place on the right.
 */
export function ToTop() {
  return (
    <a className="ft3-up to-top" id="toTop" href="#top" aria-label="Back to top">
      <svg viewBox="0 0 14 14" fill="none" aria-hidden="true">
        <path d="M7 12.5V1.5M2.5 6L7 1.5 11.5 6" stroke="currentColor" strokeWidth="1.4"></path>
      </svg>
    </a>
  )
}
