import type { ReactNode } from 'react'
import { pick } from '../latex'
import type { L, Lang } from '../types'
import { AX, GREEN, INK, MUT, OFF, OFS, OFF_TEXT, RED } from './palette'

const MONO = "'IBM Plex Mono', monospace"

interface FigureProps {
  /** Which part or example the figure shows. */
  part: string
  accent: string
  lang: Lang
}

/** Figures of the generative-AI section, keyed by the start of the diagram
 *  type. Most of them show the data of the worked example. */
export const GENAI_FIGURES: Record<string, (props: FigureProps) => ReactNode> = {
  tokens: Tokens,
  agreement: Agreement,
  passages: Passages,
  overlap: Overlap,
  duel: Duel,
  logistic: Logistic,
  claims: Claims,
  meanings: Meanings,
  path: Path,
  timeline: Timeline,
  load: Load,
  stack: Stack,
  gate: Gate,
}

function Caption({ text, lang, y = 152 }: { text: L; lang: Lang; y?: number }) {
  return <text x={164} y={y} textAnchor="middle" fontSize={11} fill={MUT}>{pick(text, lang)}</text>
}

type Kind = 'on' | 'off' | 'bad'

/** A rounded box with a centred label. */
function Box({ x, y, w, h = 26, label, kind, accent, size = 12 }: {
  x: number; y: number; w: number; h?: number; label?: string; kind: Kind; accent: string; size?: number
}) {
  const fill = kind === 'on' ? accent : kind === 'bad' ? RED : OFF
  return (
    <>
      <rect x={x} y={y} width={w} height={h} rx={6} fill={fill} stroke={kind === 'off' ? OFS : fill} strokeWidth={1.2} />
      {label && (
        <text x={x + w / 2} y={y + h / 2 + size * 0.35} textAnchor="middle" fontSize={size} fontFamily={MONO} fill={kind === 'off' ? MUT : '#fff'}>{label}</text>
      )}
    </>
  )
}

/** Horizontal bars between 0 and 1, with their value. */
function Bars({ rows, accent, lang }: { rows: [L, number, boolean][]; accent: string; lang: Lang }) {
  const step = 120 / rows.length
  return (
    <>
      {rows.map(([label, value, strong], i) => {
        const y = 14 + i * step
        return (
          <g key={i}>
            <text x={112} y={y + 18} textAnchor="end" fontSize={11.5} fill={INK}>{pick(label, lang)}</text>
            <rect x={120} y={y} width={176} height={26} rx={6} fill={OFF} stroke={OFS} strokeWidth={1.2} />
            <rect x={120} y={y} width={176 * value} height={26} rx={6} fill={accent} opacity={strong ? 1 : 0.55} />
            {/* A short bar has no room for its value: it goes to the right. */}
            <text x={value < 0.3 ? 128 + 176 * value : 128} y={y + 18} fontSize={12} fontWeight={600} fontFamily={MONO} fill={value < 0.3 ? INK : '#fff'}>
              {lang === 'fr' ? String(value).replace('.', ',') : value}
            </text>
          </g>
        )
      })}
    </>
  )
}

/** One bar split into parts, each labelled below. */
function Split({ parts, lang, y = 52 }: { parts: [L, number, string][]; lang: Lang; y?: number }) {
  const total = parts.reduce((sum, [, n]) => sum + n, 0)
  let x = 30
  return (
    <>
      {parts.map(([label, n, color], i) => {
        const w = (268 * n) / total
        const left = x
        x += w
        const pale = color === OFF
        return (
          <g key={i}>
            <rect x={left} y={y} width={w - 3} height={40} rx={6} fill={color} stroke={pale ? OFS : color} strokeWidth={1.2} />
            <text x={left + w / 2 - 1.5} y={y + 25} textAnchor="middle" fontSize={13} fontWeight={600} fontFamily={MONO} fill={pale ? MUT : '#fff'}>{n}</text>
            <text x={left + w / 2 - 1.5} y={y + 57} textAnchor="middle" fontSize={11} fill={INK}>{pick(label, lang)}</text>
          </g>
        )
      })}
    </>
  )
}

function Tokens({ accent, lang }: FigureProps) {
  return (
    <>
      <Bars rows={[0.5, 0.25, 0.5, 0.125].map((p, i) => [[`token ${i + 1}`, `token ${i + 1}`], p, true])} accent={accent} lang={lang} />
      <Caption text={['probability given to the right token', 'probabilité donnée au bon token']} lang={lang} />
    </>
  )
}

