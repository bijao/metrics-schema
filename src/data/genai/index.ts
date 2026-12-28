import type { Category, L, Metric, Section } from '../../types'
import { DIRECTION } from '../direction'
import { COST } from './cost'
import { FACTUALITY } from './factuality'
import { PERFORMANCE } from './performance'
import { QUALITY } from './quality'
import { SAFETY } from './safety'
import { SUCCESS } from './success'
import { TRAJECTORY } from './trajectory'
import type { GenaiFamily, GenaiMetric } from './types'

const FAMILIES: GenaiFamily[] = [QUALITY, FACTUALITY, SUCCESS, TRAJECTORY, PERFORMANCE, COST, SAFETY]

const prose = (m: GenaiMetric, i: 0 | 1) => {
  const at = (text: L) => text[i]
  return {
    measures: at(m.measures),
    detail: at(m.detail),
    example: at(m.example),
    useCases: m.useCases.map(at),
    watchOut: at(m.watchOut),
  }
}

/** The families in the shape shared with the classical section. */
function build(): Section {
  const metrics: Metric[] = []
  const categories = FAMILIES.map((family, fi): Category => {
    const shared = { accent: family.accent, tint: family.tint, num: String(fi + 1).padStart(2, '0') }
    const own = family.metrics.map(
      (m, i): Metric => ({
        ...shared,
        ...prose(m, 0),
        name: m.name,
        slug: m.slug,
        section: 'genai',
        alias: m.alias,
        dir: m.dir,
        range: m.range,
        catName: family.name[0],
        catNameFr: family.name[1],
        gIndex: metrics.length + i,
        vizType: m.viz,
        dirMeta: DIRECTION[m.dir],
        fr: { name: m.fr, ...prose(m, 1) },
        guide: m.guide,
        facts: m.facts,
      }),
    )
    metrics.push(...own)
    return {
      ...shared,
      name: family.name[0],
      nameFr: family.name[1],
      tag: family.tag[0],
      tagFr: family.tag[1],
      metrics: own,
    }
  })
  return { id: 'genai', categories, metrics }
}

export const GENAI = build()
