import React from 'react'
import type { Footer as FooterData, Header as HeaderData } from '@/payload-types'
import { href, partial } from '@/lib/site'
import { Highlight, lines } from './Headline'

const LOGO = '/assets/media/image-02-04c23deb85.png'

type Icons = Record<string, { name: string; svg: string }>
export const socialIcons = (): Icons => JSON.parse(partial('pulse-icons.json'))

const ARROW =
  '<svg class="ft3-arr" viewBox="0 0 14 14" fill="none" aria-hidden="true"><path d="M3.5 10.5l7-7M5 3.5h5.5V9" stroke="currentColor" stroke-width="1.4"></path></svg>'

export function Brand({ onHome }: { onHome: boolean }) {
  return (
    <a className="brand" id="brand" href={onHome ? '#top' : '/'} aria-label="AD Robotics home">
      <img src={LOGO} alt="" />
    </a>
  )
}

export function Header({ data, onHome, current }: { data: HeaderData; onHome: boolean; current?: string }) {
  return (
    <header className="nav" id="nav">
      <span className="nav-spacer" aria-hidden="true"></span>
      <nav className="nav-links" aria-label="Primary">
        {(data.links || []).map((l) => (
          <a key={l.id} href={href(l.href, onHome)} aria-current={current && l.href === current ? 'true' : undefined}>
            {l.label}
          </a>
        ))}
      </nav>
      <div className="nav-right">
        {data.cta?.label && (
          <a className="sq sq-pri sq-sm" href={href(data.cta.href, onHome)}>
            <span className="sq-lb">{data.cta.label}</span>
          </a>
        )}
      </div>
    </header>
  )
}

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
        <div className="ft3-bento">
          <nav className="ft3-card ft3-links" aria-label="Site">
            {(data.columns || []).map((col) => (
              <div key={col.id}>
                <span className="ft3-lb">{col.label}</span>
                {(col.links || []).map((l) => (
                  <a key={l.id} href={href(l.href, onHome)}>{l.label}</a>
                ))}
              </div>
            ))}
          </nav>
          <div className="ft3-card ft3-soc">
            <span className="ft3-lb">{data.followLabel}</span>
            <div className="ft3-tiles">
              {(data.social || []).map((s) => {
                const icon = icons[s.network]
                const external = /^https?:/.test(s.href)
                return (
                  <a
                    key={s.id}
                    className="ft3-tile"
                    href={href(s.href, onHome)}
                    data-net={s.network}
                    {...(external ? { target: '_blank', rel: 'noopener' } : {})}
                    dangerouslySetInnerHTML={{ __html: `${icon?.svg || ''}<span>${icon?.name || s.network}</span>${ARROW}` }}
                  />
                )
              })}
            </div>
          </div>
        </div>
        <div className="ft3-sign">
          <a className="ft3-logo" id="ftMark" href="#top" aria-label="AD Robotics, back to the top">
            <img decoding="async" src={LOGO} alt="AD Robotics" loading="lazy" />
          </a>
          <div className="ft3-meta">
            <span>{data.copyright}</span>
            <span className="ft3-legal">
              {(data.legal || []).map((l) => (
                <a key={l.id} href={href(l.href, onHome)}>{l.label}</a>
              ))}
            </span>
          </div>
          <a className="ft3-up" href="#top" aria-label="Back to top">
            <svg viewBox="0 0 14 14" fill="none" aria-hidden="true">
              <path d="M7 12.5V1.5M2.5 6L7 1.5 11.5 6" stroke="currentColor" strokeWidth="1.4"></path>
            </svg>
          </a>
        </div>
      </div>
    </footer>
  )
}
