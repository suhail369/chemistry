import type { ReactNode } from 'react'
import { Frame, INK, PAPER, range, type SceneProps } from './frame'
import { Bowl } from './kitchen'

/** Drawings for Pack 4, "Builders". */

const ink = { stroke: INK, strokeWidth: 5, strokeLinejoin: 'round', strokeLinecap: 'round' } as const
const SILVER = '#c5cfd8', SHINE = '#eef4f8', IRON = '#8b98a5', RUST = '#c4602a', RUST_DARK = '#8f3f1a', OXYGEN = '#d63d2e', COPPER = '#d98a4e', CARBON = '#24252d'

export const Star = ({ x, y, r }: { x: number; y: number; r: number }) => (
  <path className="twinkle" d={`M${x} ${y - r}l${r * 0.28} ${r * 0.72} ${r * 0.72} ${r * 0.28}-${r * 0.72} ${r * 0.28}-${r * 0.28} ${r * 0.72}-${r * 0.28}-${r * 0.72}-${r * 0.72}-${r * 0.28} ${r * 0.72}-${r * 0.28}z`} fill="#fff" stroke={INK} strokeWidth="2.5" strokeLinejoin="round" />
)

/** A close look at 16 atoms. `kinds` says which of them are a second or third kind. */
export const Lens = ({ x, y, from, fill, kinds, back = PAPER }: { x: number; y: number; from: string; fill: string; kinds: Record<number, string>; back?: string }) => (
  <g className="zoom-lens">
    <path d={from} stroke={INK} strokeWidth="3" strokeDasharray="6 7" />
    <circle cx={x} cy={y} r="60" fill={back} stroke={INK} strokeWidth="6" />
    {range(16).map((i) => <circle key={i} cx={x + ((i % 4) - 1.5) * 21} cy={y + (Math.floor(i / 4) - 1.5) * 21} r="10" fill={kinds[i] ?? fill} stroke={INK} strokeWidth="2.5" />)}
  </g>
)

const Foil = ({ on }: SceneProps) => (
  <Frame sky="#f7c95c" on={on}>
    <rect y="176" width="320" height="64" fill="#d6578f" />
    <path d="M54 60l128 44v66q-10 10-22 2t-24 4-24-4-24 4-34-6z" fill={SHINE} {...ink} />
    <path d="M70 84l30 40M108 92l-22 58M132 104l22 46M160 108l-24 24M92 136l32 24" stroke="#9fb0be" strokeWidth="4" strokeLinecap="round" />
    <path d="M40 38l142 46v26L40 64z" fill="#2f74c9" {...ink} /><path d="M64 54l92 30" stroke={PAPER} strokeWidth="6" strokeLinecap="round" /><ellipse cx="182" cy="97" rx="9" ry="14" fill={SILVER} {...ink} strokeWidth={4} />
    <g className="lunch-bare"><path d="M196 186h98v16q0 8-8 8h-82q-8 0-8-8z" fill="#f0cf9b" {...ink} /><path d="M190 184q9-12 18 0t18 0 18 0 18 0 18 0 18 0v-10H190z" fill="#3b9c4f" {...ink} strokeWidth={4} /><path d="M194 164h102v11H194z" fill="#ffb92e" {...ink} strokeWidth={4} /><path d="M196 164v-8q0-18 20-18h58q20 0 20 18v8z" fill="#f0cf9b" {...ink} /><path d="M214 150h22" stroke="#fff" strokeWidth="5" strokeLinecap="round" opacity=".7" /></g>
    <g className="lunch-wrapped"><path d="M182 206l4-52 14-20 20-8 24 6 26-6 22 10 12 22 2 48-22 10-26-6-28 6-26-6z" fill={SHINE} {...ink} /><path d="M202 154l26 14M228 140l14 26M270 142l-14 28M288 166l-24 12M204 194l28-18M286 198l-26-12" stroke="#9fb0be" strokeWidth="4" strokeLinecap="round" /><Star x={296} y={120} r={14} /><Star x={196} y={122} r={10} /></g>
  </Frame>
)

