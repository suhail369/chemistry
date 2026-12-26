import type { ReactNode } from 'react'
import { Frame, INK, PAPER, range, type SceneProps } from './frame'

/** Drawings for Pack 3, "Kitchen and bathroom". */

const ink = { stroke: INK, strokeWidth: 5, strokeLinejoin: 'round', strokeLinecap: 'round' } as const
const SILVER = '#c5cfd8', CHLORINE = '#c3d63a', SALT = '#fffdf6', PURPLE = '#8a4fc0', LEAF = '#3b9c4f'

/** Salt up close: sodium and chlorine take turns in every direction, which is why the grains are cubes. */
const SaltGrid = ({ x, y, added = [] }: { x: number; y: number; added?: number[] }) => (
  <g transform={`translate(${x} ${y})`}>
    {range(16).map((i) => {
      const c = i % 4, r = Math.floor(i / 4), sodium = (c + r) % 2 === 0
      return <circle key={i} cx={(c - 1.5) * 21} cy={(r - 1.5) * 21} r={sodium ? 8 : 11} fill={added.includes(i) ? PURPLE : sodium ? SILVER : CHLORINE} stroke={INK} strokeWidth="2.5" />
    })}
  </g>
)

const Salt = ({ on }: SceneProps) => (
  <Frame sky="#f2a65a" on={on}>
    <rect y="190" width="320" height="50" fill="#2f74c9" />
    <ellipse cx="104" cy="204" rx="88" ry="17" fill={PAPER} {...ink} strokeWidth={4} />
    <path d="M54 204q50-66 100 0z" fill={SALT} {...ink} strokeWidth={4} />
    {[[96, 128], [110, 142], [92, 150], [118, 160], [101, 168], [124, 134]].map(([x, y]) => <rect key={x} x={x} y={y} width="6" height="6" fill={SALT} stroke={INK} strokeWidth="1.5" transform={`rotate(${x} ${x} ${y})`} />)}
    <g transform="translate(76 74) rotate(140)">
      <path d="M-26 0h52l8 64a8 8 0 0 1-8 9h-52a8 8 0 0 1-8-9z" fill="#dff1f7" /><path d="M-24 14h48l6 50a7 7 0 0 1-7 7h-46a7 7 0 0 1-7-7z" fill={SALT} />
      <path d="M-26 0h52l8 64a8 8 0 0 1-8 9h-52a8 8 0 0 1-8-9z" fill="none" {...ink} />
      <path d="M-28 0v-10q0-20 28-20t28 20V0z" fill={SILVER} {...ink} /><path d="M-10-18v.1M0-22v.1M10-18v.1" stroke={INK} strokeWidth="6" strokeLinecap="round" />
    </g>
    <g className="zoom-lens">
      <path d="M142 176l46-32" stroke={INK} strokeWidth="3" strokeDasharray="6 7" />
      <circle cx="240" cy="108" r="62" fill={PAPER} stroke={INK} strokeWidth="6" /><SaltGrid x={240} y={108} />
    </g>
  </Frame>
)

const StreetLight = ({ on }: SceneProps) => (
  <Frame sky="#16233a" on={on}>
    {[[36, 34], [92, 62], [150, 26], [296, 48], [270, 96]].map(([x, y]) => <circle key={x} cx={x} cy={y} r="2.5" fill="#cfe3f2" />)}
    <path d="M0 116h46V84l34-24 34 24v32h30v90H0z" fill="#0e1828" /><path d="M20 136h22v26H20zM66 98h26v26H66z" fill="#2a3b57" />
    <rect y="200" width="320" height="40" fill="#2b3242" /><path d="M20 221h40M100 221h40M180 221h40M260 221h40" stroke="#6b7488" strokeWidth="6" strokeLinecap="round" />
    <g className="lamp-glow"><path d="M178 68l-62 134h176L230 68z" fill="#ffc23d" opacity=".34" /><ellipse cx="204" cy="203" rx="88" ry="12" fill="#ffc23d" opacity=".55" /><circle cx="204" cy="66" r="42" fill="#ffc23d" opacity=".35" /></g>
    <path d="M274 206V68q0-24-24-24h-24" fill="none" stroke={INK} strokeWidth="17" strokeLinecap="round" /><path d="M274 206V68q0-24-24-24h-24" fill="none" stroke="#7f8d9c" strokeWidth="8" strokeLinecap="round" />
    <path d="M178 66q0-28 26-28h26v28z" fill="#7f8d9c" {...ink} /><path d="M180 66h48q-4 16-24 16t-24-16z" fill="#4c566b" className="lamp-bulb" {...ink} />
    <rect x="262" y="194" width="24" height="16" rx="3" fill="#7f8d9c" {...ink} />
  </Frame>
)

