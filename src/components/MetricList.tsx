import { useMemo, useState, type CSSProperties } from 'react'
import { CATEGORIES, FAMILY_COUNT, METRIC_COUNT } from '../data/metrics'
import type { Category, Lang, Metric } from '../types'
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
  onOpen: (gIndex: number) => void
}

/** The list view: editorial masthead, language switch, family filter + search,
 *  and the category-grouped grid of metric cards. */
export function MetricList({ onOpen }: MetricListProps) {
  const { lang } = useLang()
  const [family, setFamily] = useState<string | null>(null)
  const [query, setQuery] = useState('')

  const q = query.trim().toLowerCase()

  const filtered: Category[] = useMemo(() => {
    return CATEGORIES.filter((c) => family === null || c.name === family)
      .map((c) => ({
        ...c,
        metrics: q ? c.metrics.filter((m) => matches(m, q, lang)) : c.metrics,
      }))
      .filter((c) => c.metrics.length > 0)
  }, [family, q, lang])

  const shownCount = filtered.reduce((n, c) => n + c.metrics.length, 0)
  const totalLabel = `${METRIC_COUNT} ${t('metricsWord', lang)} · ${FAMILY_COUNT} ${t('familiesWord', lang)}`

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
            <p className="subtitle">{t('subtitle', lang)}</p>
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
                {CATEGORIES.map((c) => (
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
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder={t('searchPlaceholder', lang)}
                  aria-label={t('searchAria', lang)}
                />
              </div>
            </div>
          </header>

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
