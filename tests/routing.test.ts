import { describe, expect, it } from 'vitest'
import { GENAI } from '../src/data/genai'
import { CLASSIC } from '../src/data/metrics'
import { HOME_HASH, parseHash, resolve } from '../src/routing'

const at = (hash: string, loaded = true) => {
  const view = resolve(parseHash(hash), CLASSIC, loaded ? GENAI : null)
  return view && [view.section.id, view.index === null ? null : view.section.metrics[view.index].slug]
}

describe('addresses', () => {
  it('published links to the classical metrics never change', () => {
    expect(CLASSIC.metrics.map((m) => m.slug)).toEqual([
      'accuracy', 'precision', 'recall', 'specificity', 'f1-score', 'f-score',
      'rocauc', 'prauc', 'log-loss', 'mcc', 'cohens-kappa', 'balanced-accuracy',
      'mae', 'mse', 'rmse', 'rmsle', 'mape', 'r2',
      'adjusted-r2', 'huber-loss', 'silhouette', 'daviesbouldin', 'calinskiharabasz', 'inertia',
      'adjusted-rand-index', 'nmi', 'precisionk', 'recallk', 'map', 'ndcg',
      'mrr', 'hit-rate', 'brier-score', 'expected-calib-error', 'kl-divergence', 'cross-entropy',
      'p-value', 'confidence-interval', 'pearson-r', 'spearman', 'ks-statistic', 'psi',
    ])
  })

  it('are unique across both sections, and leave the section address free', () => {
    const slugs = [...CLASSIC.metrics, ...GENAI.metrics].map((m) => m.slug)
    expect(new Set(slugs).size).toBe(slugs.length)
    expect(slugs).not.toContain('genai')
    for (const slug of slugs) expect(slug).toMatch(/^[\w-]+$/)
  })

  it('lead to the right section', () => {
    expect(at('')).toEqual(['classic', null])
    expect(at(HOME_HASH.classic)).toEqual(['classic', null])
    expect(at(HOME_HASH.genai)).toEqual(['genai', null])
    expect(at('#rmsle')).toEqual(['classic', 'rmsle'])
    expect(at('#/rmsle')).toEqual(['classic', 'rmsle'])
    expect(at('#pass-hat-k')).toEqual(['genai', 'pass-hat-k'])
    expect(at('#nowhere')).toEqual(['classic', null])
  })

  it('wait for the second section only when it is needed', () => {
    expect(at('', false)).toEqual(['classic', null])
    expect(at('#rmsle', false)).toEqual(['classic', 'rmsle'])
    for (const hash of ['#genai', '#pass-hat-k', '#nowhere']) expect(at(hash, false)).toBeNull()
  })
})
