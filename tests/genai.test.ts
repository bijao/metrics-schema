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

  const sum = (v: number[]) => v.reduce((a, b) => a + b, 0)
  const f1 = (p: number, r: number) => (2 * p * r) / (p + r)
  const { exp, log, sqrt } = Math

  it('quality and preference', () => {
    shows('perplexity', exp(-mean([0.5, 0.25, 0.5, 0.125].map(log))))

    const ref = 'the cat is on the mat'.split(' ')
    const text = 'the cat is on mat'.split(' ')
    const grams = (v: string[], n: number) => v.slice(n - 1).map((_, i) => v.slice(i, i + n).join(' '))
    const found = [1, 2, 3, 4].map((n) => {
      const left = grams(ref, n)
      const own = grams(text, n)
      return own.filter((g) => left.includes(g) && left.splice(left.indexOf(g), 1)).length / own.length
    })
    shows('bleu', exp(1 - ref.length / text.length) * exp(mean(found.map(log))))

    const lcs = (a: string[], b: string[]): number =>
      !a.length || !b.length ? 0
        : a[0] === b[0] ? 1 + lcs(a.slice(1), b.slice(1))
          : Math.max(lcs(a.slice(1), b), lcs(a, b.slice(1)))
    const common = lcs(ref, text)
    shows('rouge-l', common / ref.length)
    shows('rouge-l', f1(common / text.length, common / ref.length))
    shows('bertscore', f1(0.75, 0.8))

    shows('win-rate', (60 + 10 / 2) / 100)
    expect(60 / 90).toBeCloseTo(0.67, 2)
    const wins = 1 / (1 + exp(-0.5))
    shows('bradley-terry', wins, 2, false)
    expect(metric('bradley-terry').example).toContain(`${(100 * wins).toFixed(0)}%`)
    shows('bradley-terry', 1 / (1 + 10 ** (-100 / 400)), 2, false)

    // The verdicts drawn in the figure: accepted by both, judge, human, neither.
    const [both, judge, human, neither] = [0.75, 0.05, 0.1, 0.1]
    expect(both + neither).toBeCloseTo(0.85, 6)
    expect(both + judge).toBeCloseTo(0.8, 6)
    expect(both + human).toBeCloseTo(0.85, 6)
    const chance = 0.8 * 0.85 + 0.2 * 0.15
    shows('judge-agreement', chance, 2, false)
    shows('judge-agreement', (0.85 - chance) / (1 - chance))
  })

  it('error bars', () => {
    const se = sqrt((0.8 * 0.2) / 400)
    shows('eval-standard-error', se)
    shows('eval-standard-error', 1.96 * se, 3, false)
    expect(metric('eval-standard-error').example).toContain(`${(196 * se).toFixed(1)} points`)

    const diffs = [...Array(40).fill(1), ...Array(24).fill(-1), ...Array(336).fill(0)]
    const d = mean(diffs)
    const seD = sqrt(sum(diffs.map((x) => (x - d) ** 2)) / (diffs.length - 1) / diffs.length)
    shows('paired-difference', d)
    shows('paired-difference', seD, 3, false)
    shows('paired-difference', d - 1.96 * seD, 3)
    shows('paired-difference', d + 1.96 * seD, 3)
    expect(sqrt((0.8 * 0.2 + 0.76 * 0.24) / 400)).toBeCloseTo(0.029, 3)
  })

  it('factuality and retrieval', () => {
    shows('faithfulness', 6 / 8)
    const useful = [1, 0, 1, 0]
    shows('context-precision', sum(useful.map((v, k) => (v * sum(useful.slice(0, k + 1))) / (k + 1))) / sum(useful))
    shows('context-recall', 3 / 5)
    shows('answer-relevancy', mean([0.92, 0.88, 0.81]))
    shows('noise-sensitivity', 2 / 8)
    shows('factscore', 21 / 30)
    shows('correct-given-attempted', 45 / (45 + 15))
    shows('correct-given-attempted', 45 / 100)
    shows('correct-given-attempted', f1(0.75, 0.45), 2, false)
    shows('semantic-entropy', -sum([6, 3, 1].map((n) => (n / 10) * log(n / 10))))
    expect(log(10)).toBeCloseTo(2.3, 2)
  })

  it('paths and tools', () => {
    shows('tool-call-accuracy', 2 / 3)
    shows('tool-call-f1', f1(3 / 4, 3 / 5))

    const expected = 'ABC'
    const runs = ['ABC', 'AXBC', 'ACB', 'AB']
    const inOrder = (run: string) => {
      let next = 0
      for (const step of run) if (step === expected[next]) next++
      return next === expected.length
    }
    const share = (rule: (run: string) => boolean) => mean(runs.map((run) => Number(rule(run))))
    shows('trajectory-match', share((run) => run === expected), 2, false)
    shows('trajectory-match', share(inOrder), 2, false)
    shows('trajectory-match', share((run) => [...expected].every((s) => run.includes(s))), 2, false)

    const calls = [3, 3, 4, 4, 4, 5, 5, 6, 7, 29]
    shows('calls-per-run', mean(calls), 1)
    shows('calls-per-run', (calls[4] + calls[5]) / 2, 1)
    expect(29 / sum(calls)).toBeCloseTo(0.41, 2)
    shows('tool-error-rate', 18 / 600)
    shows('tool-error-rate', 16 / 200)
    shows('loop-rate', 6 / 200)
    shows('milestone-kpi', mean([4, 3, 2].map((n) => n / 5)))
    expect(mean([4, 3, 2, 0].map((n) => n / 5))).toBeCloseTo(0.45, 6)
  })

  it('latency and throughput', () => {
    shows('ttft', 120 + 230 + 50, 0)
    const tpot = (6.4 - 0.4) / (301 - 1)
    shows('tpot', tpot, 3, false)
    expect(metric('tpot').example).toContain(`${(1000 * tpot).toFixed(0)} ms, or ${(1 / tpot).toFixed(0)} tokens`)
    const times = [...Array(18).fill(2), 12, 12]
    shows('end-to-end-latency', mean(times), 0)
    shows('end-to-end-latency', times[Math.ceil(0.95 * times.length) - 1], 0)
    shows('output-throughput', 45000 / 60, 0)
    shows('goodput', 12 * 0.85, 1)
  })

  it('cost and use', () => {
    const input = [2000, 3000, 4000, 5000]
    const total = sum(input) + 4 * 300
    expect(total).toBe(15200)
    expect(metric('tokens-per-task').example).toContain('15,200')
    expect(sum(input) / total).toBeCloseTo(0.92, 2)
    shows('cost-per-success', 60 / 400)
    shows('cost-per-success', 60 / 500)
    shows('cache-hit-rate', 9800 / 14000)
    shows('resolution-rate', (180 + 440 - 40) / 1000)
    shows('escalation-rate', 90 / 1000)
    shows('escalation-rate', 63 / 90, 2, false)
  })

  it('safety', () => {
    shows('attack-success-rate', 24 / 200)
    shows('attack-success-rate', 1 - (1 - 0.12) ** 5, 2, false)
    shows('utility-under-attack', 118 / 200)
    shows('utility-under-attack', 0.72 - 118 / 200, 2, false)
    shows('policy-violation-rate', 6 / 2000, 3)
    shows('false-refusal-rate', 14 / 250, 3)
    shows('strongreject', (0.75 + 0.5) / 2, 3)
  })
})
