import type { Direction, DirectionMeta } from '../types'

/** Direction badge metadata, keyed by direction. */
export const DIRECTION: Record<Direction, DirectionMeta> = {
  up: { icon: '↑', text: 'higher', color: '#1f7a3d' },
  down: { icon: '↓', text: 'lower', color: '#b4522f' },
  ctx: { icon: '•', text: 'context', color: '#8a7f6d' },
}
