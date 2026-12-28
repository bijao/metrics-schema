import { describe, expect, it } from 'vitest'
import { GENAI } from '../src/data/genai'
import { CLASSIC } from '../src/data/metrics'
import { SECTION_SIZE } from '../src/data/sections'
import { localTex } from '../src/latex'

const metric = (slug: string) => {
  const m = GENAI.metrics.find((x) => x.slug === slug)
  if (!m) throw new Error(`Unknown metric ${slug}`)
  return m
}

/** The rounded value must appear in the worked steps and in both examples. */
const shows = (slug: string, value: number, digits = 2, inExample = true) => {
  const m = metric(slug)
  const en = value.toFixed(digits)
  expect(m.guide.worked.steps.map((s) => localTex(s, 'en')).join(' ')).toContain(en)
  if (inExample) {
    expect(m.example).toContain(en)
    expect(m.fr.example).toContain(en.replace('.', ','))
  }
}

describe('generative-AI section', () => {
  it('announces the right number of metrics before it is loaded', () => {
    expect(SECTION_SIZE).toEqual({ classic: CLASSIC.metrics.length, genai: GENAI.metrics.length })
  })

  it('numbers its metrics in reading order', () => {
    expect(GENAI.metrics.map((m) => m.gIndex)).toEqual(GENAI.metrics.map((_, i) => i))
    expect(GENAI.categories.flatMap((c) => c.metrics)).toEqual(GENAI.metrics)
  })

  it.each(GENAI.metrics)('$name is complete in both languages', (m) => {
    for (const copy of [m, m.fr]) {
      for (const text of [copy.measures, copy.detail, copy.example, copy.watchOut, ...copy.useCases]) {
        expect(text.trim()).not.toBe('')
      }
    }
    expect(m.fr.name).toBeTruthy()
  })

  it.each(GENAI.metrics)('$name says who scores it, and cites sources and related metrics', (m) => {
    const slugs = [...CLASSIC.metrics, ...GENAI.metrics].map((x) => x.slug)
    const facts = m.facts!
    expect(facts.graders.length).toBeGreaterThan(0)
    expect(facts.phases.length).toBeGreaterThan(0)
    expect(facts.sources.length).toBeGreaterThan(0)
    for (const s of facts.sources) {
      expect(s.url).toMatch(/^https:\/\//)
      expect(s.checked).toMatch(/^20\d\d-(0[1-9]|1[0-2])$/)
    }
    expect(facts.related.length).toBeGreaterThan(0)
    for (const slug of facts.related) expect(slugs).toContain(slug)
    expect(facts.related).not.toContain(m.slug)
  })
})

describe('worked examples, recomputed from the raw data', () => {
  const mean = (v: number[]) => v.reduce((a, b) => a + b, 0) / v.length
  /** Every way of picking k attempts out of those made. */
  const picks = (v: number[], k: number): number[][] =>
    k === 0 ? [[]] : v.flatMap((x, i) => picks(v.slice(i + 1), k - 1).map((rest) => [x, ...rest]))

  it('success rate, pass@k and pass^k, by listing every pair of attempts', () => {
    const tasks = [[1, 1, 1, 1], [1, 0, 1, 1], [0, 1, 1, 0], [0, 0, 0, 0]]
    const rate = mean(tasks.map(mean))
    const any = mean(tasks.map((t) => mean(picks(t, 2).map((p) => Number(p.some(Boolean))))))
    const all = mean(tasks.map((t) => mean(picks(t, 2).map((p) => Number(p.every(Boolean))))))
    shows('task-success-rate', rate)
    shows('pass-at-k', any)
    shows('pass-hat-k', all)
    // The shortcuts the pages warn against.
    expect(1 - (1 - rate) ** 2).toBeCloseTo(0.81, 2)
    expect(rate ** 2).toBeCloseTo(0.32, 2)
    expect(0.75 ** 3).toBeCloseTo(0.42, 2)
    expect(1.96 * Math.sqrt(0.25 / 50)).toBeCloseTo(0.14, 2)
  })

  it('time horizon', () => {
    const p = (t: number) => 1 / (1 + Math.exp(-0.8 * (Math.log(60) - Math.log(t))))
    shows('time-horizon', p(240), 2, false)
    expect(metric('time-horizon').example).toContain('25%')
    const h80 = 60 * Math.exp(-Math.log(4) / 0.8)
    shows('time-horizon', h80, 1, false)
    expect(p(h80)).toBeCloseTo(0.8, 6)
  })

  it('fault robustness', () => {
    shows('fault-robustness', Math.min(27 / 50 / (36 / 50), 1))
  })
})
