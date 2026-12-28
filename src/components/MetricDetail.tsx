import { useEffect, type CSSProperties } from 'react'
import {
  dirText,
  LangToggle,
  metricCopy,
  metricFrName,
  rangeText,
  t,
  useLang,
} from '../i18n'
import type { L, Metric } from '../types'
import { Diagram } from './Diagram'
import { Facts, References } from './Facts'
import { Math, RichText } from './Math'
import { Practices } from './Practices'

interface MetricDetailProps {
  /** The metrics of the section, in reading order. */
  metrics: Metric[]
  index: number
  /** Where to look up the related metrics. */
  related: Metric[]
  onBack: () => void
  onNavigate: (slug: string) => void
}

/** A bulleted list of bilingual statements. */
function Points({ items }: { items: L[] }) {
  return (
    <ul className="points">
      {items.map((item) => (
        <li key={item[0]}>
          <RichText text={item} />
        </li>
      ))}
    </ul>
  )
}

/** The detail view for a single metric: formula and notation, a large figure,
 *  how to read the value, a worked computation, what the value does and does not
 *  mean, use cases, pitfalls, tips and sourced practices, and prev/next navigation. Supports keyboard nav (←/→ to flip, Esc to return). */
export function MetricDetail({ metrics, index, related, onBack, onNavigate }: MetricDetailProps) {
  const { lang } = useLang()
  const total = metrics.length
  const m = metrics[index]
  const prev = metrics[(index - 1 + total) % total]
  const next = metrics[(index + 1) % total]
  const copy = metricCopy(m, lang)
  const { guide } = m
  const range = rangeText(m.range, lang)
  const frName = metricFrName(m, lang)
  const catLabel = lang === 'fr' ? m.catNameFr : m.catName

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [m])

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null
      if (target && /^(INPUT|TEXTAREA|SELECT)$/.test(target.tagName)) return
      if (e.key === 'Escape') onBack()
      else if (e.key === 'ArrowLeft') onNavigate(prev.slug)
      else if (e.key === 'ArrowRight') onNavigate(next.slug)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [prev, next, onBack, onNavigate])

  const style = {
    '--accent': m.accent,
    '--tint': m.tint,
  } as CSSProperties

  return (
    <div className="detail" style={style}>
      <div className="detail-inner">
        <div className="detail-top">
          <button type="button" className="back" onClick={onBack}>
            ← {t('back', lang)}
          </button>
          <div className="detail-top-right">
            <div className="detail-catlabel">
              <span className="swatch" />
              {catLabel}
            </div>
            <LangToggle />
          </div>
        </div>

        <h1 className="detail-title">{m.name}</h1>
        {frName && <div className="detail-namefr">{frName}</div>}
        {m.alias !== '—' && (
          <div className="detail-alias">
            {t('aka', lang)}&nbsp;&nbsp;{m.alias}
          </div>
        )}

        <div className="detail-formula">
          <Math tex={guide.formula} display />
          <h2 className="notation-label">{t('symbolsLabel', lang)}</h2>
          <dl className="notation">
            {guide.symbols.map(([tex, en, fr]) => (
              <div key={tex}>
                <dt>
                  <Math tex={tex} />
                </dt>
                <dd>
                  <RichText text={[en, fr]} />
                </dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="detail-badges">
          {range && (
            <span className="badge">
              {t('range', lang)}&nbsp;&nbsp;<b>{range}</b>
            </span>
          )}
          <span className="badge dir" style={{ color: m.dirMeta.color }}>
            <span className="icon">{m.dirMeta.icon}</span>
            {dirText(m.dir, lang, true)}
          </span>
        </div>

        {m.facts && <Facts facts={m.facts} />}

        <div className="detail-hero">
          <div className="detail-hero-inner">
            <Diagram type={m.vizType} accent={m.accent} />
          </div>
        </div>

        <div className="detail-body">
          <div>
            <h2 className="section-label">{t('measuresLabel', lang)}</h2>
            <p className="measures-lead">{copy.measures}</p>
            <p className="detail-text">{copy.detail}</p>
          </div>

          <div>
            <h2 className="section-label">{t('readingLabel', lang)}</h2>
            <Points items={guide.reading} />
          </div>

          <div className="worked">
            <h2 className="section-label">{t('workedLabel', lang)}</h2>
            <p>{copy.example}</p>
            <h3 className="steps-label">{t('stepsLabel', lang)}</h3>
            {guide.worked.setup && (
              <p>
                <RichText text={guide.worked.setup} />
              </p>
            )}
            {guide.worked.steps.map((step, i) => (
              <Math key={i} tex={step} display />
            ))}
            <p className="takeaway">
              <RichText text={guide.worked.takeaway} />
            </p>
          </div>

          <div className="meanings">
            <div className="meaning yes">
              <h2 className="section-label">{t('meansLabel', lang)}</h2>
              <Points items={guide.means} />
            </div>
            <div className="meaning no">
              <h2 className="section-label">{t('notMeansLabel', lang)}</h2>
              <Points items={guide.notMeans} />
            </div>
          </div>

          <div>
            <h2 className="section-label">{t('usedLabel', lang)}</h2>
            <div className="usecases">
              {copy.useCases.map((uc, i) => (
                <div className="usecase" key={i}>
                  <span className="dot" />
                  <p>{uc}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="watchout">
            <h2 className="section-label">{t('watchLabel', lang)}</h2>
            <p>{copy.watchOut}</p>
            <Points items={guide.pitfalls} />
          </div>

          <div className="tips">
            <h2 className="section-label">{t('tipsLabel', lang)}</h2>
            <Points items={guide.tips} />
          </div>

          <Practices slug={m.slug} />

          {m.facts && <References facts={m.facts} metrics={related} />}
        </div>

        <nav className="detail-nav">
          <button
            type="button"
            className="nav-btn"
            onClick={() => onNavigate(prev.slug)}
          >
            ← {prev.name}
          </button>
          <button
            type="button"
            className="nav-btn next"
            onClick={() => onNavigate(next.slug)}
          >
            {next.name} →
          </button>
        </nav>

        <p className="detail-hint">
          <kbd>←</kbd> <kbd>→</kbd> {t('hintFlip', lang)} · <kbd>Esc</kbd>{' '}
          {t('hintList', lang)}
        </p>
      </div>
    </div>
  )
}
