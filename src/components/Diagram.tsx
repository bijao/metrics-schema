import type { CSSProperties, ReactNode } from 'react'
import { t, useLang } from '../i18n'
import type { Lang, VizType } from '../types'
import { GENAI_FIGURES } from './GenaiDiagram'
import { AX, INK, MUT, OFF, OFF_TEXT, OFS, RED } from './palette'

interface DiagramProps {
  type: VizType
  accent: string
  className?: string
  style?: CSSProperties
}

/** An illustrative figure for a metric, drawn on a 320×160 canvas. Its labels
 *  follow the active language. */
export function Diagram({ type, accent, className, style }: DiagramProps) {
  const { lang } = useLang()
  const soft = accent + '22'
  const softer = accent + '14'

  return (
    <svg
      viewBox="0 0 320 160"
      width="100%"
      className={className}
      style={{ display: 'block', height: 'auto', overflow: 'visible', ...style }}
      fontFamily="'IBM Plex Sans', sans-serif"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      {renderBody(type, accent, soft, softer, lang)}
    </svg>
  )
}

function renderBody(
  type: VizType,
  accent: string,
  soft: string,
  softer: string,
  lang: Lang,
): ReactNode {
  if (type[0] === 'c' && type[1] === 'm') return <ConfusionMatrix type={type} accent={accent} lang={lang} />
  if (type === 'roc' || type === 'pr') return <Curve type={type} accent={accent} soft={soft} lang={lang} />
  if (type === 'prob') return <ProbabilityBars accent={accent} lang={lang} />
  if (type === 'residual') return <Residual accent={accent} lang={lang} />
  if (type === 'clusters') return <Clusters accent={accent} softer={softer} lang={lang} />
  if (type === 'rank') return <RankedList accent={accent} lang={lang} />
  if (type === 'distros') return <Distros accent={accent} soft={soft} lang={lang} />
  if (type === 'scatter') return <Scatter accent={accent} lang={lang} />
  if (type === 'pval') return <PValue lang={lang} />
  if (type === 'ci') return <ConfidenceInterval accent={accent} lang={lang} />
  if (type.startsWith('trials:')) return <Trials rule={type.slice(7)} accent={accent} lang={lang} />
  if (type === 'horizon') return <Horizon accent={accent} lang={lang} />
  if (type === 'faults') return <Faults accent={accent} lang={lang} />
  const [figure, ...part] = type.split(':')
  const Figure = GENAI_FIGURES[figure]
  return Figure ? <Figure part={part.join(':')} accent={accent} lang={lang} /> : null
}

function ConfusionMatrix({ type, accent, lang }: { type: string; accent: string; lang: Lang }) {
  const hl = type.slice(3).split(',')
  const cells: Array<[string, number, number]> = [
    ['TP', 90, 44],
    ['FN', 166, 44],
    ['FP', 90, 102],
    ['TN', 166, 102],
  ]
  return (
    <>
      <text x={160} y={20} textAnchor="middle" fontSize={12} fill={MUT}>{t('figPredicted', lang)}</text>
      <text x={58} y={82} textAnchor="middle" fontSize={12} fill={MUT} transform="rotate(-90 58 82)">{t('figActual', lang)}</text>
      <text x={122} y={38} textAnchor="middle" fontSize={13} fill="#a99d87">+</text>
      <text x={198} y={38} textAnchor="middle" fontSize={13} fill="#a99d87">−</text>
      <text x={80} y={73} textAnchor="middle" fontSize={13} fill="#a99d87">+</text>
      <text x={80} y={131} textAnchor="middle" fontSize={13} fill="#a99d87">−</text>
      {cells.map(([label, x, y]) => {
        const on = hl.indexOf(label) >= 0
        return (
          <g key={label}>
            <rect x={x} y={y} width={64} height={48} rx={8} fill={on ? accent : OFF} stroke={on ? accent : OFS} strokeWidth={1.5} />
            <text x={x + 32} y={y + 30} textAnchor="middle" fontFamily="'IBM Plex Mono', monospace" fontSize={16} fontWeight={600} fill={on ? '#fff' : OFF_TEXT}>{label}</text>
          </g>
        )
      })}
    </>
  )
}

