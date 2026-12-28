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
  | `trials:${'rate' | 'any' | 'all'}` // tasks × attempts, with the rule that is applied
  | 'horizon'
  | 'faults'
  | `overlap:${'words' | 'meaning' | 'question'}`
  | `duel:${'win' | 'reject'}`
  | 'tokens'
  | 'agreement'
  | 'passages'
  | 'logistic'
  | `claims:${number}/${number}` // marked claims out of the total
  | `claims:${number}/${number}:bad`
  | 'meanings'
  | `path:${'arguments' | 'set' | 'order' | 'calls' | 'error' | 'loop' | 'milestones'}`
  | `timeline:${'first' | 'rest' | 'all'}`
  | `load:${'throughput' | 'goodput'}`
  | `stack:${'attempted' | 'tokens' | 'cost' | 'cache'}`
  | `gate:${'resolution' | 'escalation' | 'attack' | 'utility' | 'violation' | 'refusal'}`

/** The two halves of the site. */
export type SectionId = 'classic' | 'genai'

export type Grader = 'code' | 'llm' | 'human'
export type Phase = 'offline' | 'online'
/** Where the definition comes from: a paper or specification, one vendor's
 *  documentation, or common usage without a reference definition. */
export type DefinitionStatus = 'published' | 'vendor' | 'informal'

export interface Source {
  title: string
  url: string
  /** Month the page was last read, as YYYY-MM. */
  checked: string
}

/** How a generative-AI metric is obtained, and where its definition is from. */
export interface MetricFacts {
  graders: Grader[]
  phases: Phase[]
  definition: DefinitionStatus
  /** Name in the OpenTelemetry GenAI conventions, when there is one. */
  otel?: string
  sources: Source[]
  /** Slugs of related metrics, in either section. */
  related: string[]
}

/** What a practice rests on: a mathematical result, one study, several
 *  independent studies, or the advice of a vendor or standards body. */
export type Evidence = 'theory' | 'study' | 'replicated' | 'guidance'

/** One way to improve a metric, or to measure it soundly, with its backing. */
export interface Practice {
  action: L
  /** What the sources report, and under which conditions. */
  finding: L
  /** Where it stops holding, or what it can make worse. */
  limit: L
  evidence: Evidence
  sources: Source[]
}

/** The practices of a metric. `measure` is for metrics that should not be
 *  pushed up or down for their own sake, such as a p-value. */
export interface MetricPractices {
  kind: 'improve' | 'measure'
  items: Practice[]
  /** Said when the evidence is thin or missing. */
  note?: L
}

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
  slug: string
  section: SectionId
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
  facts?: MetricFacts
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

/** A section of the site; each metric's `gIndex` is its position in `metrics`. */
export interface Section {
  id: SectionId
  categories: Category[]
  metrics: Metric[]
}