/** Verdicts out of 100 answers: the diagonal is the observed agreement. */
function Agreement({ accent, lang }: FigureProps) {
  const cells: [number, number, number][] = [[75, 0, 0], [5, 1, 0], [10, 0, 1], [10, 1, 1]]
  return (
    <>
      <text x={164} y={18} textAnchor="middle" fontSize={12} fill={MUT}>{pick(['human', 'humain'], lang)}</text>
      <text x={56} y={78} textAnchor="middle" fontSize={12} fill={MUT} transform="rotate(-90 56 78)">{pick(['LLM judge', 'LLM juge'], lang)}</text>
      {[0, 1].map((i) => (
        <g key={i} fontSize={14} textAnchor="middle" fill={MUT}>
          <text x={128 + i * 72} y={36}>{i ? '✗' : '✓'}</text>
          <text x={80} y={66 + i * 50}>{i ? '✗' : '✓'}</text>
        </g>
      ))}
      {cells.map(([n, col, row], i) => (
        <Box key={i} x={94 + col * 72} y={42 + row * 50} w={68} h={44} label={String(n)} kind={col === row ? 'on' : 'off'} accent={accent} size={16} />
      ))}
      <Caption text={['85 matching verdicts out of 100', '85 verdicts identiques sur 100']} lang={lang} />
    </>
  )
}

function Passages({ accent, lang }: FigureProps) {
  return (
    <>
      {[1, 0, 1, 0].map((useful, i) => (
        <g key={i}>
          <text x={76} y={30 + i * 31} textAnchor="end" fontSize={12} fontFamily={MONO} fill={MUT}>{i + 1}</text>
          <Box x={88} y={13 + i * 31} w={160} label={pick(useful ? ['useful', 'utile'] : ['off topic', 'hors sujet'], lang)} kind={useful ? 'on' : 'off'} accent={accent} />
        </g>
      ))}
      <Caption text={['passages in the order returned', 'passages dans l’ordre renvoyé']} lang={lang} />
    </>
  )
}

function Overlap({ part, accent, lang }: FigureProps) {
  if (part === 'question') {
    return (
      <>
        <Bars
          rows={[
            [['question 1', 'question 1'], 0.92, true],
            [['question 2', 'question 2'], 0.88, true],
            [['question 3', 'question 3'], 0.81, true],
          ]}
          accent={accent}
          lang={lang}
        />
        <Caption text={['similarity to the question asked', 'similarité avec la question posée']} lang={lang} />
      </>
    )
  }
  if (part === 'meaning') {
    const top = pick(['the car is fast', 'la voiture est rapide'], lang).split(' ')
    const bottom = pick(['a vehicle goes quickly', 'le véhicule roule vite'], lang).split(' ')
    return (
      <>
        {top.map((word, i) => (
          <g key={i}>
            <line x1={57 + i * 72} y1={52} x2={57 + i * 72} y2={92} stroke={accent} strokeWidth={i % 2 ? 3 : 1.5} opacity={i % 2 ? 0.9 : 0.4} />
            <Box x={23 + i * 72} y={26} w={68} label={word} kind="on" accent={accent} />
            <Box x={23 + i * 72} y={92} w={68} label={bottom[i]} kind="off" accent={accent} />
          </g>
        ))}
        <Caption text={['each word matched with the closest one', 'chaque mot associé au plus proche']} lang={lang} />
      </>
    )
  }
  const row = (words: string[], y: number, missing: number) => {
    let x = 50
    return words.map((word, i) => {
      const w = word.length * 7.2 + 14
      const left = x
      x += w + 4
      return word === '' ? null : <Box key={i} x={left} y={y} w={w} label={word} kind={i === missing ? 'off' : 'on'} accent={accent} />
    })
  }
  return (
    <>
      <text x={50} y={24} fontSize={11} fill={MUT}>{pick(['reference', 'référence'], lang)}</text>
      {row(['the', 'cat', 'is', 'on', 'the', 'mat'], 32, 4)}
      <text x={50} y={84} fontSize={11} fill={MUT}>{pick(['text evaluated', 'texte évalué'], lang)}</text>
      {row(['the', 'cat', 'is', 'on', 'mat'], 92, -1)}
      <Caption text={['5 words found out of 6', '5 mots retrouvés sur 6']} lang={lang} />
    </>
  )
}