function Curve({ type, accent, soft, lang }: { type: 'roc' | 'pr'; accent: string; soft: string; lang: Lang }) {
  return (
    <>
      <line x1={54} y1={26} x2={54} y2={132} stroke={AX} strokeWidth={1.5} />
      <line x1={54} y1={132} x2={290} y2={132} stroke={AX} strokeWidth={1.5} />
      {type === 'roc' ? (
        <>
          <line x1={54} y1={132} x2={290} y2={26} stroke={AX} strokeWidth={1.3} strokeDasharray="4 4" />
          <path d="M54 132 C 96 66 150 40 290 26 L290 132 Z" fill={soft} />
          <path d="M54 132 C 96 66 150 40 290 26" fill="none" stroke={accent} strokeWidth={2.5} />
          <text x={172} y={152} textAnchor="middle" fontSize={11} fill={MUT}>{t('figFpr', lang)}</text>
          <text x={28} y={80} textAnchor="middle" fontSize={11} fill={MUT} transform="rotate(-90 28 80)">{t('figTpr', lang)}</text>
          <text x={150} y={66} fontSize={13} fill={accent} fontWeight={600} fontFamily="'IBM Plex Mono', monospace">AUC</text>
        </>
      ) : (
        <>
          <path d="M54 34 C 150 40 210 96 290 126 L290 132 L54 132 Z" fill={soft} />
          <path d="M54 34 C 150 40 210 96 290 126" fill="none" stroke={accent} strokeWidth={2.5} />
          <text x={172} y={152} textAnchor="middle" fontSize={11} fill={MUT}>{t('figRecall', lang)}</text>
          <text x={28} y={80} textAnchor="middle" fontSize={11} fill={MUT} transform="rotate(-90 28 80)">{t('figPrecision', lang)}</text>
        </>
      )}
    </>
  )
}

function ProbabilityBars({ accent, lang }: { accent: string; lang: Lang }) {
  const bars: Array<[number, number]> = [
    [0.85, 1],
    [0.6, 1],
    [0.92, 1],
    [0.72, 0],
    [0.5, 1],
    [0.9, 1],
  ]
  return (
    <>
      <line x1={54} y1={132} x2={294} y2={132} stroke={AX} strokeWidth={1.5} />
      <line x1={54} y1={82} x2={294} y2={82} stroke={AX} strokeWidth={1} strokeDasharray="3 4" />
      {bars.map(([v, positive], i) => {
        const x = 66 + i * 38
        const barH = v * 100
        return <rect key={i} x={x} y={132 - barH} width={26} height={barH} rx={4} fill={positive ? accent : RED} />
      })}
      <text x={174} y={152} textAnchor="middle" fontSize={11} fill={MUT}>{t('figProb', lang)}</text>
    </>
  )
}

function Residual({ accent, lang }: { accent: string; lang: Lang }) {
  // Observed points around the regression line, each joined to its prediction.
  const pts: Array<[number, number]> = [
    [72, 114], [100, 118], [128, 94], [156, 101], [184, 76], [212, 86], [240, 60], [268, 66],
  ]
  const lineY = (x: number) => 124 - ((x - 62) * 72) / 226
  return (
    <>
      <line x1={50} y1={24} x2={50} y2={134} stroke={AX} strokeWidth={1.5} />
      <line x1={50} y1={134} x2={300} y2={134} stroke={AX} strokeWidth={1.5} />
      <path d="M62 124 L288 52" fill="none" stroke={accent} strokeWidth={2} opacity={0.4} />
      {pts.map(([x, y], i) => (
        <g key={i}>
          <line x1={x} y1={y} x2={x} y2={lineY(x)} stroke={RED} strokeWidth={1.4} opacity={0.7} />
          <circle cx={x} cy={y} r={4.5} fill={accent} />
        </g>
      ))}
      <text x={175} y={152} textAnchor="middle" fontSize={11} fill={MUT}>{t('figResidual', lang)}</text>
    </>
  )
}

function Clusters({ accent, softer, lang }: { accent: string; softer: string; lang: Lang }) {
  const halos: Array<[number, number]> = [
    [95, 68],
    [212, 64],
    [147, 126],
  ]
  const groups: Array<Array<[number, number]>> = [
    [[80, 58], [102, 50], [92, 74], [112, 66], [84, 84], [106, 86]],
    [[196, 52], [218, 46], [206, 70], [228, 62], [200, 84], [222, 82]],
    [[130, 118], [152, 110], [142, 132], [164, 124], [136, 140], [160, 140]],
  ]
  return (
    <>
      <g transform="translate(40 -12) scale(0.88)">
        {halos.map(([cx, cy], i) => (
          <ellipse key={i} cx={cx} cy={cy} rx={34} ry={30} fill={softer} />
        ))}
        {groups.map((grp, gi) =>
          grp.map(([cx, cy], pi) => (
            <circle
              key={`${gi}-${pi}`}
              cx={cx}
              cy={cy}
              r={5}
              fill={accent}
              opacity={gi === 1 ? 0.55 : gi === 2 ? 0.8 : 1}
            />
          )),
        )}
      </g>
      <text x={170} y={154} textAnchor="middle" fontSize={11} fill={MUT}>{t('figClusters', lang)}</text>
    </>
  )
}

