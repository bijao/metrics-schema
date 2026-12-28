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
    en: 'Every metric that matters in a machine-learning workflow. Click any card for the formula, how to read it, a worked example, and the pitfalls.',
    fr: 'Chaque métrique qui compte dans un flux de machine learning. Cliquez sur une carte pour la formule, son interprétation, un exemple calculé et les pièges.',
  },
  subtitleGenai: {
    en: 'Evaluating and monitoring language models, retrieval and agents. Click any card for the formula, who does the scoring, a worked example, and the pitfalls.',
    fr: 'Évaluer et observer les modèles de langage, le RAG et les agents. Cliquez sur une carte pour la formule, qui attribue la note, un exemple calculé et les pièges.',
  },
  sectionsAria: { en: 'Sections', fr: 'Sections' },
  sectionClassic: { en: 'Classical machine learning', fr: 'Machine learning classique' },
  sectionGenai: { en: 'Generative & agentic AI', fr: 'IA générative et agentique' },
  resultIn: { en: 'result in', fr: 'résultat dans' },
  resultsIn: { en: 'results in', fr: 'résultats dans' },
  loading: { en: 'Loading…', fr: 'Chargement…' },
  loadFailed: { en: 'This section could not be loaded.', fr: 'Cette section n’a pas pu être chargée.' },
  retry: { en: 'Try again', fr: 'Réessayer' },
  gradersLabel: { en: 'Scored by', fr: 'Qui note' },
  grader_code: { en: 'code', fr: 'code' },
  grader_llm: { en: 'LLM judge', fr: 'LLM juge' },
  grader_human: { en: 'human', fr: 'humain' },
  phasesLabel: { en: 'When', fr: 'Quand' },
  phase_offline: { en: 'before release', fr: 'avant la mise en production' },
  phase_online: { en: 'in production', fr: 'en production' },
  definitionLabel: { en: 'Definition', fr: 'Définition' },
  definition_published: { en: 'published', fr: 'publiée' },
  definition_vendor: { en: 'vendor-specific', fr: 'propre à un éditeur' },
  definition_informal: { en: 'common usage, not standardised', fr: 'usage courant, non normalisé' },
  otelStatus: { en: 'in development', fr: 'en développement' },
  relatedLabel: { en: 'See also', fr: 'Voir aussi' },
  sourcesLabel: { en: 'Definition sources', fr: 'Sources de la définition' },
  checkedOn: { en: 'read in', fr: 'consulté en' },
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
  symbolsLabel: { en: 'Notation', fr: 'Notations' },
  readingLabel: { en: 'How to read the value', fr: 'Comment lire la valeur' },
  stepsLabel: { en: 'Step by step', fr: 'Calcul détaillé' },
  meansLabel: { en: 'What it means', fr: 'Ce que ça veut dire' },
  notMeansLabel: { en: 'What it does not mean', fr: 'Ce que ça ne veut pas dire' },
  tipsLabel: { en: 'Tips', fr: 'Astuces' },
  practicesLabel: { en: 'Sourced good practices', fr: 'Bonnes pratiques sourcées' },
  improveLabel: { en: 'How to improve it', fr: 'Comment l’améliorer' },
  measureLabel: { en: 'How to measure it properly', fr: 'Comment bien la mesurer' },
  practicesIntro: {
    en: 'Each practice cites its source. A result holds for the conditions studied: check it on your own data.',
    fr: 'Chaque pratique cite sa source. Un résultat vaut pour les conditions étudiées : vérifiez-le sur vos données.',
  },
  findingLabel: { en: 'What the source says', fr: 'Ce que dit la source' },
  limitLabel: { en: 'Limit', fr: 'Limite' },
  evidenceLabel: { en: 'Evidence', fr: 'Preuve' },
  evidence_theory: { en: 'mathematical result or definition', fr: 'résultat mathématique ou définition' },
  evidence_study: { en: 'measured in one study', fr: 'mesuré dans une étude' },
  evidence_replicated: { en: 'found by several independent studies', fr: 'observé par plusieurs études indépendantes' },
  evidence_guidance: { en: 'expert or vendor recommendation, effect not measured', fr: 'recommandation d’experts ou d’éditeur, effet non mesuré' },
  workedLabel: { en: 'Worked example', fr: 'Exemple chiffré' },
  usedLabel: { en: "Where it's used", fr: 'Où l’utiliser' },
  watchLabel: { en: '⚠ Pitfalls', fr: '⚠ Pièges' },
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
  figTasks: { en: 'tasks', fr: 'tâches' },
  figTrialsRate: { en: '16 attempts, 9 successes', fr: '16 essais, 9 succès' },
  figTrialsAny: { en: 'k = 4: at least one success', fr: 'k = 4 : au moins un succès' },
  figTrialsAll: { en: 'k = 4: all four succeed', fr: 'k = 4 : les quatre réussissent' },
  figHorizonX: { en: 'task length for a human (log scale) →', fr: 'durée de la tâche pour un humain (échelle log) →' },
  figSuccess: { en: 'success →', fr: 'réussite →' },
  figHorizon: { en: 'horizon', fr: 'horizon' },
  figNormal: { en: 'normal', fr: 'normal' },
  figFaults: { en: 'with faults', fr: 'avec pannes' },
  figFaultsCaption: { en: 'success rate on the same tasks', fr: 'taux de réussite sur les mêmes tâches' },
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

/** A range such as "0–∞" as an interval in the notation of the language:
 *  [0, ∞) in English, [0 ; +∞[ in French. Null when there is no range. */
export function rangeText(range: string, lang: Lang): string | null {
  const match = /^(.+)–([^%]+)(%?)$/.exec(range)
  if (!match) return null
  const [, low, high, unit] = match
  const fr = lang === 'fr'
  const open = low === '−∞' ? (fr ? ']' : '(') : '['
  const close = high === '∞' ? (fr ? '[' : ')') : ']'
  const num = (x: string) => (fr ? x.replace('.', ',').replace(/^∞$/, '+∞') : x)
  const suffix = unit && (fr ? '\u00a0%' : '%')
  return `${open}${num(low)}${fr ? '\u00a0;\u00a0' : ', '}${num(high)}${close}${suffix}`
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
