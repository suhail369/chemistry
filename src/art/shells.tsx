import type { ReactNode } from 'react'
import { ELEMENTS } from '../content'
import { shellsFor } from '../tasks/shells'
import { Bit } from './atoms'
import { Frame, INK, PAPER, range } from './frame'

const GOLD = '#ffb92e', DEEP = '#0a3832'
/** Lighter and darker in turn, so each band can be told from the next. */
export const BANDS = ['#5fa9c4', '#3b8199', '#5fa9c4', '#3b8199']

/** Where electrons sit along a band, in degrees. They spread out from the top. */
export function spread(count: number, shell: number): number[] {
  const step = Math.min(shell === 1 ? 70 : 19, count > 1 ? 150 / (count - 1) : 0)
  return range(count).map((i) => 90 + ((count - 1) / 2 - i) * step)
}
const onto = (cx: number, cy: number, rx: number, ry: number, degrees: number) => ({ x: cx + rx * Math.cos((degrees * Math.PI) / 180), y: cy - ry * Math.sin((degrees * Math.PI) / 180) })
const half = (cx: number, cy: number, rx: number, ry: number) => `M${cx - rx} ${cy}A${rx} ${ry} 0 0 1 ${cx + rx} ${cy}z`

type Mark = 'outer' | 'space' | null

/** Half of the atom, with each shell as a soft wide band around the middle. A map, not a photo: nothing circles. */
function Shells({ counts, mark }: { counts: number[]; mark: Mark }) {
  const n = counts.length, cx = 160, cy = 222
  const wide = [78, 62, 41, 31][n - 1], tall = [84, 74, 56, 43][n - 1], core = n > 2 ? 26 : 32
  const r = [16, 13, 11.5, 9.5][n - 1]
  return (
    <>
      {range(n).reverse().map((i) => {
        const last = i === n - 1
        return <path key={i} d={half(cx, cy, core + wide * (i + 1), core + tall * (i + 1))} fill={mark && last ? '#8a6a1f' : BANDS[i]} stroke={mark && last ? GOLD : DEEP} strokeWidth={mark && last ? 5 : 3} />
      })}
      <path d={half(cx, cy, core, core)} fill={GOLD} stroke={PAPER} strokeWidth="3" />
      <path d={`M${cx - 8} ${cy - 11}h16M${cx} ${cy - 19}v16`} stroke={INK} strokeWidth="4" strokeLinecap="round" />
      {counts.map((count, i) => {
        const last = i === n - 1, places = spread(mark === 'space' && last ? count + 1 : count, i + 1)
        return places.map((a, j) => {
          const { x, y } = onto(cx, cy, core + wide * (i + 0.5), core + tall * (i + 0.5), a)
          return j < count
            ? <g key={`${i}-${j}`} opacity={mark && !last ? 0.5 : 1}><Bit kind="e" x={x} y={y} r={r} /></g>
            : <circle key="space" cx={x} cy={y} r={r} fill="none" stroke={PAPER} strokeWidth="3" strokeDasharray="5 4" />
        })
      })}
    </>
  )
}

/** The table, with one row lit and pointed at. */
const Row = ({ row }: { row: number }) => (
  <Frame sky={DEEP} on>
    {ELEMENTS.filter((e) => e.row <= 7).map((e) => <rect key={e.number} x={36 + (e.col - 1) * 15.2} y={32 + (e.row - 1) * 26} width="13" height="22" rx="3" fill={e.row === row ? GOLD : '#2b7468'} />)}
    <text x="20" y={49 + (row - 1) * 26} textAnchor="middle" fontSize="22" fontWeight="800" fill={PAPER}>{row}</text>
  </Frame>
)

/** "shells:2,8,1" draws them all, "outer:" lights the outside one, "space:" also shows the empty place, "row:3" lights a row. */
export function shellArt(name: string): ReactNode {
  const [kind, rest = ''] = name.split(':')
  if (kind === 'row') return /^[1-7]$/.test(rest) ? <Row row={Number(rest)} /> : null
  if (!['shells', 'outer', 'space'].includes(kind) || !/^\d(,\d){0,3}$/.test(rest)) return null
  return <Frame sky={DEEP} on><Shells counts={rest.split(',').map(Number)} mark={kind === 'shells' ? null : (kind as Mark)} /></Frame>
}