function RankedList({ accent, lang }: { accent: string; lang: Lang }) {
  const rows = [1, 1, 0, 1, 0, 0]
  return (
    <>
      {rows.map((r, i) => {
        const y = 16 + i * 22
        return (
          <g key={i}>
            <text x={84} y={y + 13} textAnchor="end" fontSize={11} fontFamily="'IBM Plex Mono', monospace" fill={MUT}>{i + 1}</text>
            <rect x={96} y={y} width={158} height={16} rx={8} fill={r ? accent : OFF} stroke={r ? accent : OFS} strokeWidth={1.2} />
            {r ? <text x={106} y={y + 12} fontSize={11} fill="#fff">{t('figRelevant', lang)}</text> : null}
          </g>
        )
      })}
      <text x={254} y={152} textAnchor="end" fontSize={11} fill={MUT}>{t('figRanked', lang)}</text>
    </>
  )
}

function Distros({ accent, soft, lang }: { accent: string; soft: string; lang: Lang }) {
  const bell = (cx: number) =>
    `M ${cx - 64} 134 C ${cx - 34} 134 ${cx - 30} 52 ${cx} 52 C ${cx + 30} 52 ${cx + 34} 134 ${cx + 64} 134 Z`
  return (
    <>
      <line x1={40} y1={134} x2={300} y2={134} stroke={AX} strokeWidth={1.5} />
      <path d={bell(120)} fill={soft} stroke={accent} strokeWidth={2} />
      <path d={bell(210)} fill="none" stroke="#b8ab94" strokeWidth={2} strokeDasharray="5 4" />
      <line x1={120} y1={50} x2={210} y2={50} stroke={MUT} strokeWidth={1.2} strokeDasharray="3 3" />
      <text x={165} y={44} textAnchor="middle" fontSize={12} fill={MUT}>{t('figShift', lang)}</text>
      <text x={170} y={152} textAnchor="middle" fontSize={11} fill={MUT}>{t('figDistros', lang)}</text>
    </>
  )
}

function Scatter({ accent, lang }: { accent: string; lang: Lang }) {
  const pts: Array<[number, number]> = [
    [72, 120], [98, 110], [120, 106], [146, 92], [168, 84], [196, 70], [224, 60], [252, 46], [276, 44],
  ]
  return (
    <>
      <line x1={50} y1={24} x2={50} y2={134} stroke={AX} strokeWidth={1.5} />
      <line x1={50} y1={134} x2={300} y2={134} stroke={AX} strokeWidth={1.5} />
      <line x1={62} y1={124} x2={290} y2={40} stroke={accent} strokeWidth={2} opacity={0.35} />
      {pts.map(([cx, cy], i) => (
        <circle key={i} cx={cx} cy={cy} r={4.5} fill={accent} />
      ))}
      <text x={175} y={152} textAnchor="middle" fontSize={11} fill={MUT}>{t('figScatter', lang)}</text>
    </>
  )
}

function PValue({ lang }: { lang: Lang }) {
  return (
    <>
      <line x1={40} y1={132} x2={300} y2={132} stroke={AX} strokeWidth={1.5} />
      <path d="M 70 132 C 114 132 120 44 160 44 C 200 44 206 132 250 132 Z" fill={OFF} stroke={AX} strokeWidth={1.5} />
      <path d="M212.4 132 L212.4 103.5 C 222.0 119.3 233.3 132.0 250 132 Z" fill={RED} opacity={0.8} />
      <line x1={212.4} y1={40} x2={212.4} y2={138} stroke={RED} strokeWidth={1.3} strokeDasharray="4 3" />
      <text x={212.4} y={30} textAnchor="middle" fontSize={12} fill={RED}>{t('figObserved', lang)}</text>
      <text x={168} y={152} textAnchor="middle" fontSize={11} fill={MUT}>{t('figTail', lang)}</text>
    </>
  )
}

function ConfidenceInterval({ accent, lang }: { accent: string; lang: Lang }) {
  return (
    <>
      <line x1={40} y1={90} x2={300} y2={90} stroke={AX} strokeWidth={1.5} />
      {Array.from({ length: 6 }, (_, i) => {
        const x = 66 + i * 40
        return <line key={i} x1={x} y1={86} x2={x} y2={94} stroke={AX} strokeWidth={1} />
      })}
      <line x1={120} y1={90} x2={224} y2={90} stroke={accent} strokeWidth={3} />
      <line x1={120} y1={78} x2={120} y2={102} stroke={accent} strokeWidth={2.5} />
      <line x1={224} y1={78} x2={224} y2={102} stroke={accent} strokeWidth={2.5} />
      <circle cx={172} cy={90} r={7} fill={accent} />
      <text x={172} y={66} textAnchor="middle" fontSize={12} fill={INK} fontFamily="'IBM Plex Mono', monospace">{t('figEstimate', lang)}</text>
      <text x={172} y={124} textAnchor="middle" fontSize={11} fill={MUT}>{t('figCi', lang)}</text>
    </>
  )
}

