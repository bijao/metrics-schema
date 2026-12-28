import { describe, expect, it } from 'vitest'
import { CATEGORIES, METRICS } from '../src/data/metrics'
import { METRIC_FR } from '../src/data/metricsFr'

const metric = (name: string) => {
  const m = METRICS.find((x) => x.name === name)
  if (!m) throw new Error(`Unknown metric ${name}`)
  return m
}

/** The same number must appear in the English and the French example. */
const expectInExample = (name: string, value: number, digits = 2) => {
  const en = value.toFixed(digits)
  expect(metric(name).example).toContain(en)
  expect(metric(name).fr.example).toContain(en.replace('.', ','))
}

describe('dataset', () => {
  it('holds 42 uniquely named metrics in 6 families', () => {
    expect(CATEGORIES).toHaveLength(6)
    expect(METRICS).toHaveLength(42)
    expect(new Set(METRICS.map((m) => m.name)).size).toBe(42)
  })

  it('has no orphan French entry', () => {
    expect(Object.keys(METRIC_FR).sort()).toEqual(METRICS.map((m) => m.name).sort())
  })

  it.each(METRICS)('$name is complete in both languages', (m) => {
    for (const copy of [m, m.fr]) {
      for (const text of [copy.measures, copy.detail, copy.example, copy.watchOut]) {
        expect(text.trim()).not.toBe('')
      }
    }
    expect(m.formula.trim()).not.toBe('')
    expect(m.fr.useCases).toHaveLength(m.useCases.length)
  })
})

describe('worked examples', () => {
  const fBeta = (p: number, r: number, b: number) => ((1 + b * b) * p * r) / (b * b * p + r)
  const errors = [2, 3, 10]
  const mse = errors.reduce((s, e) => s + e * e, 0) / errors.length
  const logError = (pred: number, truth: number) => Math.abs(Math.log((pred + 1) / (truth + 1)))

  it('F1 and F2', () => {
    expectInExample('F1 Score', fBeta(0.9, 0.6, 1))
    expectInExample('Fβ Score', fBeta(0.9, 0.6, 2))
  })

  it('MSE and RMSE', () => {
    expectInExample('MSE', mse, 1)
    expectInExample('RMSE', Math.sqrt(mse), 1)
  })

  it('RMSLE is asymmetric for equal absolute errors only', () => {
    expectInExample('RMSLE', logError(500, 1000))
    expectInExample('RMSLE', logError(1500, 1000))
    expect(logError(100, 1000)).toBeCloseTo(logError(1000, 100))
  })

  it('log loss and KL divergence', () => {
    expectInExample('Log Loss', -Math.log(0.01), 1)
    expectInExample('KL Divergence', 0.5 * Math.log(0.5 / 0.9) + 0.5 * Math.log(0.5 / 0.1))
  })

  it("Cohen's kappa, balanced accuracy and silhouette", () => {
    expectInExample("Cohen's Kappa", (0.8 - 0.6) / (1 - 0.6))
    expectInExample('Balanced Accuracy', (0.98 + 0.4) / 2)
    expectInExample('Silhouette', (4 - 1) / 4)
  })

  it('Brier score', () => {
    expectInExample('Brier Score', (0.9 - 1) ** 2)
    expectInExample('Brier Score', 0.9 ** 2)
  })
})
