'use client'

import React, { useEffect, useMemo, useRef, useState } from 'react'
import type { SearchEntry } from '@/lib/docs'

/** Search across every page of the documentation. The index is small, so it is searched in the browser. */
export function DocsSearch({ index }: { index: SearchEntry[] }) {
  const [q, setQ] = useState('')
  const [open, setOpen] = useState(false)
  const box = useRef<HTMLDivElement>(null)
  const input = useRef<HTMLInputElement>(null)

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const typing = /^(INPUT|TEXTAREA)$/.test((e.target as HTMLElement)?.tagName || '')
      if ((e.key === '/' && !typing) || (e.key === 'k' && (e.metaKey || e.ctrlKey))) {
        e.preventDefault()
        input.current?.focus()
      }
      if (e.key === 'Escape') {
        setOpen(false)
        input.current?.blur()
      }
    }
    const onClick = (e: MouseEvent) => {
      if (box.current && !box.current.contains(e.target as Node)) setOpen(false)
    }
    window.addEventListener('keydown', onKey)
    window.addEventListener('mousedown', onClick)
    return () => {
      window.removeEventListener('keydown', onKey)
      window.removeEventListener('mousedown', onClick)
    }
  }, [])

  const results = useMemo(() => {
    const words = q.toLowerCase().split(/\s+/).filter((w) => w.length > 1)
    if (!words.length) return []
    return index
      .map((e) => {
        const title = `${e.title} ${e.heading}`.toLowerCase()
        const text = e.text.toLowerCase()
        let score = 0
        for (const w of words) {
          if (title.includes(w)) score += 5
          else if (text.includes(w)) score += 1
          else return null
        }
        const at = text.indexOf(words[0])
        const from = Math.max(0, at - 50)
        const snippet = at >= 0 ? `${from ? '…' : ''}${e.text.slice(from, from + 130)}…` : e.text.slice(0, 120)
        return { e, score, snippet }
      })
      .filter((r): r is NonNullable<typeof r> => r !== null)
      .sort((a, b) => b.score - a.score)
      .slice(0, 8)
  }, [q, index])

  return (
    <div className="docs-search" ref={box}>
      <input
        ref={input}
        type="search"
        placeholder="Search the docs"
        aria-label="Search the documentation"
        value={q}
        onChange={(e) => {
          setQ(e.target.value)
          setOpen(true)
        }}
        onFocus={() => setOpen(true)}
      />
      <kbd>/</kbd>
      {open && q.trim().length > 1 && (
        <div className="docs-results" role="listbox">
          {results.length === 0 && <p className="docs-noresult">Nothing found for “{q}”.</p>}
          {results.map(({ e, snippet }) => (
            <a key={e.href} href={e.href} role="option" aria-selected="false" onClick={() => setOpen(false)}>
              <span className="docs-result-where">{e.guide}</span>
              <strong>{e.heading ? `${e.title} · ${e.heading}` : e.title}</strong>
              <span className="docs-result-text">{snippet}</span>
            </a>
          ))}
        </div>
      )}
    </div>
  )
}
