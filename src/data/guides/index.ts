import type { MetricGuide } from '../../types'
import { CLASSIFICATION } from './classification'
import { CLUSTERING } from './clustering'
import { PROBABILITY } from './probability'
import { RANKING } from './ranking'
import { REGRESSION } from './regression'
import { STATISTICS } from './statistics'

/** Formulas and interpretation of every metric, keyed by canonical English name. */
export const GUIDES: Record<string, MetricGuide> = {
  ...CLASSIFICATION,
  ...REGRESSION,
  ...CLUSTERING,
  ...RANKING,
  ...PROBABILITY,
  ...STATISTICS,
}