/** The jar carries a warning sign, because the gas inside is poisonous. */
const GasJar = ({ on, gas, wisp, sky }: SceneProps & { gas: string; wisp: string; sky: string }) => (
  <Frame sky={sky} on={on}>
    <rect y="196" width="320" height="44" fill="#7d8f8a" />
    <rect x="122" y="20" width="76" height="28" rx="6" fill="#4a5664" {...ink} />
    <path d="M118 48h84v14q24 10 24 36v90a18 18 0 0 1-18 18h-96a18 18 0 0 1-18-18V98q0-26 24-36z" fill="#fff" />
    <path d="M118 48h84v14q24 10 24 36v90a18 18 0 0 1-18 18h-96a18 18 0 0 1-18-18V98q0-26 24-36z" fill={gas} {...ink} />
    <path d="M122 190c-12-26 14-34 4-62s8-30 4-50M160 90c-10-16 8-22 2-34M198 190c-14-28 14-36 2-64s4-26-2-44" fill="none" stroke={wisp} strokeWidth="11" strokeLinecap="round" opacity=".8" /><path d="M110 104v74" stroke="#fff" strokeWidth="8" strokeLinecap="round" opacity=".85" />
    <path d="M160 100l40 68h-80z" fill="#ffb92e" {...ink} /><path d="M160 124v20" stroke={INK} strokeWidth="8" strokeLinecap="round" /><circle cx="160" cy="157" r="4.5" fill={INK} />
  </Frame>
)

const Pool = ({ on }: SceneProps) => (
  <Frame sky="#f7dfae" on={on}>
    <circle cx="272" cy="42" r="22" fill="#ffb92e" /><path d="M0 84h320v156H0z" fill="#e6cfa8" /><path d="M0 84h320" stroke={INK} strokeWidth="4" />
    <path d="M62 106h196l46 114H16z" fill="#8a9b5a" className="pool-water" {...ink} />
    <g fill="none" stroke="#fff" strokeWidth="6" strokeLinecap="round" className="pool-shine"><path d="M96 132q12-8 24 0t24 0M176 156q14-9 28 0t28 0M66 190q14-10 28 0t28 0" /></g>
    {[[108, 140], [150, 124], [208, 134], [84, 172], [138, 168], [188, 186], [236, 176], [120, 202], [228, 206]].map(([x, y], i) => (
      <g key={x} className="germ" transform={`translate(${x} ${y}) rotate(${i * 40})`}><path d="M0-15V15M-15 0H15M-10-10L10 10M10-10L-10 10" stroke="#38431c" strokeWidth="3.5" strokeLinecap="round" /><circle r="9" fill="#5c6b2c" stroke="#38431c" strokeWidth="3" /></g>
    ))}
    <g fill="none" strokeLinecap="round"><path d="M222 146V84q0-18 15-18M254 146V84q0-18 15-18M222 108h32M222 128h32" stroke={INK} strokeWidth="13" /><path d="M222 146V84q0-18 15-18M254 146V84q0-18 15-18M222 108h32M222 128h32" stroke="#dfe7ee" strokeWidth="6" /></g>
  </Frame>
)

