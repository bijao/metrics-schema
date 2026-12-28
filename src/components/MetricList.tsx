import { useMemo, useState, type CSSProperties } from 'react'
import { SECTION_SIZE } from '../data/sections'
import { HOME_HASH } from '../routing'
import type { Category, Lang, Metric, Section, SectionId } from '../types'
import {
  familyName,
  LangToggle,
  metricCopy,
  t,
  useLang,
} from '../i18n'
import { MetricCard } from './MetricCard'

/** Match a query against a metric's searchable text in the active language
 *  (name, alias, French term, summary, detail, worked example, use cases). */
function matches(m: Metric, q: string, lang: Lang): boolean {
  const copy = metricCopy(m, lang)
  const haystack = [
    m.name,
    m.alias,
    m.fr.name ?? '',
    copy.measures,
    copy.detail,
    copy.example,
    copy.useCases.join(' '),
  ]
    .join(' ')
    .toLowerCase()
  return haystack.includes(q)
}

interface MetricListProps {
  section: Section
  /** The section not on screen, once loaded: searches also look into it. */
  other: Section | null
  query: string
  onQuery: (query: string) => void
  onOpen: (slug: string) => void
}

const SECTIONS: { id: SectionId; label: 'sectionClassic' | 'sectionGenai' }[] = [
  { id: 'classic', label: 'sectionClassic' },
  { id: 'genai', label: 'sectionGenai' },
]

/** The home of a section: masthead, section and language switches, family filter + search,
 *  and the category-grouped grid of metric cards. */
export function MetricList({ section, other, query, onQuery, onOpen }: MetricListProps) {
  const { lang } = useLang()
  const [family, setFamily] = useState<string | null>(null)

  const q = query.trim().toLowerCase()

  const filtered: Category[] = useMemo(() => {
    return section.categories.filter((c) => family === null || c.name === family)
      .map((c) => ({
        ...c,
        metrics: q ? c.metrics.filter((m) => matches(m, q, lang)) : c.metrics,
      }))
      .filter((c) => c.metrics.length > 0)
  }, [section, family, q, lang])

  const shownCount = filtered.reduce((n, c) => n + c.metrics.length, 0)
  const totalLabel = `${section.metrics.length} ${t('metricsWord', lang)} · ${section.categories.length} ${t('familiesWord', lang)}`
  const elsewhere = q && other ? other.metrics.filter((m) => matches(m, q, lang)).length : 0

  return (
    <div className="page">
      <div className="list-wrap">
        <div className="list-inner">
          <header className="masthead">
            <div className="masthead-meta">
              <span>{t('kicker', lang)}</span>
              <span className="masthead-meta-right">
                {totalLabel}
                <LangToggle />
              </span>
            </div>
            <h1 className="title">{t('title', lang)}</h1>
            <nav className="sections" aria-label={t('sectionsAria', lang)}>
              {SECTIONS.map(({ id, label }) => (
                <a key={id} href={HOME_HASH[id]} aria-current={id === section.id ? 'page' : undefined}>
                  <span>{t(label, lang)}</span>
                  <small>
                    {SECTION_SIZE[id]} {t('metricsWord', lang)}
                  </small>
                </a>
              ))}
            </nav>
            <p className="subtitle">{t(section.id === 'genai' ? 'subtitleGenai' : 'subtitle', lang)}</p>
            <div className="legend">
              <span>
                <span className="up">↑</span> {t('legendHigher', lang)}
              </span>
              <span>
                <span className="down">↓</span> {t('legendLower', lang)}
              </span>
              <span>
                <span className="ctx">•</span> {t('legendContext', lang)}
              </span>
            </div>

            <div className="controls">
              <div className="chips" role="group" aria-label={t('filterAria', lang)}>
                <button
                  type="button"
                  className="chip"
                  aria-pressed={family === null}
                  onClick={() => setFamily(null)}
                >
                  {t('all', lang)}
                </button>
                {section.categories.map((c) => (
                  <button
                    key={c.name}
                    type="button"
                    className="chip"
                    style={{ '--chip-accent': c.accent } as CSSProperties}
                    aria-pressed={family === c.name}
                    onClick={() => setFamily(family === c.name ? null : c.name)}
                  >
                    <span className="dot" />
                    {familyName(c.name, c.nameFr, lang)}
                  </button>
                ))}
              </div>
              <div className="search">
                <input
                  type="search"
                  value={query}
                  onChange={(e) => onQuery(e.target.value)}
                  placeholder={t('searchPlaceholder', lang)}
                  aria-label={t('searchAria', lang)}
                />
              </div>
            </div>
          </header>

          {elsewhere > 0 && (
            <p className="elsewhere">
              <a href={HOME_HASH[section.id === 'classic' ? 'genai' : 'classic']}>
                {elsewhere} {t(elsewhere === 1 ? 'resultIn' : 'resultsIn', lang)}{' '}
                {t(section.id === 'classic' ? 'sectionGenai' : 'sectionClassic', lang)} →
              </a>
            </p>
          )}

          {filtered.length === 0 ? (
            <p className="no-results">
              {t('noResultsPre', lang)} “{query}”. {t('noResultsPost', lang)}
            </p>
          ) : (
            filtered.map((cat) => (
              <section
                key={cat.name}
                className="category"
                style={{ '--accent': cat.accent } as CSSProperties}
              >
                <div className="cat-head">
                  <div className="cat-num">{cat.num}</div>
                  <div style={{ flex: 1 }}>
                    <h2 className="cat-name">{familyName(cat.name, cat.nameFr, lang)}</h2>
                  </div>
                  <div className="cat-tag">{lang === 'fr' ? cat.tagFr : cat.tag}</div>
                </div>
                <div className="card-grid">
                  {cat.metrics.map((m) => (
                    <MetricCard key={m.name} metric={m} onOpen={onOpen} />
                  ))}
                </div>
              </section>
            ))
          )}

          <footer className="list-foot">
            <span>{t('brand', lang)}</span>
            <span>
              {q || family
                ? `${shownCount} ${t('shownWord', lang)} · ${totalLabel}`
                : totalLabel}
            </span>
          </footer>
        </div>
      </div>
    </div>
  )
}
