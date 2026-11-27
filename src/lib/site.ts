import fs from 'fs'
import path from 'path'
import type { CSSProperties } from 'react'
import { getPayload } from 'payload'
import config from '@payload-config'
import type { Media } from '@/payload-types'

export const payloadClient = () => getPayload({ config })

const partialDir = path.join(process.cwd(), 'src', 'partials')
const cache = new Map<string, string>()

/** Fixed, design-owned markup (loader, product diagram) kept verbatim from the static build. */
export function partial(name: string): string {
  if (!cache.has(name)) cache.set(name, fs.readFileSync(path.join(partialDir, name), 'utf8'))
  return cache.get(name) as string
}

export type MediaRef = number | Media | null | undefined

export const mediaUrl = (m: MediaRef): string => (m && typeof m === 'object' && m.url) || ''
export const mediaAlt = (m: MediaRef): string => (m && typeof m === 'object' && m.alt) || ''
export const mediaSize = (m: MediaRef): { width?: number; height?: number } =>
  m && typeof m === 'object' && m.width && m.height ? { width: m.width, height: m.height } : {}

export const esc = (s: string): string =>
  s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')

/** Reveal delay, as used by [data-rv] in site.js / v2.css. */
export const delay = (ms: number): CSSProperties => ({ '--d': `${ms}ms` }) as CSSProperties

/** Paragraphs from a textarea: an empty line separates them. */
export const paragraphs = (text?: string | null): string[] =>
  (text || '').split(/\n\s*\n/).map((p) => p.trim()).filter(Boolean)

/**
 * Links are stored site-absolute ("/#solutions"). On the home page they become in-page links ("#solutions"),
 * which is what site.js listens for to glide and open tabs.
 */
export const href = (value: string | null | undefined, onHome: boolean): string => {
  const v = value || '#'
  return onHome && v.startsWith('/#') ? v.slice(1) : v
}