const Leaf = ({ on }: SceneProps) => (
  <Frame sky="#fbe3b3" on={on}>
    <path d="M24 222q26-26 46-54" fill="none" stroke={INK} strokeWidth="15" strokeLinecap="round" />
    <path d="M58 180C22 106 82 34 196 30c14 104-52 178-138 150z" fill={LEAF} {...ink} />
    <path d="M24 222q26-26 46-54" fill="none" stroke="#2b7a3c" strokeWidth="6" strokeLinecap="round" />
    <path d="M62 176Q100 110 176 50M82 146l-14-42M108 114l-10-46M136 86l-2-36M84 146l50 12M110 114l52 4M138 84l44-2" fill="none" stroke="#2b7a3c" strokeWidth="5" strokeLinecap="round" />
    <g className="zoom-lens">
      <path d="M152 126l34 6" stroke={INK} strokeWidth="3" strokeDasharray="6 7" />
      <circle cx="240" cy="142" r="64" fill="#e3f4d7" stroke={INK} strokeWidth="6" />
      {range(8).map((i) => <circle key={i} cx={240 + 41 * Math.cos((i * Math.PI) / 4)} cy={142 + 41 * Math.sin((i * Math.PI) / 4)} r="13" fill={LEAF} stroke={INK} strokeWidth="2.5" />)}
      <circle cx="240" cy="142" r="22" fill={SILVER} stroke={INK} strokeWidth="4" /><text x="240" y="149" textAnchor="middle" fontSize="19" fontWeight="800" fill={INK}>Mg</text>
    </g>
  </Frame>
)

/** One plant for the kitchen window. The leaves change from pale yellow to green. */
const leafShapes = ['M0 0C-34-6-56-30-60-62-24-58-2-36 0 0z', 'M0 0C34-6 56-30 60-62 24-58 2-36 0 0z', 'M0-26c-26-22-30-52-14-84 24 22 32 54 14 84z', 'M0 14C-30 20-56 10-70-10-40-20-14-10 0 14z', 'M0 14c30 6 56-4 70-24C40-20 14-10 0 14z']
const Plant = () => (
  <>
    <path d="M0 60V-30" stroke={INK} strokeWidth="13" strokeLinecap="round" /><path d="M0 60V-30" stroke="#8aa04a" strokeWidth="5" strokeLinecap="round" />
    {leafShapes.map((d) => <path key={d} d={d} className="leaf-fill" {...ink} />)}
    <path d="M-42 52h84l-10 60h-64z" fill="#c4553f" {...ink} /><path d="M-48 40h96v18h-96z" fill="#d6705a" {...ink} />
  </>
)
const PalePlant = ({ on }: SceneProps) => (
  <Frame sky="#bfe6ef" on={on}>
    <rect x="24" y="18" width="272" height="180" fill="#dff1f7" stroke={PAPER} strokeWidth="12" /><path d="M160 18v180" stroke={PAPER} strokeWidth="10" /><rect x="18" y="12" width="284" height="192" fill="none" {...ink} strokeWidth={4} />
    <rect y="204" width="320" height="36" fill="#8a5a3a" /><g transform="translate(160 114) scale(.92)"><Plant /></g>
  </Frame>
)

const BrightMetal = ({ on }: SceneProps) => (
  <Frame sky="#1b2433" on={on}>
    <rect y="196" width="320" height="44" fill="#39445a" />
    <g className="blaze">
      <circle cx="206" cy="92" r="96" fill="#dcecff" opacity=".12" /><circle cx="206" cy="92" r="66" fill="#eef6ff" opacity=".22" />
      {range(12).map((i) => <path key={i} d={`M206 ${i % 2 ? 38 : 26}v-${i % 2 ? 12 : 20}`} stroke="#fff" strokeWidth="7" strokeLinecap="round" transform={`rotate(${i * 30} 206 92)`} />)}
      <path d="M206 48l10 24 24-10-10 24 24 10-24 10 10 24-24-10-10 24-10-24-24 10 10-24-24-10 24-10-10-24 24 10z" fill="#fff" />
    </g>
    <path d="M68 196V70M36 204h70" fill="none" stroke={INK} strokeWidth="17" strokeLinecap="round" /><path d="M68 196V70M36 204h70" fill="none" stroke="#7f8d9c" strokeWidth="8" strokeLinecap="round" />
    <path d="M94 104q24-22 46-6t62-6" fill="none" stroke={INK} strokeWidth="22" strokeLinecap="round" /><path d="M94 104q24-22 46-6t62-6" fill="none" stroke="#dfe7ee" strokeWidth="12" strokeLinecap="round" />
    <path d="M104 98q16-10 30-2" fill="none" stroke="#fff" strokeWidth="4" strokeLinecap="round" />
    <rect x="52" y="88" width="52" height="30" rx="7" fill="#d63d2e" {...ink} />
  </Frame>
)

