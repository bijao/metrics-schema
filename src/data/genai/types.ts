import type { Direction, L, MetricFacts, MetricGuide, VizType } from '../../types'

/** A metric of the generative-AI section: everything its page needs, in both
 *  languages, in one place. */
export interface GenaiMetric {
  name: string
  slug: string
  alias: string
  /** French term, shown under the English name. */
  fr: string
  dir: Direction
  range: string
  viz: VizType
  measures: L
  detail: L
  example: L
  useCases: L[]
  watchOut: L
  guide: MetricGuide
  facts: MetricFacts
}

export interface GenaiFamily {
  name: L
  tag: L
  accent: string
  tint: string
  metrics: GenaiMetric[]
}
