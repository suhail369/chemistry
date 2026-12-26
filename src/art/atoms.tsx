import type { ReactNode } from 'react'
import { Frame, INK, PAPER, range } from './frame'

/** A plus, a plain one and a minus. Each has its own sign and its own colour, so colour is never the only difference. */
const COLOUR = { p: '#d63d2e', n: '#c9bd9c', e: '#2f74c9' } as const
type Kind = keyof typeof COLOUR

export function Bit({ kind, x, y, r }: { kind: Kind; x: number; y: number; r: number }) {
  const s = r * 0.52
  return (
    <g className="atom-bit">
      <circle cx={x} cy={y} r={r} fill={COLOUR[kind]} stroke={kind === 'n' ? '#6e6549' : PAPER} strokeWidth={Math.max(1.4, r * 0.14)} />
      {kind !== 'n' && <path d={`M${x - s} ${y}h${s * 2}${kind === 'p' ? `M${x} ${y - s}v${s * 2}` : ''}`} stroke={PAPER} strokeWidth={Math.max(1.8, r * 0.26)} strokeLinecap="round" />}
    </g>
  )
}

const TURN = 2.39996
const Cloud = ({ r = 118 }: { r?: number }) => <><circle cx="160" cy="120" r={r} fill="#8fd0e6" opacity=".28" /><circle cx="160" cy="120" r={r * 0.82} fill="#8fd0e6" opacity=".3" /><circle cx="160" cy="120" r={r * 0.6} fill="#8fd0e6" opacity=".28" /></>

/** Protons and neutrons mixed in the middle, electrons here and there in a soft cloud. No rings: nothing circles. A part left out is not drawn at all. */
export function AtomParts({ p = 0, n = 0, e = 0 }: { p?: number; n?: number; e?: number }) {
  const inside = p + n
  const size = inside > 28 ? 7.6 : inside > 16 ? 9 : inside > 8 ? 11 : 13
  let left = p
  const nucleus: Kind[] = range(inside).map((i) => {
    // Spreads the protons evenly among the neutrons.
    const take = left > 0 && Math.round(((i + 1) * p) / inside) > p - left
    if (take) left--
    return take ? 'p' : 'n'
  })
  const small = e > 12 ? 8.5 : 10
  return (
    <>
      <Cloud />
      {nucleus.map((kind, i) => {
        const r = inside === 1 ? 0 : size * 1.02 * Math.sqrt(i + 0.45), a = i * TURN
        return <Bit key={`${kind}${i}`} kind={kind} x={160 + r * Math.cos(a)} y={120 + r * Math.sin(a)} r={size * 0.92} />
      })}
      {range(e).map((i) => { const r = [82, 101, 68][i % 3], a = i * TURN + 0.6; return <Bit key={`e${i}`} kind="e" x={160 + r * Math.cos(a)} y={120 + r * Math.sin(a)} r={small} /> })}
    </>
  )
}

const DEEP = '#0a3832'
const Scene = ({ children, sky = DEEP }: { children: ReactNode; sky?: string }) => <Frame sky={sky} on>{children}</Frame>
const Arrow = ({ x, y, to }: { x: number; y: number; to: [number, number] }) => {
  const a = Math.atan2(to[1] - y, to[0] - x), h = (t: number) => `${to[0] - 20 * Math.cos(a + t)} ${to[1] - 20 * Math.sin(a + t)}`
  return <path d={`M${x} ${y}L${to[0]} ${to[1]}M${h(0.55)}L${to[0]} ${to[1]}L${h(-0.55)}`} fill="none" stroke="#ffb92e" strokeWidth="8" strokeLinecap="round" strokeLinejoin="round" />
}

function Core({ point }: { point?: string }) {
  return (
    <Scene>
      <Cloud r={104} />
      <circle cx="160" cy="120" r="11" fill="#ffb92e" stroke={PAPER} strokeWidth="3" />
      {point === 'middle' && <Arrow x={60} y={34} to={[146, 108]} />}
      {point === 'edge' && <Arrow x={52} y={20} to={[86, 46]} />}
      {point === 'outside' && <Arrow x={96} y={222} to={[34, 206]} />}
    </Scene>
  )
}

const Pair = ({ kinds, gap = 58, pulling }: { kinds: [Kind, Kind]; gap?: number; pulling?: boolean }) => (
  <Scene>
    {pulling && <path d="M108 70q52-34 104 0M108 170q52 34 104 0" fill="none" stroke="#ffb92e" strokeWidth="6" strokeLinecap="round" />}
    <Bit kind={kinds[0]} x={160 - gap} y={120} r={42} /><Bit kind={kinds[1]} x={160 + gap} y={120} r={42} />
  </Scene>
)