const Can = ({ on }: SceneProps) => (
  <Frame sky="#8fd0e6" on={on}>
    <rect y="194" width="320" height="46" fill="#f2a65a" />
    <path d="M86 48l14-16h84l14 16v148l-14 16h-84l-14-16z" fill={SILVER} {...ink} /><ellipse cx="142" cy="34" rx="42" ry="9" fill={SHINE} {...ink} strokeWidth={4} /><path d="M132 32h20" stroke={INK} strokeWidth="6" strokeLinecap="round" />
    <path d="M86 78q56 16 112 0v72q-56 16-112 0z" fill="#d63d2e" {...ink} strokeWidth={4} /><path d="M86 130q30-34 56-20t56-18v22q-30 26-56 14t-56 22z" fill={PAPER} />
    <path d="M104 58v128" stroke="#fff" strokeWidth="8" strokeLinecap="round" opacity=".6" />
    <g className="squash"><path d="M232 172l8-10h46l8 12-6 14 8 14-10 10h-46l-10-10 8-16z" fill={SILVER} {...ink} /><path d="M236 180l20 8 34-10M238 200l24-8 30 8" fill="none" stroke="#7f8d9c" strokeWidth="4" strokeLinecap="round" /></g>
    <Star x={218} y={56} r={14} /><Star x={64} y={96} r={10} />
  </Frame>
)

const RedRock = ({ on }: SceneProps) => (
  <Frame sky="#bfe6ef" on={on}>
    <path d="M0 200q70-16 160-6t160-8v54H0z" fill="#d9a05c" />
    <path d="M22 204l14-72 44-44 58 6 40 42 14 68z" fill="#b5502f" {...ink} /><path d="M36 132l46 18 56-56M82 150l-8 54M82 150l64 14 32-28M146 164l6 40" fill="none" stroke="#7d3018" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
    {[[62, 118], [104, 120], [120, 184], [52, 176], [164, 184]].map(([x, y]) => <circle key={x} cx={x} cy={y} r="6" fill="#e0895f" />)}
    <Lens x={244} y={98} from="M150 128l38-16" fill={OXYGEN} kinds={{ 0: SILVER, 2: SILVER, 5: SILVER, 7: SILVER, 8: SILVER, 10: SILVER, 13: SILVER }} />
  </Frame>
)

const Truss = ({ x, n }: { x: number; n: number }) => (
  <g transform={`translate(${x} 0)`}>
    <path d={`M0 92h${n * 34}M0 142h${n * 34}${range(n).map((i) => `M${i * 34} 142l17-50 17 50`).join('')}`} fill="none" stroke={INK} strokeWidth="15" strokeLinejoin="round" strokeLinecap="round" />
    <path d={`M0 92h${n * 34}M0 142h${n * 34}${range(n).map((i) => `M${i * 34} 142l17-50 17 50`).join('')}`} fill="none" stroke={IRON} strokeWidth="7" strokeLinejoin="round" strokeLinecap="round" />
  </g>
)
const SteelBridge = ({ on }: SceneProps) => (
  <Frame sky="#f4b183" on={on}>
    <circle cx="70" cy="46" r="22" fill="#fff3c9" />
    <path d="M0 178h320v62H0z" fill="#2f74c9" /><path d="M30 206h34M120 218h40M214 202h30" stroke="#8fd0e6" strokeWidth="6" strokeLinecap="round" />
    <path d="M0 146h40l14 94H0zM320 146h-40l-14 94h54z" fill="#6f8f4e" {...ink} />
    <Truss x={14} n={3} /><g className="new-beam"><Truss x={116} n={3} /></g><Truss x={218} n={3} />
    <Lens x={248} y={72} from="M170 116l28-20" fill={IRON} kinds={{ 6: CARBON }} />
  </Frame>
)

