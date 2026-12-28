import { useCallback, useEffect, useState } from 'react'
import { CLASSIC } from './data/metrics'
import { MetricList } from './components/MetricList'
import { MetricDetail } from './components/MetricDetail'
import { LangContext, LANG_STORAGE_KEY, t } from './i18n'
import { HOME_HASH, parseHash, resolve } from './routing'
import type { Lang, Section } from './types'

/** Read the persisted language, defaulting to English. */
function initialLang(): Lang {
  try {
    return localStorage.getItem(LANG_STORAGE_KEY) === 'fr' ? 'fr' : 'en'
  } catch {
    return 'en'
  }
}

export default function App() {
  const [route, setRoute] = useState(() => parseHash(window.location.hash))
  const [genai, setGenai] = useState<Section | null>(null)
  const [failed, setFailed] = useState(false)
  const [query, setQuery] = useState('')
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
    const onHashChange = () => setRoute(parseHash(window.location.hash))
    window.addEventListener('hashchange', onHashChange)
    return () => window.removeEventListener('hashchange', onHashChange)
  }, [])

  // The generative-AI section is a separate file, fetched when an address needs
  // it or when a search has to look into both sections.
  const view = resolve(route, CLASSIC, genai)
  const needsGenai = !genai && (view === null || query.trim() !== '')
  useEffect(() => {
    if (!needsGenai) return
    let live = true
    import('./data/genai').then(
      (m) => live && setGenai(m.GENAI),
      () => live && setFailed(true),
    )
    return () => {
      live = false
    }
  }, [needsGenai])

  const open = useCallback((slug: string) => {
    window.location.hash = slug
  }, [])

  const sectionId = view?.section.id
  const back = useCallback(() => {
    if (sectionId === 'genai') {
      window.location.hash = HOME_HASH.genai
    } else {
      history.pushState(null, '', window.location.pathname + window.location.search)
      setRoute({ home: 'classic' })
    }
  }, [sectionId])

  let page
  if (view === null) {
    page = (
      <div className="page status" role="status">
        <p>{t(failed ? 'loadFailed' : 'loading', lang)}</p>
        {failed && (
          <>
            {/* A full reload also recovers from files renamed by a new release. */}
            <button type="button" className="back" onClick={() => window.location.reload()}>
              {t('retry', lang)}
            </button>
            <a href={HOME_HASH.classic}>{t('sectionClassic', lang)}</a>
          </>
        )}
      </div>
    )
  } else if (view.index !== null) {
    page = (
      <MetricDetail
        metrics={view.section.metrics}
        index={view.index}
        related={[...CLASSIC.metrics, ...(genai?.metrics ?? [])]}
        onBack={back}
        onNavigate={open}
      />
    )
  } else {
    page = (
      <MetricList
        key={view.section.id}
        section={view.section}
        other={view.section.id === 'classic' ? genai : CLASSIC}
        query={query}
        onQuery={setQuery}
        onOpen={open}
      />
    )
  }

  return <LangContext.Provider value={{ lang, setLang }}>{page}</LangContext.Provider>
}