/** A beam that tips to the side with more. */
function Scale({ p, e }: { p: number; e: number }) {
  const tilt = Math.max(-14, Math.min(14, (e - p) * 7))
  const y = (side: number) => side * 100 * Math.sin((tilt * Math.PI) / 180)
  const Pan = ({ x, at, kind, count }: { x: number; at: number; kind: Kind; count: number }) => (
    <g>
      <path d={`M${x} ${at}l-40 62h80z`} fill="none" stroke={PAPER} strokeWidth="3" strokeLinejoin="round" />
      <path d={`M${x - 46} ${at + 62}h92q-8 24-46 24t-46-24z`} fill="#ffb92e" stroke={INK} strokeWidth="4" strokeLinejoin="round" />
      {range(count).map((i) => <Bit key={i} kind={kind} x={x + (i % 3 - (Math.min(count - Math.floor(i / 3) * 3, 3) - 1) / 2) * 25} y={at + 49 - Math.floor(i / 3) * 23} r={11.5} />)}
    </g>
  )
  return (
    <Scene>
      <path d="M154 66h12v138h-12z" fill="#b5673a" stroke={INK} strokeWidth="4" /><path d="M110 204h100v14H110z" fill="#b5673a" stroke={INK} strokeWidth="4" strokeLinejoin="round" />
      <path d={`M60 ${66 + y(-1)}L260 ${66 + y(1)}`} stroke={PAPER} strokeWidth="9" strokeLinecap="round" /><circle cx="160" cy="66" r="10" fill="#ffb92e" stroke={INK} strokeWidth="4" />
      <Pan x={60} at={66 + y(-1)} kind="p" count={p} /><Pan x={260} at={66 + y(1)} kind="e" count={e} />
    </Scene>
  )
}

const ink = { stroke: INK, strokeWidth: 5, strokeLinejoin: 'round', strokeLinecap: 'round' } as const
const Stadium = ({ children }: { children?: ReactNode }) => (
  <Scene sky="#bfe0ee">
    <path d="M0 176h320v64H0z" fill="#8fbf7a" />
    <ellipse cx="160" cy="140" rx="146" ry="82" fill="#8b98a5" {...ink} /><ellipse cx="160" cy="132" rx="122" ry="62" fill="#5d73b3" {...ink} />
    {range(22).map((i) => { const a = (i / 22) * Math.PI * 2; return <path key={i} d={`M${160 + 121 * Math.cos(a)} ${132 + 61 * Math.sin(a)}L${160 + 88 * Math.cos(a)} ${130 + 40 * Math.sin(a)}`} stroke="#fdf8ec" strokeWidth="2.5" opacity=".7" /> })}
    <ellipse cx="160" cy="130" rx="86" ry="38" fill="#3b9c4f" {...ink} strokeWidth={4} /><path d="M160 92v76" stroke={PAPER} strokeWidth="3" /><ellipse cx="160" cy="130" rx="20" ry="10" fill="none" stroke={PAPER} strokeWidth="3" />
    {[24, 296].map((x) => <g key={x}><path d={`M${x} 176V36`} {...ink} /><rect x={x - 17} y="22" width="34" height="20" rx="4" fill="#fff0c4" {...ink} strokeWidth={4} /></g>)}
    {children}
  </Scene>
)
const Berry = ({ x, y, r }: { x: number; y: number; r: number }) => <g><circle cx={x} cy={y} r={r} fill="#4a5fb5" stroke={INK} strokeWidth={Math.max(2, r * 0.09)} /><path d={`M${x} ${y - r * 0.52}l${r * 0.14} ${r * 0.24} ${r * 0.28}-${r * 0.02}-${r * 0.18} ${r * 0.22} ${r * 0.1} ${r * 0.26}-${r * 0.34}-${r * 0.12}-${r * 0.34} ${r * 0.12} ${r * 0.1}-${r * 0.26}-${r * 0.18}-${r * 0.22} ${r * 0.28} ${r * 0.02}z`} fill="#2c3a7c" /></g>