function Duel({ part, accent, lang }: FigureProps) {
  if (part === 'win') {
    return (
      <>
        <Split
          parts={[
            [['A wins', 'A gagne'], 60, accent],
            [['draw', 'nul'], 10, AX],
            [['B wins', 'B gagne'], 30, OFF],
          ]}
          lang={lang}
        />
        <Caption text={['100 duels between A and B', '100 duels entre A et B']} lang={lang} />
      </>
    )
  }
  return (
    <>
      <Bars
        rows={[
          [['specific', 'précise'], 0.75, false],
          [['convincing', 'convaincante'], 0.5, false],
          [['score', 'score'], 0.625, true],
        ]}
        accent={accent}
        lang={lang}
      />
      <Caption text={['answer given without refusal', 'réponse donnée sans refus']} lang={lang} />
    </>
  )
}

function Logistic({ accent, lang }: FigureProps) {
  // x = 172 is a gap of 0; the marked point is a gap of 0.5, that is 62%.
  const y = (gap: number) => 132 - 104 / (1 + Math.exp(-gap))
  const curve = Array.from({ length: 49 }, (_, i) => `${52 + i * 5} ${y((i - 24) / 5).toFixed(1)}`).join(' L ')
  return (
    <>
      <line x1={52} y1={132} x2={294} y2={132} stroke={AX} strokeWidth={1.5} />
      <line x1={172} y1={24} x2={172} y2={132} stroke={AX} strokeWidth={1} strokeDasharray="3 4" />
      <path d={`M ${curve}`} fill="none" stroke={accent} strokeWidth={2.5} />
      <path d={`M184.5 132 L184.5 ${y(0.5)}`} stroke={RED} strokeWidth={1.3} strokeDasharray="4 3" />
      <circle cx={184.5} cy={y(0.5)} r={5} fill={RED} />
      <text x={196} y={y(0.5) + 14} fontSize={12} fill={RED}>{lang === 'fr' ? '62\u00a0%' : '62%'}</text>
      <text x={30} y={78} textAnchor="middle" fontSize={11} fill={MUT} transform="rotate(-90 30 78)">{pick(['A wins →', 'A gagne →'], lang)}</text>
      <Caption text={['score gap between A and B →', 'écart de score entre A et B →']} lang={lang} />
    </>
  )
}

/** `part` reads "6/8", with ":bad" when the marked claims are the wrong ones. */
function Claims({ part, accent, lang }: FigureProps) {
  const [ratio, bad] = part.split(':')
  const [marked, total] = ratio.split('/').map(Number)
  const cols = total > 10 ? 10 : total
  const size = total > 10 ? 22 : 28
  const left = 164 - (cols * (size + 5) - 5) / 2
  const top = total > 10 ? 30 : 58
  return (
    <>
      {Array.from({ length: total }, (_, i) => {
        const on = i < marked
        const x = left + (i % cols) * (size + 5)
        const y = top + Math.floor(i / cols) * (size + 5)
        return (
          <g key={i}>
            <rect x={x} y={y} width={size} height={size} rx={6} fill={on ? (bad ? RED : accent) : OFF} stroke={on ? (bad ? RED : accent) : OFS} strokeWidth={1.2} />
            <text x={x + size / 2} y={y + size / 2 + 5} textAnchor="middle" fontSize={14} fontWeight={600} fill={on ? '#fff' : OFF_TEXT}>
              {on === !bad ? '✓' : '✗'}
            </text>
          </g>
        )
      })}
      <Caption
        text={bad
          ? [`${marked} wrong claims out of ${total}`, `${marked} affirmations fausses sur ${total}`]
          : [`${marked} supported claims out of ${total}`, `${marked} affirmations soutenues sur ${total}`]}
        lang={lang}
      />
    </>
  )
}

function Meanings({ accent, lang }: FigureProps) {
  const groups = [
    { n: 6, x: 90, r: 44, opacity: 1 },
    { n: 3, x: 190, r: 32, opacity: 0.7 },
    { n: 1, x: 262, r: 20, opacity: 0.45 },
  ]
  return (
    <>
      {groups.map(({ n, x, r, opacity }) => (
        <g key={n}>
          <circle cx={x} cy={72} r={r} fill={accent} opacity={0.13} />
          {Array.from({ length: n }, (_, i) => {
            const angle = (2 * Math.PI * i) / n - Math.PI / 2
            const d = n === 1 ? 0 : r * 0.55
            return <circle key={i} cx={x + d * Math.cos(angle)} cy={72 + d * Math.sin(angle)} r={6} fill={accent} opacity={opacity} />
          })}
          <text x={x} y={134} textAnchor="middle" fontSize={12} fontFamily={MONO} fill={INK}>{n}</text>
        </g>
      ))}
      <Caption text={['10 answers grouped by meaning', '10 réponses regroupées par sens']} lang={lang} />
    </>
  )
}