/** Four tasks attempted four times, with 4, 3, 2 and 0 successes: the data of
 *  the worked examples. `any` and `all` mark the tasks that satisfy the rule. */
function Trials({ rule, accent, lang }: { rule: string; accent: string; lang: Lang }) {
  const tasks = ['1111', '1011', '0110', '0000']
  const caption = rule === 'any' ? 'figTrialsAny' : rule === 'all' ? 'figTrialsAll' : 'figTrialsRate'
  return (
    <>
      <text x={62} y={74} textAnchor="middle" fontSize={11} fill={MUT} transform="rotate(-90 62 74)">{t('figTasks', lang)}</text>
      {tasks.map((task, i) => {
        const y = 14 + i * 31
        const met = task.includes(rule === 'any' ? '1' : '1111')
        return (
          <g key={task}>
            {[...task].map((ok, j) => (
              <rect key={j} x={80 + j * 40} y={y} width={34} height={24} rx={6} fill={ok === '1' ? accent : OFF} stroke={ok === '1' ? accent : OFS} strokeWidth={1.2} />
            ))}
            {rule !== 'rate' && (
              <text x={262} y={y + 18} textAnchor="middle" fontSize={17} fontWeight={600} fill={met ? '#1f7a3d' : RED}>{met ? '✓' : '✗'}</text>
            )}
          </g>
        )
      })}
      <text x={170} y={154} textAnchor="middle" fontSize={11} fill={MUT}>{t(caption, lang)}</text>
    </>
  )
}

function Horizon({ accent, lang }: { accent: string; lang: Lang }) {
  // Success falls along a logistic curve and crosses 50% at x = 172.
  const curve = Array.from({ length: 48 }, (_, i) => {
    const x = 54 + i * 5
    return `${x} ${(132 - 100 / (1 + Math.exp((x - 172) / 26))).toFixed(1)}`
  }).join(' L ')
  return (
    <>
      <line x1={54} y1={22} x2={54} y2={132} stroke={AX} strokeWidth={1.5} />
      <line x1={54} y1={132} x2={294} y2={132} stroke={AX} strokeWidth={1.5} />
      <path d={`M ${curve}`} fill="none" stroke={accent} strokeWidth={2.5} />
      <path d="M54 82 L172 82 L172 132" fill="none" stroke={RED} strokeWidth={1.3} strokeDasharray="4 3" />
      <circle cx={172} cy={82} r={5} fill={RED} />
      <text x={182} y={78} fontSize={12} fill={RED}>{t('figHorizon', lang)}</text>
      <text x={48} y={86} textAnchor="end" fontSize={11} fill={RED}>50{lang === 'fr' ? '\u00a0' : ''}%</text>
      <text x={16} y={78} textAnchor="middle" fontSize={11} fill={MUT} transform="rotate(-90 16 78)">{t('figSuccess', lang)}</text>
      <text x={174} y={152} textAnchor="middle" fontSize={11} fill={MUT}>{t('figHorizonX', lang)}</text>
    </>
  )
}

function Faults({ accent, lang }: { accent: string; lang: Lang }) {
  const bars = [
    { label: 'figNormal', value: 0.72, y: 30, opacity: 0.45 },
    { label: 'figFaults', value: 0.54, y: 78, opacity: 1 },
  ] as const
  return (
    <>
      {bars.map(({ label, value, y, opacity }) => (
        <g key={label}>
          <text x={98} y={y + 21} textAnchor="end" fontSize={12} fill={INK}>{t(label, lang)}</text>
          <rect x={108} y={y} width={180} height={32} rx={6} fill={OFF} stroke={OFS} strokeWidth={1.2} />
          <rect x={108} y={y} width={180 * value} height={32} rx={6} fill={accent} opacity={opacity} />
          <text x={116} y={y + 21} fontSize={13} fontWeight={600} fill="#fff" fontFamily="'IBM Plex Mono', monospace">
            {lang === 'fr' ? String(value).replace('.', ',') : value}
          </text>
        </g>
      ))}
      <text x={170} y={142} textAnchor="middle" fontSize={11} fill={MUT}>{t('figFaultsCaption', lang)}</text>
    </>
  )
}