const IodisedSalt = ({ on }: SceneProps) => (
  <Frame sky="#cfe8ea" on={on}>
    <rect y="196" width="320" height="44" fill="#d6578f" />
    <path d="M44 58l22-18h92v150l-22 18H44z" fill="#24589c" {...ink} /><path d="M44 58h92v150H44z" fill="#2f74c9" {...ink} /><path d="M44 58l22-18h92l-22 18z" fill="#5a95dd" {...ink} />
    <rect x="54" y="84" width="72" height="62" rx="8" fill={PAPER} /><text x="90" y="108" textAnchor="middle" fontSize="15" fontWeight="800" fill={PURPLE}>IODISED</text><text x="90" y="134" textAnchor="middle" fontSize="24" fontWeight="800" fill={INK}>SALT</text>
    <path d="M72 186q18-22 36 0z" fill={SALT} stroke={INK} strokeWidth="3" strokeLinejoin="round" />
    <g className="zoom-lens">
      <path d="M130 172l58-32" stroke={INK} strokeWidth="3" strokeDasharray="6 7" />
      <circle cx="240" cy="108" r="62" fill={PAPER} stroke={INK} strokeWidth="6" /><SaltGrid x={240} y={108} added={[6]} />
    </g>
  </Frame>
)

/** Dark crystals at the bottom. When they are warmed, purple gas fills the jar. */
const PurpleGas = ({ on }: SceneProps) => (
  <Frame sky="#f7e3c3" on={on}>
    <rect y="200" width="320" height="40" fill="#b5673a" />
    <path d="M118 42h84v18q24 10 24 36v88a18 18 0 0 1-18 18h-96a18 18 0 0 1-18-18V96q0-26 24-36z" fill="#fff" opacity=".6" />
    <g className="purple-gas"><path d="M121 60h78q24 14 24 38v84a15 15 0 0 1-15 16h-96a15 15 0 0 1-15-16V98q0-24 24-38z" fill={PURPLE} opacity=".42" /><path d="M126 170c-14-26 16-34 4-62M160 172c-14-30 16-40 2-86M194 170c-14-24 14-34 2-58" fill="none" stroke={PURPLE} strokeWidth="12" strokeLinecap="round" opacity=".7" /></g>
    <g fill="#2b2338" stroke={INK} strokeWidth="4" strokeLinejoin="round"><path d="M108 198l8-22 20-6 12 28zM144 198l-2-20 18-12 16 14 2 18zM176 198l6-26 20-4 10 30z" /></g><path d="M118 184l12-6M154 180l8-6M188 182l8-6" stroke="#b9a6dd" strokeWidth="4" strokeLinecap="round" />
    <path d="M118 42h84v18q24 10 24 36v88a18 18 0 0 1-18 18h-96a18 18 0 0 1-18-18V96q0-26 24-36z" fill="none" {...ink} /><rect x="114" y="22" width="92" height="24" rx="6" fill="#4a5664" {...ink} />
    <path d="M110 102v54" stroke="#fff" strokeWidth="7" strokeLinecap="round" opacity=".8" />
  </Frame>
)

