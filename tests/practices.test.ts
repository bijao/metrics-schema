import { describe, expect, it } from 'vitest'
import { GENAI } from '../src/data/genai'
import { CLASSIC } from '../src/data/metrics'
import { PRACTICES } from '../src/data/practices'
import { renderTex, splitMath } from '../src/latex'
import type { L, Lang } from '../src/types'

const ENTRIES = Object.entries(PRACTICES)

const checkText = (text: L) => {
  for (const lang of ['en', 'fr'] satisfies Lang[]) {
    const parts = splitMath(text, lang)
    expect(parts.join('').trim()).not.toBe('')
    expect(parts.length % 2, `unbalanced $ in: ${text[0]}`).toBe(1)
    parts.forEach((part, i) => {
      if (i % 2) renderTex(part, lang)
      else expect(part, 'LaTeX outside dollar signs').not.toMatch(/\\|\^|_\{/)
    })
  }
}

describe('practices', () => {
  it('cover exactly the listed metrics', () => {
    const slugs = [...CLASSIC.metrics, ...GENAI.metrics].map((m) => m.slug)
    expect(ENTRIES.map(([slug]) => slug).sort()).toEqual(slugs.sort())
  })

  it.each(ENTRIES)('%s: is written in both languages and always cites a source', (_, { items, note }) => {
    if (!items.length) expect(note, 'says why there is no practice').toBeDefined()
    if (note) checkText(note)
    for (const p of items) {
      checkText(p.action)
      checkText(p.finding)
      checkText(p.limit)
      expect(new Set(p.sources.map((s) => s.url)).size).toBeGreaterThanOrEqual(p.evidence === 'replicated' ? 2 : 1)
      for (const s of p.sources) {
        expect(s.title.trim()).not.toBe('')
        expect(s.url).toMatch(/^https:\/\//)
        expect(s.checked).toMatch(/^20\d\d-(0[1-9]|1[0-2])$/)
      }
    }
  })

  it('names each source the same way everywhere', () => {
    const titles = new Map<string, string>()
    for (const s of ENTRIES.flatMap(([, m]) => m.items.flatMap((p) => p.sources))) {
      expect(titles.get(s.url) ?? s.title).toBe(s.title)
      titles.set(s.url, s.title)
    }
  })

  it('never proposes to push a p-value', () => {
    expect(PRACTICES['p-value'].kind).toBe('measure')
  })
})