const wall = { stroke: INK, strokeWidth: 5, strokeLinejoin: 'round', strokeLinecap: 'round' } as const
const at = (ready: number, n: number) => (ready >= n ? 'is-ready' : 'not-ready')
/** A small half atom, for the story pictures. */
function Mini({ x, y, electrons, size = 1 }: { x: number; y: number; electrons: number; size?: number }) {
  const shells = shellsFor(electrons)
  return (
    <g transform={`translate(${x} ${y}) scale(${size})`}>
      {range(shells.length).reverse().map((i) => <path key={i} d={half(0, 0, 9 + 11 * (i + 1), 9 + 11 * (i + 1))} fill={BANDS[i]} stroke={INK} strokeWidth="2" />)}
      <path d={half(0, 0, 9, 9)} fill={GOLD} stroke={INK} strokeWidth="2" />
      {shells.flatMap((count, i) => spread(count, i + 1).map((a, j) => { const p = onto(0, 0, 9 + 11 * (i + 0.5), 9 + 11 * (i + 0.5), a); return <circle key={`${i}-${j}`} cx={p.x} cy={p.y} r="3" fill="#2f74c9" stroke={PAPER} strokeWidth="1" /> }))}
    </g>
  )
}

/** Eight open boxes on two shelves. Each task fills one. */
export const ShellBoxes = ({ ready }: { ready: number }) => (
  <svg viewBox="0 0 640 300" preserveAspectRatio="xMidYMid slice" className="shop" aria-hidden="true" focusable="false">
    <rect width="640" height="300" fill="#cfe0c4" /><path d="M0 268h640v32H0z" fill="#8a5a3a" {...wall} />
    <path d="M30 20v248M610 20v248" {...wall} strokeWidth={14} /><path d="M30 20v248M610 20v248" stroke="#b5673a" strokeWidth="6" />
    {[4, 6, 7, 10, 12, 13, 18, 20].map((electrons, i) => {
      const x = 104 + (i % 4) * 144, y = i < 4 ? 126 : 246
      return (
        <g key={electrons}>
          <g className={at(ready, i + 1)}><Mini x={x} y={y - 34} electrons={electrons} size={1.02} /></g>
          <path d={`M${x - 56} ${y - 36}h112l-6 36H${x - 50}z`} fill="#d9a55b" {...wall} strokeWidth={4} /><path d={`M${x - 14} ${y - 36}h28v14h-28z`} fill="#f0dfb8" {...wall} strokeWidth={3} />
        </g>
      )
    })}
    <path d="M18 126h604v13H18z" fill="#b5673a" {...wall} /><path d="M18 246h604v13H18z" fill="#b5673a" {...wall} />
  </svg>
)

/** A long order pinned to the wall. Each task ticks a line and puts one atom on the counter. */
export const BigOrder = ({ ready }: { ready: number }) => (
  <svg viewBox="0 0 640 300" preserveAspectRatio="xMidYMid slice" className="shop" aria-hidden="true" focusable="false">
    <rect width="640" height="300" fill="#f0c9a8" /><path d="M0 232h640v68H0z" fill="#8f3f4f" {...wall} /><path d="M0 232h640v16H0z" fill="#b5673a" {...wall} />
    <path d="M36 22h176v196H36z" fill={PAPER} {...wall} /><path d="M94 10h60v24H94z" fill="#8b98a5" {...wall} strokeWidth={4} />
    {range(8).map((i) => (
      <g key={i}>
        <rect x="52" y={46 + i * 20.5} width="14" height="14" rx="3" fill="none" stroke={INK} strokeWidth="3" /><path d={`M80 ${53 + i * 20.5}h${[104, 82, 110, 74, 96, 108, 70, 100][i]}`} stroke="#b9ab88" strokeWidth="6" strokeLinecap="round" />
        <path className={at(ready, i + 1)} d={`M54 ${52 + i * 20.5}l5 6 11-13`} fill="none" stroke="#25663a" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
      </g>
    ))}
    <path d="M246 126h362v12H246z" fill="#b5673a" {...wall} />
    {[3, 11, 19, 9, 17, 2, 10, 18].map((electrons, i) => <g key={electrons} className={at(ready, i + 1)}><Mini x={296 + (i % 4) * 88} y={i < 4 ? 123 : 229} electrons={electrons} size={0.78} /></g>)}
    <path d="M260 40h334" stroke={INK} strokeWidth="4" />{range(9).map((i) => <path key={i} d={`M${268 + i * 38} 40h26l-13 24z`} fill={['#d63d2e', '#2f74c9', GOLD][i % 3]} stroke={INK} strokeWidth="3" strokeLinejoin="round" />)}
  </svg>
)
