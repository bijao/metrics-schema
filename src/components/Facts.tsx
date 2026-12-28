import type { ReactNode } from 'react'
import { t, useLang } from '../i18n'
import type { Metric, MetricFacts, Source } from '../types'

/** How the metric is obtained: who scores, when, and how settled it is. */
export function Facts({ facts }: { facts: MetricFacts }) {
  const { lang } = useLang()
  const rows: [string, ReactNode][] = [
    [t('gradersLabel', lang), facts.graders.map((g) => t(`grader_${g}`, lang)).join(' · ')],
    [t('phasesLabel', lang), facts.phases.map((p) => t(`phase_${p}`, lang)).join(' · ')],
    [t('definitionLabel', lang), t(`definition_${facts.definition}`, lang)],
  ]
  if (facts.otel) {
    rows.push(['OpenTelemetry', <><code>{facts.otel}</code> ({t('otelStatus', lang)})</>])
  }
  return (
    <dl className="facts">
      {rows.map(([label, value]) => (
        <div key={label}>
          <dt>{label}</dt>
          <dd>{value}</dd>
        </div>
      ))}
    </dl>
  )
}

/** Links to sources, with the month each was read. */
export function SourceList({ sources }: { sources: Source[] }) {
  const { lang } = useLang()
  const month = (checked: string) =>
    new Intl.DateTimeFormat(lang, { month: 'long', year: 'numeric', timeZone: 'UTC' }).format(new Date(checked))
  return (
    <ul className="sources">
      {sources.map((s) => (
        <li key={s.url}>
          <a href={s.url} target="_blank" rel="noreferrer">{s.title}</a>
          <small> {t('checkedOn', lang)} {month(s.checked)}</small>
        </li>
      ))}
    </ul>
  )
}

/** Links to related metrics, then the sources of the definition. */
export function References({ facts, metrics }: { facts: MetricFacts; metrics: Metric[] }) {
  const { lang } = useLang()
  return (
    <div className="references">
      <div>
        <h2 className="section-label">{t('relatedLabel', lang)}</h2>
        <ul className="related">
          {facts.related.map((slug) => (
            <li key={slug}>
              <a href={`#${slug}`}>{metrics.find((m) => m.slug === slug)?.name ?? slug}</a>
            </li>
          ))}
        </ul>
      </div>
      <div>
        <h2 className="section-label">{t('sourcesLabel', lang)}</h2>
        <SourceList sources={facts.sources} />
      </div>
    </div>
  )
}
