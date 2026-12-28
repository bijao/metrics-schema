import { createContext, useContext } from 'react'
import type { Direction, Lang, Metric } from './types'

/** Language context. English is the default; the provider lives in App. */
export const LangContext = createContext<{
  lang: Lang
  setLang: (l: Lang) => void
}>({ lang: 'en', setLang: () => {} })

export const useLang = () => useContext(LangContext)

/** localStorage key for the persisted language choice. */
export const LANG_STORAGE_KEY = 'metrics-schema-lang'

type Pair = { en: string; fr: string }

/** Every fixed interface string, in both languages. Metric prose lives in the
 *  data layer; this covers the chrome (masthead, controls, labels, buttons). */
export const UI = {
  kicker: { en: 'Data Science · Reference Schema', fr: 'Science des données · Schéma de référence' },
  title: { en: 'The Metrics Schema', fr: 'Le schéma des métriques' },
  subtitle: {
    en: 'Every metric that matters in a machine-learning workflow. Click any card for the intuition, a worked example, and real use cases.',
    fr: 'Chaque métrique qui compte dans un flux de machine learning. Cliquez sur une carte pour l’intuition, un exemple chiffré et des cas d’usage réels.',
  },
  legendHigher: { en: 'higher is better', fr: 'plus haut, c’est mieux' },
  legendLower: { en: 'lower is better', fr: 'plus bas, c’est mieux' },
  legendContext: { en: 'context-dependent', fr: 'selon le contexte' },
  filterAria: { en: 'Filter by family', fr: 'Filtrer par famille' },
  all: { en: 'All', fr: 'Toutes' },
  searchPlaceholder: { en: 'Search metrics…', fr: 'Rechercher une métrique…' },
  searchAria: { en: 'Search metrics', fr: 'Rechercher une métrique' },
  brand: { en: 'Metrics Schema', fr: 'Schéma des métriques' },
  metricsWord: { en: 'metrics', fr: 'métriques' },
  familiesWord: { en: 'families', fr: 'familles' },
  shownWord: { en: 'shown', fr: 'affichées' },
  back: { en: 'All metrics', fr: 'Toutes les métriques' },
  aka: { en: 'also known as', fr: 'aussi appelé' },
  range: { en: 'range', fr: 'plage' },
  measuresLabel: { en: 'What it measures', fr: 'Ce que ça mesure' },
  workedLabel: { en: 'Worked example', fr: 'Exemple chiffré' },
  usedLabel: { en: "Where it's used", fr: 'Où l’utiliser' },
  watchLabel: { en: '⚠ Watch out', fr: '⚠ À surveiller' },
  details: { en: 'details', fr: 'détails' },
  hintFlip: { en: 'to flip', fr: 'pour naviguer' },
  hintList: { en: 'for all metrics', fr: 'pour la liste' },
  noResultsPre: { en: 'No metrics match', fr: 'Aucune métrique ne correspond à' },
  noResultsPost: {
    en: 'Try a different term or clear the filter.',
    fr: 'Essayez un autre terme ou réinitialisez le filtre.',
  },
  figPredicted: { en: 'predicted', fr: 'prédit' },
  figActual: { en: 'actual', fr: 'réel' },
  figFpr: { en: 'false positive rate →', fr: 'taux de faux positifs →' },
  figTpr: { en: 'true positive rate →', fr: 'taux de vrais positifs →' },
  figRecall: { en: 'recall →', fr: 'rappel →' },
  figPrecision: { en: 'precision →', fr: 'précision →' },
  figProb: { en: 'predicted probability per case', fr: 'probabilité prédite pour chaque cas' },
  figResidual: { en: 'residuals: point → predicted line', fr: 'résidus : point → droite prédite' },
  figClusters: { en: 'tight clusters, well separated', fr: 'clusters compacts, bien séparés' },
  figRelevant: { en: '★ relevant', fr: '★ pertinent' },
  figRanked: { en: 'ranked results (top → bottom)', fr: 'résultats classés (haut → bas)' },
  figShift: { en: 'shift', fr: 'décalage' },
  figDistros: { en: 'reference vs. observed distribution', fr: 'distribution de référence et observée' },
  figScatter: { en: 'positive linear association', fr: 'association linéaire positive' },
  figObserved: { en: 'observed value', fr: 'valeur observée' },
  figTail: { en: 'tail area = p-value', fr: 'aire de la queue = valeur p' },
  figEstimate: { en: 'estimate', fr: 'estimation' },
  figCi: { en: '95% confidence interval', fr: 'intervalle de confiance à 95 %' },
} satisfies Record<string, Pair>

/** Translate a fixed UI key. */
export function t(key: keyof typeof UI, lang: Lang): string {
  return UI[key][lang]
}

/** The direction badge wording, per language. `long` is the full detail-view
 *  phrasing; short is the compact card label. */
export function dirText(dir: Direction, lang: Lang, long: boolean): string {
  if (lang === 'fr') {
    if (dir === 'ctx') return 'selon le contexte'
    const w = dir === 'up' ? 'plus haut' : 'plus bas'
    return long ? `${w}, c’est mieux` : w
  }
  if (dir === 'ctx') return long ? 'context-dependent' : 'context'
  const w = dir === 'up' ? 'higher' : 'lower'
  return long ? `${w} is better` : w
}

/** The metric's localized prose fields for the active language. */
export function metricCopy(m: Metric, lang: Lang) {
  if (lang === 'fr') {
    return {
      measures: m.fr.measures,
      detail: m.fr.detail,
      example: m.fr.example,
      useCases: m.fr.useCases,
      watchOut: m.fr.watchOut,
    }
  }
  return {
    measures: m.measures,
    detail: m.detail,
    example: m.example,
    useCases: m.useCases,
    watchOut: m.watchOut,
  }
}

/** The metric's French term, if one exists, for showing next to the English
 *  name in French mode (English stays the canonical title). */
export function metricFrName(m: Metric, lang: Lang): string | null {
  return lang === 'fr' && m.fr.name ? m.fr.name : null
}

/** The localized family name for the active language. */
export function familyName(name: string, nameFr: string, lang: Lang): string {
  return lang === 'fr' ? nameFr : name
}

/** A compact segmented EN / FR switch. */
export function LangToggle() {
  const { lang, setLang } = useLang()
  return (
    <div className="lang-toggle" role="group" aria-label="Language / Langue">
      <button
        type="button"
        className="lang-opt"
        aria-pressed={lang === 'en'}
        onClick={() => setLang('en')}
      >
        EN
      </button>
      <button
        type="button"
        className="lang-opt"
        aria-pressed={lang === 'fr'}
        onClick={() => setLang('fr')}
      >
        FR
      </button>
    </div>
  )
}
