import { describe, expect, it } from 'vitest'
import { METRICS } from '../src/data/metrics'
import { GENAI } from '../src/data/genai'
import { GUIDES } from '../src/data/guides'
import { rangeText } from '../src/i18n'
import { formulaParts, localTex, renderTex, splitMath } from '../src/latex'
import type { L, Lang, MetricGuide } from '../src/types'

const ALL = [...METRICS, ...GENAI.metrics]
const LANGS: Lang[] = ['en', 'fr']
const prose = (g: MetricGuide): L[] => [
  ...g.symbols.map(([, en, fr]): L => [en, fr]),
  ...g.reading, ...g.means, ...g.notMeans, ...g.pitfalls, ...g.tips,
  ...(g.worked.setup ? [g.worked.setup] : []), g.worked.takeaway,
]

describe('guides', () => {
  it('cover exactly the listed metrics', () => {
    expect(Object.keys(GUIDES).sort()).toEqual(METRICS.map((m) => m.name).sort())
  })

  it.each(ALL)('$name: every formula is valid LaTeX in both languages', ({ guide }) => {
    for (const lang of LANGS) {
      renderTex(guide.short, lang)
      for (const tex of [guide.formula, ...guide.worked.steps]) {
        for (const part of formulaParts(tex, lang)) renderTex(part, lang, true)
      }
      for (const [tex] of guide.symbols) renderTex(tex, lang)
      for (const text of prose(guide)) {
        const parts = splitMath(text, lang)
        expect(parts.length % 2, `unbalanced $ in: ${text[0]}`).toBe(1)
        parts.forEach((part, i) => {
          if (i % 2) renderTex(part, lang)
          else expect(part, 'LaTeX outside dollar signs').not.toMatch(/\\|\^|_\{/)
        })
      }
    }
  })

  it.each(ALL)('$name: every section is filled in, in both languages', ({ guide }) => {
    for (const list of [guide.symbols, guide.reading, guide.worked.steps, guide.means, guide.notMeans, guide.pitfalls, guide.tips]) {
      expect(list.length).toBeGreaterThan(0)
    }
    for (const [en, fr] of prose(guide)) {
      expect(en.trim()).not.toBe('')
      expect(fr.trim()).not.toBe('')
    }
  })

  it('uses a decimal comma in French only', () => {
    expect(localTex('0.95', 'fr')).toBe('0{,}95')
    expect(localTex('0.95', 'en')).toBe('0.95')
  })
})

describe('ranges', () => {
  it.each([
    ['0–1', '[0, 1]', '[0 ; 1]'],
    ['−1–1', '[−1, 1]', '[−1 ; 1]'],
    ['−0.5–1', '[−0.5, 1]', '[−0,5 ; 1]'],
    ['0–∞', '[0, ∞)', '[0 ; +∞['],
    ['0–∞%', '[0, ∞)%', '[0 ; +∞[ %'],
    ['−∞–1', '(−∞, 1]', ']−∞ ; 1]'],
    ['—', null, null],
  ])('%s', (range, en, fr) => {
    expect(rangeText(range, 'en')).toBe(en)
    expect(rangeText(range, 'fr')?.replace(/\u00a0/g, ' ') ?? null).toBe(fr)
  })
})

describe('step-by-step computations, recomputed from the raw data', () => {
  const sum = (v: number[]) => v.reduce((a, b) => a + b, 0)
  const mean = (v: number[]) => sum(v) / v.length
  const pairs = (n: number) => (n * (n - 1)) / 2
  const { log, log2, sqrt, abs, max } = Math

  /** The rounded value must appear in the steps. */
  const shows = (name: string, value: number, digits: number) => {
    const steps = GUIDES[name].worked.steps.map((s) => localTex(s, 'en')).join(' ')
    expect(steps).toMatch(new RegExp(`(^|[^\\d.])${value.toFixed(digits).replace('.', '\\.')}(?!\\d)`))
  }

  it('classification', () => {
    const pos = [0.9, 0.7, 0.4]
    const neg = [0.8, 0.3, 0.2, 0.1]
    shows('ROC–AUC', mean(pos.flatMap((p) => neg.map((n) => Number(p > n)))), 2)
    const ranked = [...pos, ...neg].sort((a, b) => b - a)
    const ap = mean(pos.map((p) => {
      const top = ranked.slice(0, ranked.indexOf(p) + 1)
      return top.filter((s) => pos.includes(s)).length / top.length
    }))
    shows('PR–AUC', ap, 2)
    const losses = [0.9, 0.8, 0.6].map((p) => -log(p))
    shows('Log Loss', mean(losses), 2)
    shows('Log Loss', mean([...losses, -log(0.01)]), 2)
    const [tp, fn, fp, tn] = [80, 20, 40, 860]
    shows('MCC', (tp * tn - fp * fn) / sqrt((tp + fp) * (tp + fn) * (tn + fp) * (tn + fn)), 2)
    shows('Fβ Score', (5 * 0.9 * 0.6) / (4 * 0.9 + 0.6), 2)
    shows('Fβ Score', (1.25 * 0.9 * 0.6) / (0.25 * 0.9 + 0.6), 2)
    shows("Cohen's Kappa", (0.8 - 0.6) / 0.4, 2)
    expect(0.724 ** 2 + (1 - 0.724) ** 2).toBeCloseTo(0.6, 2)
    shows('Balanced Accuracy', 0.95 * 0.98 + 0.05 * 0.4, 2)
  })

  it('regression', () => {
    const rmsle = sqrt(mean([500, 1500].map((p) => log((p + 1) / 1001) ** 2)))
    shows('RMSLE', rmsle, 2)
    expect(Math.exp(rmsle)).toBeCloseTo(1.8, 1)
    shows('RMSE', sqrt(mean([4, 9, 100])), 1)
    shows('MAPE', 100 * mean([[100, 90], [200, 220], [50, 40]].map(([y, p]) => abs((y - p) / y))), 1)
    const y = [2, 4, 6, 8]
    const res = sum([2.5, 3.5, 6.5, 7.5].map((p, i) => (y[i] - p) ** 2))
    shows('R²', 1 - res / sum(y.map((v) => (v - 5) ** 2)), 2)
    shows('Adjusted R²', 1 - (0.2 * 49) / 44, 3)
    shows('Adjusted R²', 1 - (0.19 * 49) / 39, 3)
    const huber = (e: number) => (abs(e) <= 1 ? e ** 2 / 2 : abs(e) - 0.5)
    shows('Huber Loss', huber(0.5), 3)
    shows('Huber Loss', huber(10), 1)
  })

  it('clustering', () => {
    const inertia = (cs: number[][]) => sum(cs.map((c) => sum(c.map((x) => (x - mean(c)) ** 2))))
    const all = [1, 2, 3, 9, 10, 11]
    const two = [[1, 2, 3], [9, 10, 11]]
    shows('Inertia', inertia([all]), 0)
    shows('Inertia', inertia(two), 0)
    shows('Inertia', inertia([[1, 2], [3], [9, 10, 11]]), 1)
    shows('Calinski–Harabasz', (inertia([all]) - inertia(two)) / (inertia(two) / 4), 0)
    shows('Davies–Bouldin', 2.5 / 5, 2)
    shows('Davies–Bouldin', 2.5 / 2.5, 2)
    shows('Silhouette', mean([3 / 4, 0.2 / 2.2]), 2)

    const table = [[2, 1], [0, 3]]
    const rows = table.map(sum)
    const cols = [0, 1].map((j) => table[0][j] + table[1][j])
    const [a, b] = [sum(rows.map(pairs)), sum(cols.map(pairs))]
    const expected = (a * b) / pairs(6)
    shows('Adjusted Rand Index', (sum(table.flat().map(pairs)) - expected) / ((a + b) / 2 - expected), 2)
    const h = (v: number[]) => -sum(v.map((n) => (n / 6) * log(n / 6)))
    const joint = -sum(table.flat().filter(Boolean).map((n) => (n / 6) * log(n / 6)))
    const mi = h(rows) + h(cols) - joint
    shows('NMI', mi, 3)
    shows('NMI', (2 * mi) / (h(rows) + h(cols)), 2)
  })

  it('ranking', () => {
    const ap = (ranks: number[]) => mean(ranks.map((k, i) => (i + 1) / k))
    shows('MAP', ap([1, 3]), 2)
    shows('MAP', ap([3, 7]), 2)
    shows('MAP', mean([ap([1, 3]), ap([3, 7])]), 2)
    const dcg = (g: number[]) => sum(g.map((x, i) => (2 ** x - 1) / log2(i + 2)))
    shows('NDCG', dcg([3, 0, 2]), 1)
    shows('NDCG', dcg([3, 2, 0]), 2)
    shows('NDCG', dcg([3, 0, 2]) / dcg([3, 2, 0]), 2)
    shows('MRR', mean([1, 1 / 4, 1 / 2]), 2)
  })

  it('probability', () => {
    shows('Brier Score', mean([0.01, 0.04, 0.16]), 2)
    shows('Expected Calib. Error', 0.5 * 0.2 + 0.3 * 0 + 0.2 * 0.05, 2)
    const kl = (p: number[], q: number[]) => sum(p.map((x, i) => x * log(x / q[i])))
    const [p, q] = [[0.5, 0.5], [0.9, 0.1]]
    shows('KL Divergence', kl(p, q), 2)
    shows('KL Divergence', kl(q, p), 2)
    const ce = -sum(p.map((x, i) => x * log(q[i])))
    shows('Cross-Entropy', ce, 2)
    expect(ce).toBeCloseTo(log(2) + kl(p, q))
  })

  it('statistics', () => {
    shows('p-value', 11 / 1024, 3)
    shows('p-value', 22 / 1024, 3)
    const se = sqrt((0.12 * 0.88) / 1000)
    shows('Confidence Interval', se, 4)
    shows('Confidence Interval', 0.12 - 1.96 * se, 3)
    shows('Confidence Interval', 0.12 + 1.96 * se, 3)
    const pearson = (x: number[], y: number[]) => {
      const [dx, dy] = [x, y].map((v) => v.map((e) => e - mean(v)))
      return sum(dx.map((d, i) => d * dy[i])) / sqrt(sum(dx.map((d) => d * d)) * sum(dy.map((d) => d * d)))
    }
    shows('Pearson r', pearson([1, 2, 3, 4], [2, 4, 5, 9]), 2)
    shows('Spearman ρ', pearson([1, 2, 3, 4, 5], [1, 3, 2, 4, 5]), 2)
    const cdf = (v: number[], x: number) => v.filter((e) => e <= x).length / v.length
    const ks = max(...[1, 2, 3, 4, 5, 6, 7].map((x) => abs(cdf([1, 2, 3, 4, 5], x) - cdf([3, 4, 5, 6, 7], x))))
    shows('KS Statistic', ks, 2)
    shows('KS Statistic', 1.36 * sqrt(10 / 25), 2)
    const [e, a] = [[0.5, 0.3, 0.2], [0.4, 0.3, 0.3]]
    shows('PSI', sum(a.map((x, i) => (x - e[i]) * log(x / e[i]))), 3)
  })
})