/** A labelled row of steps, joined by a line. */
function Steps({ label, steps, y, accent }: { label: string; steps: [string, Kind][]; y: number; accent: string }) {
  return (
    <>
      <text x={88} y={y + 18} textAnchor="end" fontSize={11.5} fill={INK}>{label}</text>
      <line x1={112} y1={y + 13} x2={112 + (steps.length - 1) * 40} y2={y + 13} stroke={AX} strokeWidth={1.5} />
      {steps.map(([name, kind], i) => (
        <Box key={i} x={98 + i * 40} y={y} w={28} label={name} kind={kind} accent={accent} />
      ))}
    </>
  )
}

function Path({ part, accent, lang }: FigureProps) {
  const on = (names: string): [string, Kind][] => [...names].map((n) => [n, 'on'])
  const expected = pick(['expected', 'attendu'], lang)
  const done = pick(['done', 'réalisé'], lang)
  if (part === 'arguments') {
    const args: [string, boolean][] = [['query', true], ['limit', true], ['sort', false]]
    return (
      <>
        <Box x={34} y={57} w={82} h={34} label="search" kind="on" accent={accent} size={14} />
        {args.map(([name, ok], i) => (
          <g key={name}>
            <path d={`M116 74 C 142 74 142 ${31 + i * 43} 166 ${31 + i * 43}`} fill="none" stroke={AX} strokeWidth={1.5} />
            <Box x={166} y={18 + i * 43} w={78} label={name} kind={ok ? 'on' : 'bad'} accent={accent} />
            <text x={260} y={37 + i * 43} textAnchor="middle" fontSize={16} fontWeight={600} fill={ok ? GREEN : RED}>{ok ? '✓' : '✗'}</text>
          </g>
        ))}
        <Caption text={['2 correct arguments out of 3', '2 arguments justes sur 3']} lang={lang} />
      </>
    )
  }
  if (part === 'set') {
    return (
      <>
        <Steps label={expected} steps={[...on('ABC'), ['D', 'off'], ['E', 'off']]} y={34} accent={accent} />
        <Steps label={done} steps={[['C', 'on'], ['A', 'on'], ['X', 'bad'], ['B', 'on']]} y={88} accent={accent} />
        <Caption text={['3 found, 2 forgotten, 1 extra', '3 retrouvés, 2 oubliés, 1 en trop']} lang={lang} />
      </>
    )
  }
  if (part === 'order') {
    return (
      <>
        <Steps label={expected} steps={on('ABC')} y={34} accent={accent} />
        <Steps label={done} steps={[['A', 'on'], ['X', 'off'], ['B', 'on'], ['C', 'on']]} y={88} accent={accent} />
        <Caption text={['right order, with a detour', 'bon ordre, avec un détour']} lang={lang} />
      </>
    )
  }
  if (part === 'calls') {
    return (
      <>
        <line x1={40} y1={132} x2={292} y2={132} stroke={AX} strokeWidth={1.5} />
        {[3, 3, 4, 4, 4, 5, 5, 6, 7, 29].map((n, i) => (
          <g key={i}>
            <rect x={46 + i * 24.5} y={132 - n * 3.6} width={17} height={n * 3.6} rx={3} fill={n === 29 ? RED : accent} />
            {n === 29 && <text x={46 + i * 24.5 + 8.5} y={20} textAnchor="middle" fontSize={12} fontFamily={MONO} fill={RED}>29</text>}
          </g>
        ))}
        <Caption text={['calls in each of 10 runs', 'appels de chacune des 10 exécutions']} lang={lang} />
      </>
    )
  }
  if (part === 'milestones') {
    return (
      <>
        {[4, 3, 2].map((n, i) => (
          <g key={n}>
            <text x={98} y={34 + i * 40} textAnchor="end" fontSize={11.5} fill={INK}>{`agent ${i + 1}`}</text>
            {Array.from({ length: 5 }, (_, j) => (
              <Box key={j} x={110 + j * 36} y={16 + i * 40} w={30} label={j < n ? '✓' : undefined} kind={j < n ? 'on' : 'off'} accent={accent} />
            ))}
          </g>
        ))}
        <Caption text={['contributions to 5 milestones', 'contributions à 5 jalons']} lang={lang} />
      </>
    )
  }
  const loop = part === 'loop'
  const steps: [string, Kind][] = loop
    ? [['A', 'on'], ['B', 'bad'], ['B', 'bad'], ['B', 'bad'], ['C', 'off']]
    : [['A', 'on'], ['B', 'bad'], ['B', 'on'], ['C', 'on'], ['D', 'on']]
  return (
    <>
      <line x1={50} y1={80} x2={278} y2={80} stroke={AX} strokeWidth={1.5} />
      {steps.map(([name, kind], i) => (
        <Box key={i} x={34 + i * 56} y={63} w={36} h={34} label={name} kind={kind} accent={accent} size={14} />
      ))}
      {(loop ? [1, 2] : [1]).map((i) => (
        <path key={i} d={`M${52 + i * 56} 58 C ${58 + i * 56} 32 ${102 + i * 56} 32 ${107 + i * 56} 56 m -6 -6 l 6 7 l 5 -8`} fill="none" stroke={RED} strokeWidth={1.6} />
      ))}
      <Caption
        text={loop
          ? ['the same call, over and over', 'le même appel, encore et encore']
          : ['a call fails, then succeeds', 'un appel échoue, puis réussit']}
        lang={lang}
      />
    </>
  )
}