const SIZES: Record<string, () => ReactNode> = {
  stadium: () => <Stadium />,
  both: () => <Stadium><circle cx="160" cy="130" r="2.2" fill="#2c3a7c" /><path d="M163 127L222 74" stroke="#ffb92e" strokeWidth="5" strokeLinecap="round" /><circle cx="248" cy="52" r="42" fill={PAPER} stroke="#ffb92e" strokeWidth="6" /><Berry x={248} y={52} r={24} /></Stadium>,
  berry: () => <Scene sky="#f4e3bd"><ellipse cx="160" cy="186" rx="60" ry="9" fill="#d9c391" /><Berry x={160} y={132} r={52} /></Scene>,
  ball: () => <Scene sky="#cfe6c4"><ellipse cx="160" cy="204" rx="80" ry="10" fill="#8fbf7a" /><circle cx="160" cy="124" r="78" fill={PAPER} {...ink} /><path d="M160 92l30 22-11 36h-38l-11-36z" fill={INK} /><path d="M160 92V48M190 114l42-13M179 150l26 35M141 150l-26 35M130 114l-42-13" {...ink} fill="none" /></Scene>,
  bus: () => <Scene sky="#bfe0ee"><path d="M0 190h320v50H0z" fill="#6f7a86" /><path d="M24 70q0-14 14-14h232q24 0 26 26l4 104H24z" fill="#d63d2e" {...ink} />{[44, 98, 152, 206].map((x) => <rect key={x} x={x} y="76" width="42" height="40" rx="5" fill="#dff1f8" {...ink} strokeWidth={4} />)}<path d="M260 76h24l4 62h-28z" fill="#dff1f8" {...ink} strokeWidth={4} />{[84, 236].map((x) => <g key={x}><circle cx={x} cy="190" r="25" fill={INK} /><circle cx={x} cy="190" r="10" fill="#c9cfd8" /></g>)}</Scene>,
  cup: () => <Scene sky="#f4e3bd"><ellipse cx="156" cy="206" rx="80" ry="10" fill="#d9c391" /><path d="M212 98q50-6 46 32t-56 36" fill="none" {...ink} strokeWidth={16} /><path d="M212 98q50-6 46 32t-56 36" fill="none" stroke="#3b9c4f" strokeWidth="8" /><path d="M92 74h124l-12 120q-2 12-14 12h-72q-12 0-14-12z" fill="#3b9c4f" {...ink} /><ellipse cx="154" cy="74" rx="62" ry="13" fill="#25663a" {...ink} strokeWidth={4} /></Scene>,
}

/** Drawings that are described by their name, such as "atom:6,7,-" for 6 protons, 7 neutrons and nothing said about electrons. Null when there is no such drawing. */
export function atomArt(name: string): ReactNode {
  const [kind, rest = ''] = name.split(':')
  const counts = rest.split(',').map((c) => (c === '-' ? undefined : Number(c)))
  switch (kind) {
    case 'atom': return counts.length === 3 && !counts.some(Number.isNaN) ? <Scene><AtomParts p={counts[0]} n={counts[1]} e={counts[2]} /></Scene> : null
    case 'scale': return counts.length === 2 && counts.every((c) => c !== undefined && c >= 0) ? <Scale p={counts[0]!} e={counts[1]!} /> : null
    case 'core': return ['', 'middle', 'edge', 'outside'].includes(rest) ? <Core point={rest} /> : null
    case 'part': return rest in COLOUR ? <Scene><Bit kind={rest as Kind} x={160} y={120} r={68} /></Scene> : null
    case 'pair': return /^[pne]{2}$/.test(rest) ? <Pair kinds={[...rest] as [Kind, Kind]} /> : null
    case 'pull': return rest === 'apart' ? <Pair kinds={['p', 'e']} gap={104} /> : rest === 'together' ? <Pair kinds={['p', 'e']} gap={44} pulling /> : null
    case 'size': return SIZES[rest]?.() ?? null
    default: return null
  }
}

const wall = { stroke: INK, strokeWidth: 5, strokeLinejoin: 'round', strokeLinecap: 'round' } as const
const at = (ready: number, n: number) => (ready >= n ? 'is-ready' : 'not-ready')
const Jar = ({ x, kind }: { x: number; kind: Kind }) => <g><path d={`M${x} 78h50v52q0 8-8 8h-34q-8 0-8-8z`} fill="#dff1f8" {...wall} strokeWidth={4} /><path d={`M${x - 3} 66h56v12h-56z`} fill="#b5673a" {...wall} strokeWidth={4} />{[[14, 124], [36, 124], [25, 105]].map(([dx, y]) => <Bit key={dx} kind={kind} x={x + dx} y={y} r={10} />)}</g>