const Toothpaste = ({ on }: SceneProps) => (
  <Frame sky="#8fd0e6" on={on}>
    <path d="M0 188h320v52H0z" fill={PAPER} /><path d="M0 188h320" stroke={INK} strokeWidth="4" />
    <g transform="translate(26 74) rotate(16)">
      <path d="M0 4h8v62H0z" fill="#dfe7ee" {...ink} /><path d="M8 4l100 12v40L8 66z" fill="#d63d2e" {...ink} /><path d="M20 24l74 8v10l-74 8z" fill={PAPER} /><path d="M108 22h20v28h-20z" fill="#dfe7ee" {...ink} />
    </g>
    <path d="M100 196h196a9 9 0 0 1 0 18H100q-10-9 0-18z" fill="#3b9c4f" {...ink} />
    <g fill="#fff" stroke={INK} strokeWidth="3.5">{range(7).map((i) => <rect key={i} x={106 + i * 11} y="170" width="11" height="27" />)}</g>
    <g className="paste"><path d="M104 170c-8-18 12-24 20-14 6-14 22-12 24 0 8-10 22-6 22 4 10-2 16 4 12 10z" fill="#bfe6ef" stroke={INK} strokeWidth="4" strokeLinejoin="round" /></g>
    <g transform="translate(234 86)">
      <path d="M-44-22c-10-36 16-52 44-34 28-18 54-2 44 34-8 26-8 62-22 62-10 0-8-36-22-36s-12 36-22 36c-14 0-14-36-22-62z" fill="#fff" {...ink} />
      <g className="tooth-shine"><path d="M-22-28q6-16 22-12" fill="none" stroke="#8fd0e6" strokeWidth="7" strokeLinecap="round" />
        {[[-58, -50, 13], [58, -46, 16], [60, 20, 10]].map(([x, y, r]) => <path key={x} d={`M${x} ${y - r}l${r * 0.28} ${r * 0.72} ${r * 0.72} ${r * 0.28}-${r * 0.72} ${r * 0.28}-${r * 0.28} ${r * 0.72}-${r * 0.28}-${r * 0.72}-${r * 0.72}-${r * 0.28} ${r * 0.72}-${r * 0.28}z`} fill="#fff" stroke={INK} strokeWidth="2.5" strokeLinejoin="round" />)}
      </g>
    </g>
  </Frame>
)

const Pan = ({ on }: SceneProps) => (
  <Frame sky="#ffd98a" on={on}>
    <path d="M206 132l96 56" stroke={INK} strokeWidth="30" strokeLinecap="round" /><path d="M206 132l96 56" stroke="#8a5a3a" strokeWidth="19" strokeLinecap="round" />
    <circle cx="128" cy="116" r="96" fill="#5c6670" {...ink} /><circle cx="128" cy="116" r="78" fill="#2b3036" stroke={INK} strokeWidth="4" /><path d="M66 88q16-36 52-40" fill="none" stroke="#59636e" strokeWidth="8" strokeLinecap="round" />
    <g className="egg"><path d="M86 118c-10-24 16-42 36-34 20-12 50 2 44 28 14 20-8 42-30 34-20 12-54 0-50-28z" fill="#fff" stroke={INK} strokeWidth="4" /><circle cx="126" cy="116" r="17" fill="#ffb92e" stroke={INK} strokeWidth="4" /><path d="M117 112q3-7 10-7" fill="none" stroke="#fff" strokeWidth="4" strokeLinecap="round" /></g>
  </Frame>
)

/** Sodium on water: it floats, skates about and fizzes. */
const Fizz = ({ on }: SceneProps) => (
  <Frame sky="#f2c9a0" on={on}>
    <rect y="206" width="320" height="34" fill="#8a5a3a" />
    <path d="M30 60h260v128a20 20 0 0 1-20 20H50a20 20 0 0 1-20-20z" fill="#fff" opacity=".55" /><path d="M33 116h254v72a17 17 0 0 1-17 17H50a17 17 0 0 1-17-17z" fill="#3d9fd1" />
    <path d="M33 116h254" stroke="#d9f2fc" strokeWidth="6" />
    <g className="skate">
      {[[118, 146, 7], [140, 160, 10], [164, 150, 8], [186, 164, 6], [130, 184, 6], [170, 186, 8], [152, 134, 6], [198, 140, 7], [108, 164, 5]].map(([x, y, r], i) => <circle key={x} cx={x} cy={y} r={r} fill="#d9f2fc" stroke="#fff" strokeWidth="2.5" className="bubble" style={{ animationDelay: `${i * 0.16}s` }} />)}
      <path d="M126 112q2-26 30-26t30 26q-6 14-30 14t-30-14z" fill={SILVER} {...ink} /><path d="M140 102q4-8 14-9" fill="none" stroke="#fff" strokeWidth="6" strokeLinecap="round" />
      <g fill="none" stroke="#fff" strokeWidth="6" strokeLinecap="round"><path d="M116 96l-14-12M124 78L114 62M156 70V52M188 78l10-16M196 96l14-12" /></g>
      <path d="M94 112h18M200 112h18" stroke="#fff" strokeWidth="7" strokeLinecap="round" />
    </g>
    <path d="M30 60h260v128a20 20 0 0 1-20 20H50a20 20 0 0 1-20-20z" fill="none" {...ink} /><path d="M46 78v90" stroke="#fff" strokeWidth="7" strokeLinecap="round" opacity=".8" />
  </Frame>
)

