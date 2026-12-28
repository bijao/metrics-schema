import type { Section, SectionId } from './types'

/** What the address asks for: the home of a section, or a metric by its slug. */
export type Route = { home: SectionId } | { slug: string }

export const HOME_HASH: Record<SectionId, string> = { classic: '#/', genai: '#genai' }

/** URL-friendly slug for a metric name. It drops symbols, so names that differ
 *  only by a symbol (pass@k, pass^k) need a hand-written slug instead. */
export function slugify(name: string): string {
  return name
    .toLowerCase()
    .normalize('NFKD')
    .replace(/[^\w\s-]/g, '')
    .trim()
    .replace(/\s+/g, '-')
}

export function parseHash(hash: string): Route {
  const slug = hash.replace(/^#\/?/, '')
  if (!slug) return { home: 'classic' }
  return slug === 'genai' ? { home: 'genai' } : { slug }
}

/** The section to show, and the metric open in it if any. */
export interface View {
  section: Section
  index: number | null
}

/** Resolve a route to a view. Null while the generative-AI section, which is
 *  loaded on demand, is needed but missing. Unknown addresses lead home. */
export function resolve(route: Route, classic: Section, genai: Section | null): View | null {
  if ('home' in route) {
    if (route.home === 'classic') return { section: classic, index: null }
    return genai && { section: genai, index: null }
  }
  for (const section of [classic, genai]) {
    const index = section ? section.metrics.findIndex((m) => m.slug === route.slug) : -1
    if (section && index >= 0) return { section, index }
  }
  return genai && { section: classic, index: null }
}
