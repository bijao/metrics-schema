import { useMemo } from 'react'
import { useLang } from '../i18n'
import { formulaParts, renderTex, splitMath } from '../latex'
import type { L, Tex } from '../types'

/** A typeset formula, inline or as a centred block that scrolls when too wide.
 *  The HTML comes from KaTeX applied to our own data files, never user input. */
export function Math({ tex, display = false }: { tex: Tex; display?: boolean }) {
  const { lang } = useLang()
  const html = useMemo(
    () => (display ? formulaParts(tex, lang) : [tex]).map((part) => renderTex(part, lang, display)),
    [tex, lang, display],
  )
  return display ? (
    <div className="math-block">
      {html.map((part, i) => (
        <div key={i} className="math-part" dangerouslySetInnerHTML={{ __html: part }} />
      ))}
    </div>
  ) : (
    <span dangerouslySetInnerHTML={{ __html: html[0] }} />
  )
}

/** Bilingual prose with inline LaTeX between dollar signs. */
export function RichText({ text }: { text: L }) {
  const { lang } = useLang()
  return (
    <>
      {splitMath(text, lang).map((part, i) =>
        i % 2 === 1 ? <Math key={i} tex={part} /> : part,
      )}
    </>
  )
}