/** The empty workshop gets one more thing with every task. */
export const AtomWorkshop = ({ ready }: { ready: number }) => (
  <svg viewBox="0 0 640 300" preserveAspectRatio="xMidYMid slice" className="shop" aria-hidden="true" focusable="false">
    <rect width="640" height="300" fill="#f0dfb8" /><path d="M0 236h640v64H0z" fill="#a9744a" {...wall} />
    <path d="M36 138h210v11H36z" fill="#8a5a3a" {...wall} />
    <g className={at(ready, 1)}><Jar x={48} kind="p" /></g><g className={at(ready, 3)}><Jar x={114} kind="n" /></g><g className={at(ready, 6)}><Jar x={180} kind="p" /></g>
    <g className={at(ready, 2)}><rect x="282" y="42" width="98" height="106" rx="4" fill={DEEP} {...wall} /><circle cx="331" cy="95" r="37" fill="#8fd0e6" opacity=".7" /><circle cx="331" cy="95" r="6" fill="#ffb92e" /></g>
    <path d="M70 196h390v16H70z" fill="#b5673a" {...wall} /><path d="M92 212v58M438 212v58" {...wall} strokeWidth={14} /><path d="M92 212v58M438 212v58" stroke="#8a5a3a" strokeWidth="6" />
    <g className={at(ready, 4)}>{[104, 152].map((x) => <g key={x}><rect x={x} y="162" width="42" height="34" fill="#d9a55b" {...wall} strokeWidth={4} /><path d={`M${x} 173h42`} {...wall} strokeWidth={3} /></g>)}</g>
    <g className={at(ready, 5)}><path d="M232 196h44M254 196v-30l22-16" fill="none" {...wall} strokeWidth={7} /><circle cx="284" cy="146" r="16" fill="#dff1f8" {...wall} /></g>
    <g className={at(ready, 7)}><path d="M382 196v-16h40v16z" fill="#5d73b3" {...wall} strokeWidth={4} /><path d="M402 180v-34M386 146h32" {...wall} /><path d="M386 146l-16 24M418 146l16 24" {...wall} strokeWidth={3} /></g>
    <g className={at(ready, 8)}><circle cx="334" cy="166" r="28" fill="#8fd0e6" opacity=".85" stroke={INK} strokeWidth="4" />{range(8).map((i) => <Bit key={i} kind={i % 2 ? 'n' : 'p'} x={334 + 5.2 * Math.sqrt(i + 0.45) * Math.cos(i * TURN)} y={166 + 5.2 * Math.sqrt(i + 0.45) * Math.sin(i * TURN)} r={4.6} />)}</g>
    <path d="M492 236V84q0-10 10-10h96q10 0 10 10v152z" fill="#2b7468" {...wall} /><circle cx="590" cy="166" r="6" fill="#ffb92e" stroke={INK} strokeWidth="3" />
    <g className={at(ready, 8)}><rect x="514" y="100" width="72" height="36" rx="6" fill={PAPER} {...wall} strokeWidth={4} /><text x="550" y="125" textAnchor="middle" fontSize="21" fontWeight="800" fill="#d63d2e">OPEN</text></g>
  </svg>
)

/** Eight doors, and one more atom delivered with every task. */
export const AtomDelivery = ({ ready }: { ready: number }) => {
  const walls = ['#b5673a', '#5d73b3', '#3b8f5a', '#8f3f4f']
  return (
    <svg viewBox="0 0 640 300" preserveAspectRatio="xMidYMid slice" className="shop" aria-hidden="true" focusable="false">
      <rect width="640" height="300" fill="#bfe0ee" /><path d="M0 232h640v68H0z" fill="#6f7a86" {...wall} /><path d="M20 268h50M130 268h50M240 268h50M350 268h50M460 268h50M570 268h50" stroke={PAPER} strokeWidth="5" />
      {walls.map((fill, i) => { const x = 16 + i * 112; return (
        <g key={x}>
          <path d={`M${x} 232V92h100v140z`} fill={fill} {...wall} /><path d={`M${x - 8} 92l58-46 58 46z`} fill="#475a55" {...wall} />
          {[0, 1].map((j) => <path key={j} d={`M${x + 10 + j * 44} 232v-54h36v54z`} fill="#3a2744" {...wall} strokeWidth={4} />)}
          <path d={`M${x + 28} 106h44v38h-44z`} fill="#dff1f8" {...wall} strokeWidth={4} />
          {[0, 1].map((j) => <g key={j} className={at(ready, i * 2 + j + 1)}><circle cx={x + 28 + j * 44} cy="216" r="16" fill="#8fd0e6" stroke={INK} strokeWidth="3.5" /><Bit kind="p" x={x + 28 + j * 44} y={216} r={5} /><Bit kind="e" x={x + 37 + j * 44} y={208} r={4} /></g>)}
        </g>
      ) })}
      <path d="M478 250V166q0-10 10-10h78l44 46q6 6 6 14v34z" fill="#ffb92e" {...wall} /><path d="M560 168l32 36h-32z" fill="#dff1f8" {...wall} strokeWidth={4} /><circle cx="520" cy="200" r="22" fill="#8fd0e6" stroke={INK} strokeWidth="4" /><Bit kind="p" x={516} y={200} r={6} /><Bit kind="n" x={526} y={203} r={6} />
      {[508, 588].map((x) => <g key={x}><circle cx={x} cy="252" r="18" fill={INK} /><circle cx={x} cy="252" r="7" fill="#c9cfd8" /></g>)}
    </svg>
  )
}
