import katex from 'katex'
import type { L, Lang, Tex } from './types'

/** Upright names used across the formulas. */
const MACROS = {
  '\\TP': '\\mathrm{TP}',
  '\\TN': '\\mathrm{TN}',
  '\\FP': '\\mathrm{FP}',
  '\\FN': '\\mathrm{FN}',
  '\\abs': '\\left|#1\\right|',
}

export const pick = (text: L, lang: Lang): string => text[lang === 'fr' ? 1 : 0]

/** The LaTeX source for a language, with a decimal comma in French. */
export function localTex(tex: Tex, lang: Lang): string {
  const source = typeof tex === 'string' ? tex : pick(tex, lang)
  return lang === 'fr' ? source.replace(/(\d)\.(?=\d)/g, '$1{,}') : source
}

/** Render LaTeX to HTML, with MathML alongside for screen readers. */
export function renderTex(tex: Tex, lang: Lang, display = false): string {
  return katex.renderToString(localTex(tex, lang), {
    displayMode: display,
    macros: { ...MACROS },
    strict: 'error',
    throwOnError: true,
  })
}

/** The independent parts of a displayed formula, written side by side with
 *  \\qquad in the source, so that each can move to its own line. */
export const formulaParts = (tex: Tex, lang: Lang): string[] =>
  localTex(tex, lang).split(/\\qquad\s*/)

/** Split prose into alternating text and inline LaTeX (odd indices are LaTeX). */
export function splitMath(text: L, lang: Lang): string[] {
  return pick(text, lang)
    .split('$')
    .map((part, i) =>
      i % 2 === 0 && lang === 'fr'
        ? part.replace(/ (?=[:;?!%»])/g, '\u00a0').replace(/« /g, '«\u00a0')
        : part,
    )
}
