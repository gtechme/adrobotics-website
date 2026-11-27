import React, { Fragment } from 'react'

export type HeadlineData = {
  before?: string | null
  highlight?: string | null
  after?: string | null
  breakBeforeHighlight?: boolean | null
  stop?: boolean | null
  mark?: {
    shape?: string | null
    colour?: string | null
    width?: number | null
    flatten?: number | null
    x?: number | null
    y?: number | null
    bold?: number | null
  } | null
} | null | undefined

/** data-hl attributes read by public/assets/js/brand.js to draw the hand-drawn mark. */
export function markAttrs(mark: NonNullable<HeadlineData>['mark']): Record<string, string | number> {
  if (!mark || !mark.shape || mark.shape === 'none') return {}
  const a: Record<string, string | number> = { 'data-hl': mark.shape, 'data-hl-c': mark.colour || 'amber' }
  if (mark.width != null) a['data-hl-w'] = mark.width
  if (mark.flatten != null) a['data-hl-h'] = mark.flatten
  if (mark.x != null) a['data-hl-x'] = mark.x
  if (mark.y != null) a['data-hl-y'] = mark.y
  if (mark.bold != null) a['data-hl-bold'] = mark.bold
  return a
}

export function lines(text: string): React.ReactNode {
  return text.split('\n').map((line, i) => (
    <Fragment key={i}>
      {i > 0 && <br />}
      {line}
    </Fragment>
  ))
}

/** The highlighted phrase in PP Eiko with its mark, and the optional Sky Blue full stop. */
export function Highlight({ h, className = 'eiko' }: { h: HeadlineData; className?: string }) {
  if (!h?.highlight) return null
  return (
    <>
      <span className={className} {...markAttrs(h.mark)}>{h.highlight}</span>
      {h.stop && <span className="hl-stop">.</span>}
    </>
  )
}

/** Inline content of a brand headline: text, highlighted phrase, text. */
export function HeadlineText({ h }: { h: HeadlineData }) {
  if (!h) return null
  const before = (h.before || '').trim()
  const after = (h.after || '').trim()
  return (
    <>
      {before && lines(before)}
      {before && h.highlight && (h.breakBeforeHighlight ? <br /> : ' ')}
      <Highlight h={h} />
      {after && (/^[.,;:!?]/.test(after) ? after : ` ${after}`)}
    </>
  )
}

/** Plain-text version, for labels and page titles. */
export const headlineString = (h: HeadlineData): string =>
  [h?.before, h?.highlight, h?.after].map((s) => (s || '').replace(/\s+/g, ' ').trim()).filter(Boolean).join(' ')