const Nail = ({ fill, edge }: { fill: string; edge: string }) => (
  <><path d="M-96-10h150l44 10-44 10h-150z" fill={fill} {...ink} /><path d="M-112-24h16v48h-16z" fill={fill} {...ink} /><path d="M-80-2h110" stroke={edge} strokeWidth="5" strokeLinecap="round" strokeDasharray="16 12" /></>
)
const Rust = ({ on }: SceneProps) => (
  <Frame sky="#cfe0d8" on={on}>
    <path d="M0 176h320v64H0z" fill="#8a5a3a" /><path d="M0 206h320" stroke="#6d4329" strokeWidth="4" />
    <ellipse cx="112" cy="196" rx="98" ry="12" fill="#6db4d6" opacity=".7" />
    <g transform="translate(118 158) rotate(-14)"><Nail fill={RUST} edge={RUST_DARK} />{[[-60, 6], [-24, -5], [10, 5], [36, -4]].map(([x, y]) => <circle key={x} cx={x} cy={y} r="5" fill="#e79a5a" />)}</g>
    <g className="crumbs">{[[54, 206], [82, 200], [116, 204], [142, 198], [166, 206], [96, 212]].map(([x, y], i) => <path key={x} d={`M${x} ${y}l6-5 6 4-3 6z`} fill={i % 2 ? RUST : RUST_DARK} stroke={INK} strokeWidth="2" />)}</g>
    <Lens x={248} y={82} from="M156 140l42-24" fill={IRON} kinds={{ 1: OXYGEN, 3: OXYGEN, 4: OXYGEN, 6: OXYGEN, 9: OXYGEN, 11: OXYGEN, 12: OXYGEN, 14: OXYGEN }} />
  </Frame>
)

const Magnet = ({ on, sky, children }: SceneProps & { sky: string; children: ReactNode }) => (
  <Frame sky={sky} on={on}>
    <rect y="204" width="320" height="36" fill="#39445a" />
    <path d="M160 14c-52 0-80 32-80 78h44c0-22 12-36 36-36s36 14 36 36h44c0-46-28-78-80-78z" fill="#d63d2e" {...ink} /><path d="M80 92h44v26H80zM196 92h44v26h-44z" fill={SHINE} {...ink} />
    <path d="M98 40q16-14 38-18" fill="none" stroke="#fff" strokeWidth="7" strokeLinecap="round" opacity=".6" />
    <g className="pull-lines" fill="none" stroke={INK} strokeWidth="4" strokeLinecap="round" strokeDasharray="7 9"><path d="M102 128q10 30 34 48M218 128q-10 30-34 48" /></g>
    <g className="pulled">{children}</g>
  </Frame>
)
const MagnetIron = (p: SceneProps) => <Magnet {...p} sky="#f7dfae"><path d="M66 172h188v32H66z" fill={IRON} {...ink} /><path d="M82 182h70" stroke="#b9c4ce" strokeWidth="6" strokeLinecap="round" /></Magnet>
const MagnetNickel = (p: SceneProps) => (
  <Magnet {...p} sky="#cfe8ea">{[[96, 188, 18], [130, 186, 20], [170, 188, 18], [206, 187, 19], [232, 192, 13]].map(([x, y, r]) => <g key={x}><circle cx={x} cy={y} r={r} fill="#d6d8d9" {...ink} strokeWidth={4} /><path d={`M${x - r * 0.4} ${y - r * 0.35}q${r * 0.3}-${r * 0.3} ${r * 0.6}-${r * 0.2}`} fill="none" stroke="#fff" strokeWidth="4" strokeLinecap="round" /></g>)}</Magnet>
)

const Wheel = ({ x }: { x: number }) => (
  <g><circle cx={x} cy="162" r="46" fill="none" stroke={INK} strokeWidth="11" /><path d={range(6).map((i) => `M${x} 162L${x + 42 * Math.cos((i * Math.PI) / 3)} ${162 + 42 * Math.sin((i * Math.PI) / 3)}`).join('')} stroke="#7f8d9c" strokeWidth="2.5" /><circle cx={x} cy="162" r="7" fill={INK} /></g>
)
const BIKE = 'M82 162L122 92h84l-60 70zM122 92l24 70M206 92l32 70M206 92l-6-22M116 82l6 10'
export const Bicycle = () => (
  <>
    <Wheel x={82} /><Wheel x={238} />
    <path d={BIKE} fill="none" stroke={INK} strokeWidth="17" strokeLinejoin="round" strokeLinecap="round" /><path d={BIKE} fill="none" strokeWidth="8" strokeLinejoin="round" strokeLinecap="round" className="bike-frame" />
    <path d="M98 78h36" stroke={INK} strokeWidth="13" strokeLinecap="round" /><path d="M190 66h26q12 2 8 14" fill="none" stroke={INK} strokeWidth="8" strokeLinecap="round" /><circle cx="146" cy="162" r="13" fill="#ffb92e" {...ink} strokeWidth={4} /><path d="M146 162l14 20M152 184h18" stroke={INK} strokeWidth="6" strokeLinecap="round" />
  </>
)
const Bike = ({ on }: SceneProps) => (
  <Frame sky="#9fd3a8" on={on}>
    <path d="M0 200h320v40H0z" fill="#5b6470" /><path d="M16 222h42M98 222h42M180 222h42M262 222h42" stroke={PAPER} strokeWidth="5" strokeLinecap="round" />
    <ellipse cx="160" cy="210" rx="118" ry="7" fill={INK} opacity=".25" />
    <g className="hop"><Bicycle /><Star x={170} y={62} r={13} /><Star x={262} y={96} r={11} /><Star x={64} y={84} r={11} /></g>
  </Frame>
)

