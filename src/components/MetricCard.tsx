import type { CSSProperties } from 'react'
import type { Metric } from '../types'
import { dirText, metricCopy, metricFrName, rangeText, t, useLang } from '../i18n'
import { Diagram } from './Diagram'
import { Math } from './Math'

interface MetricCardProps {
  metric: Metric
  onOpen: (gIndex: number) => void
}

/** A single metric card in the list view: thumbnail diagram, name (English
 *  canonical) with French term, formula, plain-language summary, range and
 *  direction. Prose follows the active language. */
export function MetricCard({ metric: m, onOpen }: MetricCardProps) {
  const { lang } = useLang()
  const copy = metricCopy(m, lang)
  const frName = metricFrName(m, lang)
  const range = rangeText(m.range, lang)
  const style = {
    '--accent': m.accent,
    '--tint': m.tint,
  } as CSSProperties

  return (
    <button
      type="button"
      className="card"
      style={style}
      onClick={() => onOpen(m.gIndex)}
      aria-label={`${m.name} — ${t('details', lang)}`}
    >
      <div className="card-thumb">
        <Diagram type={m.vizType} accent={m.accent} />
      </div>
      <div className="card-head">
        <h3 className="card-name">{m.name}</h3>
        <span className="card-alias">{[frName, m.alias].filter((x) => x && x !== '—').join(' · ')}</span>
      </div>
      <div className="card-formula">
        <Math tex={m.guide.short} />
      </div>
      <p className="card-measures">{copy.measures}</p>
      <div className="card-foot">
        <span className="card-range">
          {range && (
            <>
              {t('range', lang)}&nbsp;&nbsp;<b>{range}</b>
            </>
          )}
        </span>
        <span className="card-foot-right">
          <span className="card-dir" style={{ color: m.dirMeta.color }}>
            <span className="icon">{m.dirMeta.icon}</span>
            {dirText(m.dir, lang, false)}
          </span>
          <span className="card-details">{t('details', lang)} →</span>
        </span>
      </div>
    </button>
  )
}