/** One column of the table, with only the elements a child has met filled in. `top` sits above the family. */
const Family = ({ on, side, known, top }: SceneProps & { side: 'left' | 'right'; known: Record<number, string>; top?: string }) => {
  const x = (c: number) => 16 + c * 37, y = (r: number) => 14 + r * 36, mine = side === 'left' ? 0 : 6
  return (
    <Frame sky="#0e4a42" on={on}>
      {range(6).flatMap((r) => range(8).map((c) => {
        const gone = side === 'left' ? (r === 0 && c > 0) || (r < 3 && c > 1) : (r === 0 && c < 7) || (r < 3 && c < 2)
        return gone || c === mine ? null : <rect key={`${r}${c}`} x={x(c)} y={y(r)} width="32" height="31" rx="5" fill="#16584e" />
      }))}
      <rect x={x(mine) - 9} y={y(1) - 7} width="50" height={5 * 36 + 9} rx="12" fill={PAPER} opacity=".22" />
      {top && <><rect x={x(mine)} y={y(0)} width="32" height="28" rx="5" fill="#cfe0d8" /><text x={x(mine) + 16} y={y(0) + 21} fontSize="18" fontWeight="700" textAnchor="middle" fill={INK}>{top}</text></>}
      {range(5).map((i) => known[i + 1] ? (
        <g key={i}><rect x={x(mine)} y={y(i + 1)} width="32" height="31" rx="5" fill="#c98300" /><rect x={x(mine)} y={y(i + 1) - 2} width="32" height="29" rx="5" fill="#ffb92e" /><text x={x(mine) + 16} y={y(i + 1) + 19} fontSize="17" fontWeight="700" textAnchor="middle" fill={INK}>{known[i + 1]}</text></g>
      ) : <rect key={i} x={x(mine)} y={y(i + 1)} width="32" height="31" rx="5" fill="#1c6a5e" />)}
    </Frame>
  )
}

const cube = (x: number, y: number, s: number) => (
  <g key={x} transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round" stroke={INK} strokeWidth="4"><path d="M0-24l24 12v26L0 26l-24-12v-26z" fill={SALT} /><path d="M-24-12L0 0l24-12M0 0v26" fill="none" /><path d="M0 0l24-12v26L0 26z" fill="#d9e2e6" /></g>
)
/** Chlorine grabs sodium, and together they are salt. */
const Grab = ({ on }: SceneProps) => (
  <Frame sky="#f7c9a0" on={on}>
    <g className="grab-left"><circle cx="112" cy="88" r="38" fill={SILVER} {...ink} /><text x="112" y="99" textAnchor="middle" fontSize="32" fontWeight="800" fill={INK}>Na</text></g>
    <g className="grab-right"><circle cx="200" cy="82" r="52" fill={CHLORINE} {...ink} /><path d="M160 116q-32 12-52-2M156 54q-26-18-48-8" fill="none" stroke={INK} strokeWidth="17" strokeLinecap="round" /><path d="M160 116q-32 12-52-2M156 54q-26-18-48-8" fill="none" stroke={CHLORINE} strokeWidth="8" strokeLinecap="round" /><text x="204" y="93" textAnchor="middle" fontSize="36" fontWeight="800" fill={INK}>Cl</text></g>
    <path d="M160 146v22M148 160l12 12 12-12" fill="none" {...ink} strokeWidth={6} />
    <rect y="214" width="320" height="26" fill="#2f74c9" />{[[118, 208, 0.75], [160, 202, 1], [204, 208, 0.75]].map(([a, b, s]) => cube(a, b, s))}
  </Frame>
)

