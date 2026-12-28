import { useEffect, useState } from 'react'
import { t, useLang } from '../i18n'
import type { MetricPractices } from '../types'
import { RichText } from './Math'
import { SourceList } from './Facts'

type All = Record<string, MetricPractices>

/** The practices are a separate file, fetched with the first page that shows
 *  them, then kept. */
let loaded: All | null = null

/** Sourced ways to improve a metric, or to measure it soundly. */
export function Practices({ slug }: { slug: string }) {
  const { lang } = useLang()
  const [all, setAll] = useState(loaded)
  const [failed, setFailed] = useState(false)

  useEffect(() => {
    if (all) return
    let live = true
    import('../data/practices').then(
      (m) => {
        loaded = m.PRACTICES
        if (live) setAll(loaded)
      },
      () => live && setFailed(true),
    )
    return () => {
      live = false
    }
  }, [all])

  const own = all?.[slug]
  if (!own) {
    return (
      <div className="practices" role="status">
        <h2 className="section-label">{t('practicesLabel', lang)}</h2>
        <p className="practices-intro">{t(failed ? 'loadFailed' : 'loading', lang)}</p>
      </div>
    )
  }
  return (
    <div className="practices">
      <h2 className="section-label">{t(own.kind === 'improve' ? 'improveLabel' : 'measureLabel', lang)}</h2>
      {own.items.length > 0 && <p className="practices-intro">{t('practicesIntro', lang)}</p>}
      {own.items.map((p) => (
        <article className="practice" key={p.action[0]}>
          <h3>
            <RichText text={p.action} />
          </h3>
          <dl>
            <div>
              <dt>{t('findingLabel', lang)}</dt>
              <dd>
                <RichText text={p.finding} />
              </dd>
            </div>
            <div>
              <dt>{t('limitLabel', lang)}</dt>
              <dd>
                <RichText text={p.limit} />
              </dd>
            </div>
            <div>
              <dt>{t('evidenceLabel', lang)}</dt>
              <dd className={`evidence ${p.evidence}`}>{t(`evidence_${p.evidence}`, lang)}</dd>
            </div>
          </dl>
          <SourceList sources={p.sources} />
        </article>
      ))}
      {own.note && (
        <p className="practices-note">
          <RichText text={own.note} />
        </p>
      )}
    </div>
  )
}