const WhitePaint = ({ on }: SceneProps) => (
  <Frame sky="#c96f4a" on={on}>
    {range(4).flatMap((r) => range(6).map((c) => <rect key={`${r}${c}`} x={c * 58 - (r % 2) * 29} y={r * 34 + 4} width="54" height="30" rx="2" fill="#b85f3c" />))}
    <path d="M36 28h72q10 12 0 22t0 22-4 22H36z" fill="#fff" /><g className="paint-stripe"><path d="M36 28h186q10 12 0 22t4 22-6 22H36z" fill="#fff" /></g>
    <g className="paint-brush"><path d="M100 22h34v78h-34z" fill="#f0cf9b" {...ink} /><path d="M134 32h20v58h-20z" fill={SILVER} {...ink} /><path d="M154 50h54q10 11 0 22h-54z" fill="#2f74c9" {...ink} /></g>
    <rect y="196" width="320" height="44" fill="#5d3a28" />
    <path d="M96 142h112v72q-56 14-112 0z" fill={SILVER} {...ink} /><ellipse cx="152" cy="142" rx="56" ry="15" fill="#fff" {...ink} /><path d="M118 152q4 30 12 30t8-24q6 14 12 12t8-14" fill="#fff" stroke={INK} strokeWidth="4" strokeLinejoin="round" /><path d="M96 146q-14 40 20 52" fill="none" stroke={INK} strokeWidth="4" />
  </Frame>
)

/** Two blocks of the same size. The steel one weighs far more. */
const Balance = ({ on }: SceneProps) => (
  <Frame sky="#b9d8c4" on={on}>
    <rect y="200" width="320" height="40" fill="#2b7468" />
    <path d="M160 122l34 78h-68z" fill="#ffb92e" {...ink} />
    <g className="tilt">
      <rect x="28" y="112" width="264" height="14" rx="7" fill="#8a5a3a" {...ink} />
      <rect x="40" y="46" width="78" height="64" rx="5" fill="#5c6670" {...ink} /><text x="79" y="86" textAnchor="middle" fontSize="23" fontWeight="800" fill="#fff">steel</text>
      <rect x="202" y="46" width="78" height="64" rx="5" fill={SHINE} {...ink} /><text x="241" y="88" textAnchor="middle" fontSize="30" fontWeight="800" fill={INK}>Ti</text>
    </g>
    <circle cx="160" cy="119" r="8" fill={INK} />
  </Frame>
)

const Tap = ({ on }: SceneProps) => (
  <Frame sky="#e8b7c8" on={on}>
    {range(4).flatMap((r) => range(6).map((c) => <rect key={`${r}${c}`} x={c * 54 + 2} y={r * 48 + 2} width="50" height="44" rx="4" fill="#efc6d3" />))}
    <path d="M20 184h280l-14 56H34z" fill={PAPER} {...ink} />
    <g className="tap-metal">
      <path d="M112 186V94q0-34 40-34h30q48 0 48 52v14h-36v-10q0-18-18-18h-14q-12 0-12 14v74z" {...ink} /><path d="M100 178h62v14h-62z" {...ink} /><path d="M124 60V44h18v16z" {...ink} /><path d="M96 28h74q8 9 0 18H96q-8-9 0-18z" {...ink} />
    </g>
    <g className="tap-shine" fill="none" stroke="#fff" strokeWidth="8" strokeLinecap="round"><path d="M126 170V98q0-22 24-24M108 37h30" /></g>
    <g className="tap-dull" fill="#6b6a5a">{[[126, 120, 6], [136, 150, 5], [170, 76, 6], [204, 90, 5], [124, 88, 4]].map(([x, y, r]) => <circle key={y} cx={x} cy={y} r={r} />)}</g>
    <Star x={258} y={58} r={16} /><Star x={80} y={104} r={12} /><Star x={214} y={34} r={10} />
  </Frame>
)

