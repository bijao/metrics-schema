export type Direction = 'up' | 'down' | 'ctx'

/** Supported interface languages. English is the default. */
export type Lang = 'en' | 'fr'

/** French translation of a metric's prose fields. `name` is the optional
 *  French term shown alongside the canonical English name. */
export interface MetricFr {
  name?: string
  measures: string
  detail: string
  example: string
  useCases: string[]
  watchOut: string
}

/** The kind of illustrative diagram drawn for a metric. */
export type VizType =
  | `cm:${string}` // confusion matrix, with highlighted cells e.g. "cm:TP,FP"
  | 'roc'
  | 'pr'
  | 'prob'
  | 'clusters'
  | 'rank'
  | 'distros'
  | 'scatter'
  | 'pval'
  | 'ci'
  | 'residual'

/** A single metric, as authored in the source data. */
export interface RawMetric {
  name: string
  alias: string
  formula: string
  measures: string
  dir: Direction
  range: string
  detail: string
  example: string
  useCases: string[]
  watchOut: string
}

export interface RawCategory {
  name: string
  tag: string
  accent: string
  tint: string
  metrics: RawMetric[]
}

/** Direction metadata resolved for rendering. */
export interface DirectionMeta {
  icon: string
  text: string
  color: string
}

/** A metric after flattening — carries its category context, a global index,
 *  its resolved direction, the diagram type to draw, and its French copy. */
export interface Metric extends RawMetric {
  catName: string
  catNameFr: string
  accent: string
  tint: string
  num: string
  gIndex: number
  vizType: VizType
  dirMeta: DirectionMeta
  fr: MetricFr
}

/** A category after flattening — its metrics are enriched `Metric`s. */
export interface Category {
  name: string
  nameFr: string
  tag: string
  tagFr: string
  accent: string
  tint: string
  num: string
  metrics: Metric[]
}
