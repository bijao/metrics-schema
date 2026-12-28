import { useCallback, useEffect, useState } from 'react'
import { METRICS } from './data/metrics'
import { MetricList } from './components/MetricList'
import { MetricDetail } from './components/MetricDetail'
import { LangContext, LANG_STORAGE_KEY } from './i18n'
import type { Lang } from './types'

/** URL-friendly slug for a metric name, used for shareable detail links. */
function slugify(name: string): string {
  return name
    .toLowerCase()
    .normalize('NFKD')
    .replace(/[^\w\s-]/g, '')
    .trim()
    .replace(/\s+/g, '-')
}

const SLUGS = METRICS.map((m) => slugify(m.name))

/** Resolve the selected metric index from the current location hash. */
function indexFromHash(): number | null {
  const hash = window.location.hash.replace(/^#\/?/, '')
  if (!hash) return null
  const i = SLUGS.indexOf(hash)
  return i >= 0 ? i : null
}

/** Read the persisted language, defaulting to English. */
function initialLang(): Lang {
  try {
    return localStorage.getItem(LANG_STORAGE_KEY) === 'fr' ? 'fr' : 'en'
  } catch {
    return 'en'
  }
}

export default function App() {
  const [selected, setSelected] = useState<number | null>(() => indexFromHash())
  const [lang, setLangState] = useState<Lang>(() => initialLang())

  // Persist the language choice and reflect it on <html lang> for a11y/SEO.
  const setLang = useCallback((next: Lang) => {
    setLangState(next)
    try {
      localStorage.setItem(LANG_STORAGE_KEY, next)
    } catch {
      /* ignore storage failures (private mode, etc.) */
    }
  }, [])

  useEffect(() => {
    document.documentElement.lang = lang
  }, [lang])

  // Keep state in sync with back/forward navigation and manual hash edits.
  useEffect(() => {
    const onHashChange = () => setSelected(indexFromHash())
    window.addEventListener('hashchange', onHashChange)
    return () => window.removeEventListener('hashchange', onHashChange)
  }, [])

  const open = useCallback((gIndex: number) => {
    window.location.hash = SLUGS[gIndex]
  }, [])

  const back = useCallback(() => {
    if (indexFromHash() !== null) {
      // Prefer real history so the browser back button behaves as expected.
      history.pushState(null, '', window.location.pathname + window.location.search)
      setSelected(null)
    } else {
      setSelected(null)
    }
  }, [])

  return (
    <LangContext.Provider value={{ lang, setLang }}>
      {selected !== null ? (
        <MetricDetail index={selected} onBack={back} onNavigate={open} />
      ) : (
        <MetricList onOpen={open} />
      )}
    </LangContext.Provider>
  )
}