const Ruby = ({ on }: SceneProps) => (
  <Frame sky="#f3e2c0" on={on}>
    <path d="M0 196h320v44H0z" fill="#2f4f8f" />
    <g transform="translate(98 118)">
      <path d="M-72-20l32-44h80l32 44L0 74z" fill="#d81f3c" /><path d="M-72-20H72L0 74z" fill="#b01230" /><path d="M-30-20h60L0 74z" fill="#ee4a62" /><path d="M-40-64l10 44L0-64l30 44 10-44z" fill="#f77d8d" />
      <path d="M-72-20l32-44h80l32 44L0 74zM-72-20H72M-40-64l10 44L0 74l30-94 10-44M-30-20L0-64l30 44" fill="none" {...ink} strokeWidth={4} />
    </g>
    <Lens x={246} y={100} from="M150 112l36-6" fill={OXYGEN} back="#fbdfe3" kinds={{ 0: SILVER, 2: SILVER, 5: SILVER, 7: SILVER, 8: SILVER, 10: '#4f7fd0', 13: SILVER, 15: SILVER }} />
  </Frame>
)

const ChromiumMetal = ({ on }: SceneProps) => (
  <Frame sky="#ffb7a1" on={on}>
    <rect y="190" width="320" height="50" fill="#7a3f5d" />
    <path d="M62 192l10-66 46-50 74 4 58 46 12 66z" fill="#c9d9ea" {...ink} /><path d="M72 126l52 22 68-68-74-4z" fill="#f2f8fd" /><path d="M124 148l68-68 58 46-40 26z" fill="#8fa9c6" /><path d="M124 148l86 4 8 40h-86z" fill="#dce8f4" /><path d="M210 152l40-26 12 66h-44z" fill="#a9c0d8" />
    <path d="M62 192l10-66 46-50 74 4 58 46 12 66zM72 126l52 22 68-68M124 148l86 4 40-26M124 148l8 44M210 152l8 40" fill="none" {...ink} strokeWidth={4} />
    <path d="M96 112l26-26M148 172l34-10" stroke="#fff" strokeWidth="7" strokeLinecap="round" /><Star x={252} y={70} r={17} /><Star x={58} y={76} r={13} /><Star x={160} y={48} r={10} />
  </Frame>
)

const Coin = ({ x, y, mark }: { x: number; y: number; mark?: string }) => (
  <g transform={`translate(${x} ${y})`}><path d="M-46 0v14a46 18 0 0 0 92 0V0z" fill="#9aa7b4" {...ink} strokeWidth={4} /><path d="M-30 13v13M-12 17v14M10 17v14M29 13v13" stroke={INK} strokeWidth="2.5" /><ellipse rx="46" ry="18" fill="#e3e8ec" {...ink} strokeWidth={4} /><ellipse rx="33" ry="11" fill="none" stroke="#9aa7b4" strokeWidth="3" />{mark && <path d={mark} fill="none" stroke="#7f8d9c" strokeWidth="4" strokeLinecap="round" />}</g>
)
const Coins = ({ on }: SceneProps) => (
  <Frame sky="#3f8f86" on={on}>
    <path d="M0 184h320v56H0z" fill="#f0cf9b" />
    {[[86, 186], [90, 164], [84, 142], [88, 120]].map(([x, y]) => <Coin key={y} x={x} y={y} mark="M-12 0h24M0-5v10" />)}
    <Coin x={176} y={202} mark="M-12 0h24M0-5v10" /><Star x={42} y={92} r={12} /><Star x={142} y={102} r={10} />
    <Lens x={246} y={92} from="M136 124l50-16" fill={COPPER} kinds={{ 2: SILVER, 5: SILVER, 11: SILVER, 12: SILVER }} />
  </Frame>
)