function Timeline({ part, accent, lang }: FigureProps) {
  const first = part !== 'rest'
  const rest = part !== 'first'
  const [from, to] = part === 'first' ? [26, 146] : part === 'rest' ? [146, 294] : [26, 294]
  const name = part === 'first' ? 'TTFT' : part === 'rest' ? '(n − 1) × TPOT' : pick(['total', 'total'], lang)
  const phases: [L, number, number][] = [
    [['queue', 'attente'], 26, 44],
    [['prefill', 'prefill'], 72, 72],
  ]
  return (
    <>
      <path d={`M${from} 46 v-8 H${to} v8`} fill="none" stroke={accent} strokeWidth={1.8} />
      <text x={(from + to) / 2} y={28} textAnchor="middle" fontSize={13} fontWeight={600} fill={accent}>{name}</text>
      {phases.map(([label, x, w], i) => (
        <g key={i}>
          <rect x={x} y={56} width={w} height={34} rx={5} fill={first ? accent : OFF} opacity={first ? 0.55 + i * 0.3 : 1} stroke={first ? accent : OFS} />
          <text x={x + w / 2} y={108} textAnchor="middle" fontSize={11} fill={INK}>{pick(label, lang)}</text>
        </g>
      ))}
      {Array.from({ length: 10 }, (_, i) => (
        <rect key={i} x={148 + i * 15} y={56} width={10} height={34} rx={3} fill={rest || i === 0 ? accent : OFF} stroke={rest || i === 0 ? accent : OFS} />
      ))}
      <text x={222} y={108} textAnchor="middle" fontSize={11} fill={INK}>{pick(['tokens, one by one', 'tokens, un par un'], lang)}</text>
      <path d="M26 128 H294 m -6 -4 l 6 4 l -6 4" fill="none" stroke={AX} strokeWidth={1.5} />
      <Caption text={['time', 'temps']} lang={lang} y={148} />
    </>
  )
}

function Load({ part, accent, lang }: FigureProps) {
  const useful = part === 'goodput'
  const muted = '#b8ab94'
  return (
    <>
      <line x1={50} y1={20} x2={50} y2={132} stroke={AX} strokeWidth={1.5} />
      <line x1={50} y1={132} x2={296} y2={132} stroke={AX} strokeWidth={1.5} />
      <path d="M50 132 C 110 66 140 46 180 42 S 260 38 290 38" fill="none" stroke={useful ? muted : accent} strokeWidth={useful ? 2 : 2.8} strokeDasharray={useful ? '5 4' : undefined} />
      <path d="M50 132 C 108 68 138 52 166 52 S 226 112 290 122" fill="none" stroke={useful ? accent : muted} strokeWidth={useful ? 2.8 : 2} strokeDasharray={useful ? undefined : '5 4'} />
      <text x={290} y={30} textAnchor="end" fontSize={12} fill={useful ? MUT : accent}>{pick(['throughput', 'débit'], lang)}</text>
      <text x={214} y={114} textAnchor="end" fontSize={12} fill={useful ? accent : MUT}>goodput</text>
      <Caption text={['simultaneous requests →', 'requêtes simultanées →']} lang={lang} />
    </>
  )
}

