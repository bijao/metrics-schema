import type { SectionId } from '../types'

/** Number of metrics per section, known before the second one is loaded.
 *  A test keeps these in step with the data. */
export const SECTION_SIZE: Record<SectionId, number> = { classic: 42, genai: 44 }