/** The mixing bowl for "Make it". What the two elements make rises out of it. */
export const Bowl = ({ on, sky, fill, stripe, children }: SceneProps & { sky: string; fill: string; stripe: string; children: ReactNode }) => (
  <Frame sky={sky} on={on}>
    <rect y="204" width="320" height="36" fill="#8a5a3a" />
    <g className="bowl-pile">{children}</g>
    <path d="M44 154h232q-6 62-72 64h-88q-66-2-72-64z" fill={fill} {...ink} /><path d="M54 176h212l-4 12H58z" fill={stripe} /><path d="M44 154h232q-6 62-72 64h-88q-66-2-72-64z" fill="none" {...ink} /><path d="M36 154h248" {...ink} strokeWidth={9} />
  </Frame>
)
const SaltBowl = ({ on }: SceneProps) => (
  <Bowl sky="#2b7468" fill="#ffb92e" stripe="#d63d2e" on={on}>
    <path d="M76 158q84-92 168 0z" fill={SALT} {...ink} strokeWidth={4} /><path d="M112 144l6-5M138 126l6-4M176 128l7 4M204 146l6 4M156 142h7" stroke="#b9c6cc" strokeWidth="5" strokeLinecap="round" />
  </Bowl>
)

export const KITCHEN_SCENES = {
  salt: Salt, 'street-light': StreetLight, pool: Pool, leaf: Leaf, 'pale-plant': PalePlant, 'bright-metal': BrightMetal, 'iodised-salt': IodisedSalt,
  'purple-gas': PurpleGas, toothpaste: Toothpaste, pan: Pan, fizz: Fizz, grab: Grab, 'salt-bowl': SaltBowl,
  'chlorine-gas': (p: SceneProps) => <GasJar {...p} gas="#dbe58a" wisp="#b3c42f" sky="#e4e9ef" />, 'fluorine-gas': (p: SceneProps) => <GasJar {...p} gas="#f8f6d2" wisp="#e9e28f" sky="#d5cfe6" />,
  'fizz-column': (p: SceneProps) => <Family {...p} side="left" top="H" known={{ 2: 'Na', 3: 'K' }} />, 'grab-column': (p: SceneProps) => <Family {...p} side="right" known={{ 2: 'Cl' }} />,
}

