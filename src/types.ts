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

/** A text in both languages: [English, French]. Prose may embed inline LaTeX
 *  between dollar signs. */
export type L = [en: string, fr: string]

/** LaTeX source, shared by both languages unless it contains words. Decimals are
 *  always written with a point; the French comma is applied when rendering. */
export type Tex = string | L

/** The academic part of a metric's page: notation, reading guide, worked
 *  computation, and what the value does and does not say. */
export interface MetricGuide {
  /** Compact formula for the card. */
  short: Tex
  /** Complete formula for the detail page. */
  formula: Tex
  /** Every symbol of the formula: [LaTeX, English, French]. */
  symbols: [tex: string, en: string, fr: string][]
  reading: L[]
  worked: { setup?: L; steps: Tex[]; takeaway: L }
  means: L[]
  notMeans: L[]
  pitfalls: L[]
  tips: L[]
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
  guide: MetricGuide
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