const SteelPot = ({ on }: SceneProps) => (
  <Frame sky="#f2d06b" on={on}>
    <rect y="196" width="320" height="44" fill="#3a4152" /><path d="M96 200h128" stroke="#f2793a" strokeWidth="9" strokeLinecap="round" />
    <path d="M58 116H34v28h24M262 116h24v28h-24" fill="none" stroke={INK} strokeWidth="17" strokeLinejoin="round" /><path d="M58 116H34v28h24M262 116h24v28h-24" fill="none" stroke={SILVER} strokeWidth="7" strokeLinejoin="round" />
    <path d="M58 92h204v82q0 20-20 20H78q-20 0-20-20z" fill={SILVER} {...ink} /><path d="M50 78h220v18H50z" fill={SHINE} {...ink} /><path d="M70 78q12-32 90-32t90 32z" fill="#dbe3ea" {...ink} /><path d="M146 46q0-16 14-16t14 16z" fill={INK} {...ink} />
    <path d="M82 112v52" stroke="#fff" strokeWidth="11" strokeLinecap="round" /><path d="M104 112v40" stroke="#fff" strokeWidth="5" strokeLinecap="round" /><path d="M94 66q20-10 44-11" fill="none" stroke="#fff" strokeWidth="6" strokeLinecap="round" />
    <Star x={232} y={128} r={16} /><Star x={204} y={156} r={10} /><Star x={42} y={56} r={11} />
  </Frame>
)

const RustBowl = ({ on }: SceneProps) => (
  <Bowl sky="#35507a" fill="#6db4d6" stripe="#2f74c9" on={on}>
    <path d="M76 158q84-92 168 0z" fill={RUST} {...ink} strokeWidth={4} /><path d="M112 144l6-5M138 126l6-4M176 128l7 4M204 146l6 4M156 142h7" stroke={RUST_DARK} strokeWidth="6" strokeLinecap="round" />
    <g transform="translate(166 110) rotate(-58) scale(.6)"><Nail fill={RUST} edge={RUST_DARK} /></g>
  </Bowl>
)

export const BUILDER_SCENES = {
  foil: Foil, can: Can, 'red-rock': RedRock, bridge: SteelBridge, rust: Rust, 'magnet-iron': MagnetIron, 'magnet-nickel': MagnetNickel,
  bike: Bike, 'white-paint': WhitePaint, balance: Balance, tap: Tap, ruby: Ruby, 'chromium-metal': ChromiumMetal, coins: Coins, 'steel-pot': SteelPot, 'rust-bowl': RustBowl,
}

