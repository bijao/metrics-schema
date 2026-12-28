import { useEffect, type CSSProperties } from 'react'
import { METRICS } from '../data/metrics'
import {
  dirText,
  LangToggle,
  metricCopy,
  metricFrName,
  rangeText,
  t,
  useLang,
} from '../i18n'
import type { L } from '../types'
import { Diagram } from './Diagram'
import { Math, RichText } from './Math'

interface MetricDetailProps {
  index: number
  onBack: () => void
  onNavigate: (gIndex: number) => void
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
 *  mean, use cases, pitfalls and tips, and prev/next navigation. Supports keyboard nav (←/→ to flip, Esc to return). */
export function MetricDetail({ index, onBack, onNavigate }: MetricDetailProps) {
  const { lang } = useLang()
  const total = METRICS.length
  const m = METRICS[index]
  const prev = METRICS[(index - 1 + total) % total]
  const next = METRICS[(index + 1) % total]
  const copy = metricCopy(m, lang)
  const { guide } = m
  const range = rangeText(m.range, lang)
  const frName = metricFrName(m, lang)
  const catLabel = lang === 'fr' ? m.catNameFr : m.catName

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [index])

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null
      if (target && /^(INPUT|TEXTAREA|SELECT)$/.test(target.tagName)) return
      if (e.key === 'Escape') onBack()
      else if (e.key === 'ArrowLeft') onNavigate((index - 1 + total) % total)
      else if (e.key === 'ArrowRight') onNavigate((index + 1) % total)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [index, total, onBack, onNavigate])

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
        </div>

        <nav className="detail-nav">
          <button
            type="button"
            className="nav-btn"
            onClick={() => onNavigate((index - 1 + total) % total)}
          >
            ← {prev.name}
          </button>
          <button
            type="button"
            className="nav-btn next"
            onClick={() => onNavigate((index + 1) % total)}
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