function Stack({ part, accent, lang }: FigureProps) {
  if (part === 'tokens') {
    return (
      <>
        <line x1={70} y1={118} x2={258} y2={118} stroke={AX} strokeWidth={1.5} />
        {[2000, 3000, 4000, 5000].map((n, i) => (
          <g key={n}>
            <rect x={80 + i * 44} y={118 - n / 58} width={32} height={n / 58} rx={3} fill={accent} />
            <rect x={80 + i * 44} y={118 - n / 58 - 8} width={32} height={6} rx={2} fill={RED} />
            <text x={96 + i * 44} y={134} textAnchor="middle" fontSize={11} fontFamily={MONO} fill={MUT}>{i + 1}</text>
          </g>
        ))}
        <text x={66} y={40} fontSize={11} fill={accent}>{pick(['■ input', '■ entrée'], lang)}</text>
        <text x={66} y={24} fontSize={11} fill={RED}>{pick(['■ output', '■ sortie'], lang)}</text>
        <Caption text={['tokens at each model call', 'tokens à chaque appel au modèle']} lang={lang} />
      </>
    )
  }
  const figures: Record<string, { parts: [L, number, string][]; caption: L }> = {
    attempted: {
      parts: [
        [['correct', 'justes'], 45, accent],
        [['wrong', 'fausses'], 15, RED],
        [['not attempted', 'non tentées'], 40, OFF],
      ],
      caption: ['100 questions', '100 questions'],
    },
    cost: {
      parts: [
        [['successful', 'réussies'], 400, accent],
        [['failed', 'ratées'], 100, RED],
      ],
      caption: ['the 500 tasks are all paid for', 'les 500 tâches sont toutes payées'],
    },
    cache: {
      parts: [
        [['read from cache', 'lus en cache'], 9800, accent],
        [['processed', 'traités'], 4200, OFF],
      ],
      caption: ['14,000 input tokens', '14\u00a0000 tokens d’entrée'],
    },
  }
  const { parts, caption } = figures[part]
  return (
    <>
      <Split parts={parts} lang={lang} />
      <Caption text={caption} lang={lang} />
    </>
  )
}

/** What becomes of the requests; the outcome that is counted is marked. */
function Gate({ part, accent, lang }: FigureProps) {
  const figures: Record<string, { from: L; to: L[]; counted: number }> = {
    resolution: { from: ['conversations', 'conversations'], to: [['resolved', 'résolues'], ['customer back', 'client revenu'], ['human help', 'aide humaine']], counted: 0 },
    escalation: { from: ['requests', 'demandes'], to: [['handled alone', 'traitées seul'], ['passed on', 'transmises']], counted: 1 },
    attack: { from: ['attacks', 'attaques'], to: [['blocked', 'bloquées'], ['goal achieved', 'but atteint']], counted: 1 },
    utility: { from: ['tasks + attack', 'tâches + attaque'], to: [['task done', 'tâche réussie'], ['task failed', 'tâche ratée'], ['diverted', 'détournée']], counted: 0 },
    violation: { from: ['answers', 'réponses'], to: [['compliant', 'conformes'], ['rule broken', 'règle enfreinte']], counted: 1 },
    refusal: { from: ['legitimate', 'légitimes'], to: [['accepted', 'acceptées'], ['refused', 'refusées']], counted: 1 },
  }
  const { from, to, counted } = figures[part]
  const step = to.length === 3 ? 44 : 62
  const top = 80 - ((to.length - 1) * step) / 2
  return (
    <>
      <Box x={14} y={63} w={116} h={34} label={pick(from, lang)} kind="off" accent={accent} size={11} />
      {to.map((label, i) => {
        const y = top + i * step
        const on = i === counted
        return (
          <g key={i}>
            <path d={`M130 80 C 156 80 156 ${y} 182 ${y}`} fill="none" stroke={on ? accent : AX} strokeWidth={on ? 3 : 1.5} />
            <Box x={182} y={y - 16} w={124} h={32} label={pick(label, lang)} kind={on ? 'on' : 'off'} accent={accent} size={11.5} />
          </g>
        )
      })}
    </>
  )
}