/** The bridge gets one step closer to opening with every task. */
export const NewBridge = ({ ready }: { ready: number }) => {
  const at = (n: number) => (ready >= n ? 'is-ready' : 'not-ready')
  const wall = { stroke: INK, strokeWidth: 5, strokeLinejoin: 'round' } as const
  const posts = range(9).map((i) => { const x = 200 + i * 30; return `M${x} 172V${172 - 104 * Math.sin(((x - 170) / 300) * Math.PI)}` }).join('')
  return (
    <svg viewBox="0 0 640 300" preserveAspectRatio="xMidYMid slice" className="shop" aria-hidden="true" focusable="false">
      <rect width="640" height="300" fill="#f7d9a8" /><circle cx="560" cy="52" r="26" fill="#fff3c9" />
      <path d="M0 160q90-34 180-10t220-14 240 8v60H0z" fill="#a9c98a" />
      <rect y="222" width="640" height="78" fill="#2f74c9" /><path d="M220 252h46M330 274h56M410 246h34M260 284h30" stroke="#8fd0e6" strokeWidth="6" strokeLinecap="round" />
      <path d="M0 184h172l26 116H0zM640 184H468l-26 116h198z" fill="#5a8f4e" {...wall} />

      <g className={at(1)} fill="none" strokeLinecap="round"><path d={`M170 172Q320-36 470 172${posts}`} stroke={INK} strokeWidth="13" /><path d={`M170 172Q320-36 470 172${posts}`} stroke="#d63d2e" strokeWidth="6" /></g>
      <path d="M0 172h640v16H0z" fill="#7f8d9c" {...wall} />

      <g>{[214, 426].map((x) => <g key={x}><path d={`M${x} 172v-60`} stroke={INK} strokeWidth="9" strokeLinecap="round" /><path d={`M${x} 172v-60`} stroke={SHINE} strokeWidth="4" strokeLinecap="round" /><circle cx={x} cy="104" r="12" fill="#ffe08a" stroke={INK} strokeWidth="4" /></g>)}</g>
      <g className={at(2)}><path d="M488 172v-46q0-10-10-10h-8v10" fill="none" stroke={INK} strokeWidth="14" strokeLinejoin="round" /><path d="M488 172v-46q0-10-10-10h-8v10" fill="none" stroke="#dbe6ee" strokeWidth="7" strokeLinejoin="round" /><path d="M480 106h16M488 106v12" stroke={INK} strokeWidth="6" strokeLinecap="round" /></g>
      <g className={`story-bike ${at(3)}`}><g transform="translate(262 79) scale(.45)"><Bicycle /></g></g>

      <path d="M14 172v-22h104v22" fill="none" stroke={INK} strokeWidth="6" /><path d="M8 142h116v10H8z" fill="#b5673a" {...wall} strokeWidth={4} />
      <g className={at(4)} stroke={INK} strokeWidth="3" strokeLinejoin="round"><path d="M18 141v-12l6-7 10 3 10-3 7 7v12z" fill={SHINE} /><path d="M57 141v-12l6-7 10 3 10-3 7 7v12z" fill={SHINE} /><path d="M26 129l7 6M43 129l-6 6M65 129l7 6M82 129l-6 6" stroke="#9fb0be" fill="none" /><path d="M98 116h16v25H98z" fill="#d63d2e" /><path d="M98 116h16v5H98z" fill={SILVER} /></g>

      <path d="M500 88l62-34 62 34z" fill="#2b7468" {...wall} /><rect x="510" y="88" width="104" height="84" fill="#fbe3b3" {...wall} />
      <g className={at(5)}><rect x="518" y="96" width="56" height="34" fill={PAPER} stroke={INK} strokeWidth="3" />{range(24).map((i) => <rect key={i} x={522 + (i % 8) * 6.2} y={101 + Math.floor(i / 8) * 8.6} width="5" height="7" fill={i === 11 ? '#ffb92e' : '#2b7468'} />)}</g>
      <g className={at(7)}><rect x="522" y="142" width="40" height="30" rx="3" fill="#2f74c9" stroke={INK} strokeWidth="3" />{[[530, 138], [541, 135], [552, 138]].map(([x, y]) => <ellipse key={x} cx={x} cy={y} rx="9" ry="5" fill="#e3e8ec" stroke={INK} strokeWidth="2.5" />)}</g>
      <rect x="580" y="112" width="28" height="60" fill="#8a5a3a" stroke={INK} strokeWidth="4" />

      <g className={at(6)} stroke={INK} strokeWidth="4" strokeLinejoin="round"><path d="M128 172l4-34h32l4 34z" fill="#ffb92e" /><path d="M136 138l6-16M150 138v-22M160 138l-4-14" stroke={IRON} strokeWidth="7" strokeLinecap="round" /></g>

      <g className={at(8)}><path d="M20 24q300 54 600 0" fill="none" stroke={INK} strokeWidth="3" />{range(11).map((i) => { const x = 60 + i * 52, y = 24 + 27 * (1 - ((x - 320) / 300) ** 2); return <path key={i} d={`M${x - 14} ${y}h28l-14 24z`} fill={['#d63d2e', '#ffb92e', '#2f74c9', '#3b9c4f'][i % 4]} stroke={INK} strokeWidth="3" strokeLinejoin="round" /> })}</g>
      <rect x="258" y="190" width="124" height="34" rx="6" fill="#22232e" {...wall} strokeWidth={4} /><text x="320" y="215" textAnchor="middle" fontSize="23" fontWeight="700" letterSpacing="3" className={`shop-sign ${at(8)}`}>OPEN</text>
    </svg>
  )
}