/** The holiday house gets one step closer to welcoming guests with every task. */
export const House = ({ ready }: { ready: number }) => {
  const at = (n: number) => (ready >= n ? 'is-ready' : 'not-ready')
  const wall = { stroke: INK, strokeWidth: 5, strokeLinejoin: 'round' } as const
  return (
    <svg viewBox="0 0 640 300" preserveAspectRatio="xMidYMid slice" className="shop" aria-hidden="true" focusable="false">
      <rect width="640" height="300" fill="#8fd0e6" /><rect y="196" width="640" height="104" fill="#5aa469" />
      <path d="M22 82L230 14l208 68z" fill="#d63d2e" {...wall} />
      <rect x="40" y="82" width="238" height="176" fill="#fbe3b3" {...wall} /><rect x="278" y="82" width="142" height="176" fill="#cfe8ea" {...wall} />
      <path d="M40 240h238v18H40z" fill="#b5673a" {...wall} /><path d="M278 240h142v18H278z" fill={PAPER} {...wall} />

      <rect x="150" y="40" width="160" height="34" rx="7" fill="#22232e" {...wall} strokeWidth={4} /><text x="230" y="64" textAnchor="middle" fontSize="21" fontWeight="700" letterSpacing="2" className={`shop-sign ${at(8)}`}>WELCOME</text>

      <rect x="52" y="96" width="62" height="58" fill="#8fd0e6" {...wall} strokeWidth={4} /><path d="M83 96v58" stroke={INK} strokeWidth="3" />
      <g className={`house-plant ${ready >= 4 ? 'is-green' : ''}`}><g transform="translate(83 142) scale(.34)"><Plant /></g></g><path d="M46 182h74" stroke={INK} strokeWidth="7" strokeLinecap="round" />

      <g className={at(6)}><rect x="126" y="96" width="82" height="48" fill={PAPER} {...wall} strokeWidth={3.5} />{range(28).map((i) => <rect key={i} x={133 + (i % 7) * 10} y={102 + Math.floor(i / 7) * 9.5} width="8" height="7.5" rx="1" fill={i === 19 ? '#ffb92e' : '#2b7468'} />)}</g>
      <rect x="220" y="94" width="46" height="70" fill="#d08350" {...wall} strokeWidth={4} /><path d="M220 129h46" stroke={INK} strokeWidth="4" />
      <g className={at(7)} stroke={INK} strokeWidth="3" strokeLinejoin="round"><path d="M227 126v-18h12v18zM246 126v-13h14v13z" fill="#d63d2e" /><path d="M227 162v-15h14v15zM248 162v-20h11v20z" fill="#2f74c9" /></g>

      <path d="M122 196h140v10H122z" fill="#8a5a3a" {...wall} strokeWidth={4} /><path d="M134 206v36M250 206v36" stroke={INK} strokeWidth="8" />
      <path d="M166 160h46l-5 36h-36z" fill="#dff1f7" {...wall} strokeWidth={4} />
      <g className={at(1)}><path d="M169 172h40l-4 22h-32z" fill={SALT} /><path d="M166 160h46l-5 36h-36z" fill="none" {...wall} strokeWidth={4} /></g>
      <g className={at(2)}><rect x="174" y="172" width="30" height="19" rx="3" fill="#ffb92e" stroke={INK} strokeWidth="3" /><text x="189" y="187" textAnchor="middle" fontSize="15" fontWeight="800" fill={INK}>Na</text></g>

      <rect x="318" y="94" width="62" height="62" rx="31" fill="#e6f3f8" {...wall} strokeWidth={4} /><path d="M334 130l24-24" stroke="#fff" strokeWidth="6" strokeLinecap="round" />
      <path d="M296 182h106v10q-8 26-40 26h-26q-32 0-40-26z" fill={PAPER} {...wall} strokeWidth={4} /><path d="M338 218h22l5 24h-32z" fill={PAPER} {...wall} strokeWidth={4} /><path d="M349 182v-14h16" fill="none" stroke={INK} strokeWidth="7" strokeLinecap="round" />
      <g className={at(3)}><path d="M301 158h20l-3 24h-14z" fill="#2f74c9" stroke={INK} strokeWidth="3" /><path d="M306 158l-6-20M314 158l5-24" stroke={INK} strokeWidth="6" strokeLinecap="round" /><path d="M380 182l4-28h12l4 28z" fill="#d63d2e" stroke={INK} strokeWidth="3" strokeLinejoin="round" /></g>

      <path d="M448 214h150l26 58H436z" className={`house-pool ${ready >= 5 ? 'is-clean' : ''}`} {...wall} />
      <g className={at(5)} fill="none" stroke="#fff" strokeWidth="5" strokeLinecap="round"><path d="M470 232q9-6 18 0t18 0M540 250q10-7 20 0t20 0" /></g>
      <path d="M572 236v-46q0-12 10-12M596 236v-46q0-12 10-12M572 206h24" fill="none" stroke={INK} strokeWidth="6" strokeLinecap="round" />
      <path d="M494 206V112" stroke={INK} strokeWidth="6" strokeLinecap="round" /><path d="M430 128q14-46 64-46t64 46q-16-12-32 0-16-12-32 0-16-12-32 0-16-12-32 0z" fill="#ffb92e" {...wall} strokeWidth={4} />
    </svg>
  )
}
