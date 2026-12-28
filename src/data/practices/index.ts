import type { MetricPractices } from '../../types'
import { CLASSIFICATION } from './classification'
import { CLUSTERING } from './clustering'
import { COST } from './cost'
import { FACTUALITY } from './factuality'
import { PERFORMANCE } from './performance'
import { PROBABILITY } from './probability'
import { QUALITY } from './quality'
import { RANKING } from './ranking'
import { REGRESSION } from './regression'
import { SAFETY } from './safety'
import { STATISTICS } from './statistics'
import { SUCCESS } from './success'
import { TRAJECTORY } from './trajectory'

/** Sourced practices of every metric, in both sections, keyed by slug. */
export const PRACTICES: Record<string, MetricPractices> = {
  ...CLASSIFICATION,
  ...REGRESSION,
  ...CLUSTERING,
  ...RANKING,
  ...PROBABILITY,
  ...STATISTICS,
  ...QUALITY,
  ...FACTUALITY,
  ...SUCCESS,
  ...TRAJECTORY,
  ...PERFORMANCE,
  ...COST,
  ...SAFETY,
}
