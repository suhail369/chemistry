import { ELEMENTS } from '../content'
import { Frame, INK, PAPER, range, type SceneProps } from './frame'

/** Drawings for Pack 2, "Inside my body". */

const ink = { stroke: INK, strokeWidth: 5, strokeLinejoin: 'round', strokeLinecap: 'round' } as const
const SILVER = '#c5cfd8', SULFUR = '#f6d31f', SULFUR_EDGE = '#d9a90c', SKIN = '#b8764f'

const Pencil = ({ on }: SceneProps) => (
  <Frame sky="#2f74c9" on={on}>
    <path d="M22 34l262-14 12 214-268 10z" fill={PAPER} stroke={INK} strokeWidth="4" strokeLinejoin="round" />
    <path d="M52 176c4-58 44-62 40-20s-40 34-18 6 60-46 56-8-34 32-14 6 34-30 44-12" fill="none" stroke="#24252d" strokeWidth="8" strokeLinecap="round" className="pencil-line" />
    <g className="pencil-body">
      <g transform="translate(160 148) rotate(-40)">
        <path d="M46-19h120v38H46z" fill="#ffb92e" /><path d="M46-6h120v12H46z" fill="#e79a10" />
        <path d="M46-19L20-8v16l26 11q8-6 0-13 8-6 0-12 8-6 0-13z" fill="#f0cf9b" />
        <path d="M0 0l22-9v18z" fill="#24252d" />
        <path d="M166-19h16v38h-16z" fill="#a9b9a6" /><path d="M182-19h14q9 0 9 9V10q0 9-9 9h-14z" fill="#e58a86" />
        <path d="M0 0l46-19h150q9 0 9 9V10q0 9-9 9H46z" fill="none" {...ink} /><path d="M46-19v38M166-19v38M182-19v38" {...ink} strokeWidth={4} />
      </g>
    </g>
  </Frame>
)

const Gem = () => (
  <>
    <path d="M-52-14l24-30h56l24 30L0 48z" fill="#c9ecf7" />
    <path d="M-52-14h104L0 48z" fill="#8fd0e6" /><path d="M-20-14h40L0 48z" fill="#e6f8fd" />
    <path d="M-52-14l24-30h56l24 30L0 48zM-52-14h104M-28-44l8 30L0 48l20-62 8-30M-20-14L0-44l20 30" fill="none" {...ink} strokeWidth={4} />
  </>
)
const CarbonForms = ({ on }: SceneProps) => (
  <Frame sky="#f0dcc0" on={on}>
    <rect y="182" width="320" height="58" fill="#8a5a3a" />
    <path d="M28 186l10-52 34-30 42 8 26 34 2 40z" fill="#33353f" {...ink} />
    <path d="M38 134l36 14 40-36M74 148l-6 38M74 148l66 0" fill="none" stroke="#5d606d" strokeWidth="5" strokeLinejoin="round" strokeLinecap="round" />
    <g transform="translate(232 134) scale(1.08)"><Gem /></g>
    {[[166, 78, 12], [290, 66, 15], [298, 156, 9]].map(([x, y, r]) => <path key={x} d={`M${x} ${y - r}l${r * 0.28} ${r * 0.72} ${r * 0.72} ${r * 0.28}-${r * 0.72} ${r * 0.28}-${r * 0.28} ${r * 0.72}-${r * 0.28}-${r * 0.72}-${r * 0.72}-${r * 0.28} ${r * 0.72}-${r * 0.28}z`} fill="#fff" stroke={INK} strokeWidth="2.5" strokeLinejoin="round" className="kind-dot" />)}
  </Frame>
)

/** Carbon dots appear in the tree, the cat and the person. */
const carbonDots = [[62, 66], [92, 52], [78, 92], [110, 84], [44, 92], [84, 146], [150, 184], [166, 198], [147, 207], [256, 72], [236, 176], [262, 200], [282, 172]]
const Living = ({ on }: SceneProps) => (
  <Frame sky="#cfe8ea" on={on}>
    <path d="M0 204q80-20 160-8t160-6v50H0z" fill="#5aa469" />
    <path d="M70 118h26l6 88H62z" fill="#8a5a3a" {...ink} />
    <path d="M80 26c22-6 38 8 38 24 22 4 26 34 6 46-8 20-34 22-44 14-14 8-40 2-44-16-20-14-12-42 8-44 2-16 18-26 36-24z" fill="#3b9c4f" {...ink} />
    <path d="M136 214c-8-26 0-44 14-52l-2-22 14 10h12l14-10-2 24c12 10 14 30 6 50z" fill="#e5801a" {...ink} />
    <path d="M192 212q20-4 16-30" fill="none" stroke={INK} strokeWidth="15" strokeLinecap="round" /><path d="M192 212q20-4 16-30" fill="none" stroke="#e5801a" strokeWidth="6" strokeLinecap="round" />
    <path d="M160 160v4M174 160v4" stroke={INK} strokeWidth="5" strokeLinecap="round" /><path d="M163 170l4 3 4-3" fill="none" stroke={INK} strokeWidth="3.5" strokeLinecap="round" />
    <path d="M214 224c0-52 14-72 42-72s42 20 42 72z" fill="#d6578f" {...ink} />
    <circle cx="256" cy="108" r="37" fill={SKIN} {...ink} />
    <path d="M219 106c-4-46 70-54 76-4-22 2-44-6-50-18-4 12-14 20-26 22z" fill="#33231d" {...ink} />
    <path d="M244 112v5M270 112v5" stroke={INK} strokeWidth="6" strokeLinecap="round" /><path d="M247 127q10 8 20 0" fill="none" stroke={INK} strokeWidth="4" strokeLinecap="round" />
    {carbonDots.map(([x, y], i) => <circle key={x} cx={x} cy={y} r="8" fill="#24252d" stroke={PAPER} strokeWidth="3" className="kind-dot" style={{ animationDelay: `${i * 0.05}s` }} />)}
  </Frame>
)

const fingers = ['M96 128L84 62', 'M124 118L120 38', 'M152 118l4-78', 'M178 128l12-60']
const Hand = () => (
  <>
    {fingers.map((d) => <path key={d} d={d} />)}
    <path d="M92 168l-42-36" />
    <path d="M106 142h62v44h-62z" strokeWidth="52" /><path d="M137 190v56" strokeWidth="54" />
  </>
)
/** An X-ray plate slides over, so the bones inside the hand show. */
const Bones = ({ on }: SceneProps) => (
  <Frame sky="#f3d9a4" on={on}>
    <g fill="none" strokeLinecap="round" strokeLinejoin="round">
      <g stroke={INK} strokeWidth="36"><Hand /><path d="M106 142h62v44h-62z" strokeWidth="62" /><path d="M137 190v56" strokeWidth="64" /></g>
      <g stroke={SKIN} strokeWidth="26"><Hand /></g>
    </g>
    <path d="M232 92c-8-28 12-40 30-28 18-12 38 0 30 28-6 18-6 40-14 40-7 0-6-22-16-22s-9 22-16 22c-8 0-8-22-14-40z" fill="#fff" {...ink} />
    <g className="xray">
      <rect x="8" y="8" width="304" height="270" rx="14" fill="#13283d" {...ink} />
      <g fill="none" strokeLinecap="round" strokeLinejoin="round" stroke="#2b4d6d" strokeWidth="26"><Hand /></g>
      <g fill="none" stroke="#eef7fb" strokeWidth="11" strokeLinecap="round">
        <path d="M84 60l3 14M90 90l4 20M100 134l8 30" /><path d="M120 38v17M121 72l1 24M124 116l2 44" /><path d="M156 42l-1 15M154 74l-1 22M151 116l-3 44" /><path d="M190 68l-4 14M182 98l-4 14M174 130l-8 32" />
        <path d="M50 132l14 12M78 156l18 14" />
        <path d="M124 208v30M150 208v30" strokeWidth="14" />
      </g>
      {[[112, 184], [128, 178], [144, 178], [160, 184], [122, 192], [150, 192]].map(([x, y]) => <circle key={x} cx={x} cy={y} r="7" fill="#eef7fb" />)}
      <path d="M232 92c-8-28 12-40 30-28 18-12 38 0 30 28-6 18-6 40-14 40-7 0-6-22-16-22s-9 22-16 22c-8 0-8-22-14-40z" fill="#eef7fb" />
      <path d="M248 88q14-8 28 0-4 10-14 10t-14-10z" fill="#9db9cc" />
    </g>
  </Frame>
)

const Glow = ({ on }: SceneProps) => (
  <Frame sky="#10151d" on={on}>
    <rect y="194" width="320" height="46" fill="#1d2530" />
    <g className="glow-halo"><circle cx="160" cy="150" r="118" fill="#b9f27c" opacity=".1" /><circle cx="160" cy="150" r="88" fill="#b9f27c" opacity=".16" /><circle cx="160" cy="150" r="60" fill="#c9f79a" opacity=".3" /></g>
    <path d="M118 176l12-34 28-16 32 12 14 38z" fill="#6f7a70" className="glow-lump" stroke={INK} strokeWidth="4" strokeLinejoin="round" />
    <path d="M130 142l28 12 32-16M158 154l-4 22" fill="none" stroke="#10151d" strokeWidth="3" strokeLinejoin="round" opacity=".45" />
    <rect x="116" y="30" width="88" height="24" rx="6" fill="#4a5664" stroke="#7f8d9c" strokeWidth="4" />
    <path d="M114 54h92v12q22 10 22 34v78a16 16 0 0 1-16 16H108a16 16 0 0 1-16-16v-78q0-24 22-34z" fill="none" stroke="#7f8d9c" strokeWidth="5" strokeLinejoin="round" />
    <path d="M108 102v62" stroke="#dfe9f2" strokeWidth="7" strokeLinecap="round" opacity=".5" />
  </Frame>
)

const curls = [[62, 92, 24], [58, 128, 23], [70, 160, 21], [80, 62, 25], [112, 46, 26], [146, 48, 25], [172, 68, 23], [186, 98, 21], [188, 130, 20], [180, 158, 19]]
const Hair = ({ on }: SceneProps) => (
  <Frame sky="#f2a08a" on={on}>
    <path d="M70 240c2-34 22-48 54-48s52 14 54 48z" fill="#2f74c9" {...ink} />
    <g>{curls.map(([x, y, r]) => <circle key={x} cx={x} cy={y} r={r + 2} fill="#3a241b" stroke={INK} strokeWidth="5" />)}</g>
    <path d="M78 116c0-34 20-50 46-50s46 16 46 50c0 36-18 62-46 62s-46-26-46-62z" fill={SKIN} {...ink} />
    {curls.map(([x, y, r]) => <circle key={x} cx={x} cy={y} r={r - 1} fill="#3a241b" />)}
    <path d="M82 104c10-26 24-34 44-32 24 0 36 10 40 30-14-2-26-8-34-16-12 12-30 18-50 18z" fill="#3a241b" />
    <g fill="none" stroke="#6b4530" strokeWidth="5" strokeLinecap="round">{curls.map(([x, y, r]) => <path key={x} d={`M${x - r * 0.45} ${y + r * 0.2}a${r * 0.5} ${r * 0.5} 0 1 1 ${r * 0.75} ${r * 0.25}`} />)}</g>
    <path d="M107 122v7M143 122v7" stroke={INK} strokeWidth="7" strokeLinecap="round" /><path d="M110 150q15 11 30 0" fill="none" stroke={INK} strokeWidth="5" strokeLinecap="round" />
    <g className="zoom-lens">
      <path d="M190 74l30 14" stroke={INK} strokeWidth="3" strokeDasharray="6 7" />
      <circle cx="250" cy="112" r="58" fill={PAPER} stroke={INK} strokeWidth="6" />
      <path d="M214 146c30 4 16-26 36-32s14-36 38-32" fill="none" stroke="#3a241b" strokeWidth="25" strokeLinecap="round" />
      {[[222, 145], [240, 128], [252, 111], [266, 92], [284, 83]].map(([x, y]) => <circle key={x} cx={x} cy={y} r="6.5" fill={SULFUR} />)}
    </g>
    <g>{[214, 246, 278].map((x, i) => <g key={x}><path d={`M${x} 246v-${[34, 44, 36][i]}`} stroke={INK} strokeWidth="32" strokeLinecap="round" /><path d={`M${x} 246v-${[34, 44, 36][i]}`} stroke={SKIN} strokeWidth="22" strokeLinecap="round" /><path d={`M${x - 6} ${[217, 207, 215][i]}q6-16 12 0v9h-12z`} fill="#f6d3bf" /></g>)}</g>
  </Frame>
)

const Shard = ({ d, light }: { d: string; light: string }) => <><path d={d} fill={SULFUR} {...ink} strokeWidth={4} /><path d={light} fill="#fff08a" /></>
const Crystals = ({ on }: SceneProps) => (
  <Frame sky="#f7c9a0" on={on}>
    <g className="puff" fill="#fdf8ec" opacity=".9"><circle cx="196" cy="34" r="15" /><circle cx="216" cy="22" r="19" /><circle cx="242" cy="30" r="14" /></g>
    <path d="M96 190l84-130q14 10 34 0l98 130z" fill="#7a5a52" {...ink} />
    <path d="M180 60q14 10 34 0l12 16q-12 12-18 2-8 22-18 4-6 12-22-2z" fill="#d63d2e" stroke={INK} strokeWidth="4" strokeLinejoin="round" />
    <path d="M0 186h320v54H0z" fill="#5c4640" />
    <Shard d="M66 204l-20-52 20-34 26 20 6 66z" light="M58 152l8-22 12 9-4 40z" />
    <Shard d="M98 208l-8-86 28-40 28 34-4 92z" light="M102 124l16-26 8 11-8 66z" />
    <Shard d="M136 208l10-62 28-18 18 28-14 52z" light="M154 150l16-11 5 9-13 42z" />
    <path d="M34 210q80-16 174 0-20 14-88 14t-86-14z" fill={SULFUR_EDGE} {...ink} strokeWidth={4} />
  </Frame>
)

const Banana = ({ on }: SceneProps) => (
  <Frame sky="#bfe6ef" on={on}>
    <rect y="196" width="320" height="44" fill="#d6578f" /><ellipse cx="168" cy="212" rx="92" ry="15" fill={PAPER} {...ink} strokeWidth={4} />
    <g transform="translate(10 -8)">
      <path d="M176 28C110 70 104 160 186 218c20-4 22-12 14-20-44-48-36-108-4-154z" fill="#fff3c9" {...ink} />
      <path d="M150 66c-14 22-20 40-20 60" stroke="#ead48f" strokeWidth="5" fill="none" strokeLinecap="round" />
      <path d="M125.5 117C126 152 145 189 186 218c20-4 22-12 14-20-22-24-31-51-30.5-78z" fill="#ffcf33" {...ink} />
      <g className="peel-open">
        <path d="M126 112c-32 6-54 34-48 70 24-8 48-30 66-52z" fill="#ffcf33" {...ink} /><path d="M168 116c34-2 60 20 62 54-26-2-52-18-70-42z" fill="#ffcf33" {...ink} />
        <path d="M118 124c-16 10-26 24-28 40M182 126c14 6 26 16 32 30" stroke="#fff3c9" strokeWidth="5" fill="none" strokeLinecap="round" />
      </g>
      <g className="peel-shut">
        <path d="M176 28C110 70 104 160 186 218c20-4 22-12 14-20-44-48-36-108-4-154z" fill="#ffcf33" {...ink} />
        <path d="M168 48c-40 44-40 100 6 142" stroke="#e79a10" strokeWidth="5" fill="none" strokeLinecap="round" />
        <path d="M172 24l20-8 8 22-12 14z" fill="#8a5a3a" {...ink} />
      </g>
    </g>
  </Frame>
)

const SoftMetal = ({ on }: SceneProps) => (
  <Frame sky="#cfdcec" on={on}>
    <rect y="188" width="320" height="52" fill="#a8764a" /><rect y="188" width="320" height="8" fill="#c18d5d" />
    <path d="M58 188v-66q0-16 16-16h100v82z" fill={SILVER} {...ink} />
    <path d="M58 122q0-16 16-16h100v20H74q-10 0-10 10z" fill="#edf3f7" /><path d="M58 188v-66q0-16 16-16h100v82z" fill="none" {...ink} />
    <path d="M84 118h50" stroke="#fff" strokeWidth="6" strokeLinecap="round" />
    <g className="slice">
      <path d="M174 106h20q16 0 16 16v66h-36z" fill={SILVER} {...ink} /><path d="M174 106h12v82h-12z" fill="#f6fafc" {...ink} />
    </g>
    <g className="knife">
      <path d="M168 20h14v84q0 34-14 58z" fill="#8a9bb0" {...ink} /><path d="M172 26v116" stroke="#dbe5ee" strokeWidth="4" strokeLinecap="round" />
      <path d="M160-40h28v60h-28z" fill="#d63d2e" {...ink} />
    </g>
  </Frame>
)

const Milk = ({ on }: SceneProps) => (
  <Frame sky="#8fd0e6" on={on}>
    <rect y="190" width="320" height="50" fill="#d63d2e" />
    <path d={range(8).map((i) => `M${i * 40} 190h20v25h-20zM${i * 40 + 20} 215h20v25h-20z`).join('')} fill="#e8655a" />
    <path d="M52 52h104l-12 144a10 10 0 0 1-10 9H74a10 10 0 0 1-10-9z" fill="#dff1f7" />
    <path d="M57 90q24-9 47 0t47 0l-8 104a8 8 0 0 1-8 7H73a8 8 0 0 1-8-7z" fill="#fffdf6" />
    <path d="M57 90q24-9 47 0t47 0" stroke="#d8e6ea" strokeWidth="5" fill="none" strokeLinecap="round" />
    <path d="M52 52h104l-12 144a10 10 0 0 1-10 9H74a10 10 0 0 1-10-9z" fill="none" {...ink} />
    <path d="M70 66l8 104" stroke="#fff" strokeWidth="7" strokeLinecap="round" />
    <g className="zoom-lens">
      <path d="M158 116h28" stroke={INK} strokeWidth="3" strokeDasharray="6 7" />
      <circle cx="240" cy="110" r="62" fill="#2f74c9" stroke={INK} strokeWidth="6" />
      <g transform="rotate(-38 240 110)">
        <path d="M206 100h68M206 120h68" stroke={INK} strokeWidth="5" />
        <path d="M210 100c-4-16-26-12-22 4-10 4-8 18 2 18 0 14 20 14 22 0h56c2 14 22 14 22 0 10 0 12-14 2-18 4-16-18-20-22-4z" fill={PAPER} {...ink} />
      </g>
    </g>
  </Frame>
)

const nugget = 'M0-30l26 8 12 24-14 26-34 4-24-20 6-30z'
const CalciumMetal = ({ on }: SceneProps) => (
  <Frame sky="#d9e6d2" on={on}>
    <rect y="184" width="320" height="56" fill="#6f8f86" />
    <path d="M46 170h228q-14 40-46 40H92q-32 0-46-40z" fill="#2f74c9" {...ink} />
    {[[112, 142, 1, -8], [206, 142, 1.05, 20], [160, 108, 1.15, 60]].map(([x, y, s, r]) => (
      <g key={x} transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
        <path d={nugget} fill="#dadfe2" {...ink} /><path d="M0-30l26 8 12 24-22-4-16-28z" fill="#f7fafb" /><path d="M16-2l8 30-34 4z" fill="#aeb8bf" /><path d={nugget} fill="none" {...ink} />
      </g>
    ))}
    <path d="M40 170h240" {...ink} strokeWidth={8} />
  </Frame>
)

const SpoonShape = () => (
  <>
    <path d="M-86 0c0-20 20-28 42-24 14 3 22 14 34 17H92a7 7 0 0 1 0 14H-10c-12 3-20 14-34 17-22 4-42-4-42-24z" fill={SILVER} {...ink} />
    <path d="M-72-2c2-10 14-14 28-11" stroke="#fff" strokeWidth="6" strokeLinecap="round" fill="none" /><path d="M10-2h70" stroke="#fff" strokeWidth="3.5" strokeLinecap="round" />
  </>
)
const Spoon = ({ on }: SceneProps) => (
  <Frame sky="#2b7468" on={on}>
    <path d="M0 0h320v240H0z" fill="#2b7468" /><circle cx="160" cy="124" r="96" fill={PAPER} {...ink} strokeWidth={4} /><circle cx="160" cy="124" r="70" fill="none" stroke="#dfd3b8" strokeWidth="5" />
    <g transform="translate(160 124) rotate(-32) scale(1.35)"><SpoonShape /></g>
  </Frame>
)

/** The same wires and bulb with a metal, then with sulfur, so the difference is the only thing that changes. */
const Circuit = ({ on, metal }: SceneProps & { metal: boolean }) => (
  <Frame sky={metal ? '#24506b' : '#22303a'} on={on}>
    <rect y="206" width="320" height="34" fill="#8a5a3a" />
    {/* Out of the battery, through the thing being tested, to one side of the bulb, and back from the other. */}
    <path d="M62 156V90h40M204 90h94v98h-42" fill="none" stroke={INK} strokeWidth="11" strokeLinejoin="round" /><path d="M62 156V90h40M204 90h94v98h-42" fill="none" stroke="#d63d2e" strokeWidth="5" strokeLinejoin="round" />
    <path d="M94 196h52v-8h88" fill="none" stroke={INK} strokeWidth="11" strokeLinejoin="round" /><path d="M94 196h52v-8h88" fill="none" stroke="#3b9c4f" strokeWidth="5" strokeLinejoin="round" />
    <rect x="30" y="152" width="66" height="56" rx="6" fill="#ffb92e" {...ink} /><path d="M30 178h66v24a6 6 0 0 1-6 6H36a6 6 0 0 1-6-6z" fill="#24252d" /><path d="M54 165h16M62 157v16" stroke={INK} strokeWidth="4.5" strokeLinecap="round" />
    {metal && <><circle cx="244" cy="130" r="50" fill="#ffd968" opacity=".22" /><circle cx="244" cy="130" r="42" fill="#ffd968" opacity=".35" />{[-32, 0, 32].map((r) => <path key={r} d="M244 34v-16" stroke="#ffd968" strokeWidth="6" strokeLinecap="round" transform={`rotate(${r} 244 130)`} />)}</>}
    <path d="M230 176v-16c-14-8-20-20-20-34a34 34 0 0 1 68 0c0 14-6 26-20 34v16z" fill={metal ? '#ffe58a' : '#5b6a74'} {...ink} /><path d="M230 176h28v18h-28z" fill="#a9b9a6" {...ink} />
    <path d="M234 156v-22l10 8 10-8v22" fill="none" stroke={metal ? '#d63d2e' : '#2b363d'} strokeWidth="4" strokeLinejoin="round" />
    {metal ? <g transform="translate(146 90) scale(.68)"><SpoonShape /></g>
      : <g transform="translate(146 92) scale(.9)"><path d="M-62 14l10-32 30-18 34 8 34-6 16 28-14 26-60 8z" fill={SULFUR} {...ink} /><path d="M-52-18l32 14 32-24M-20-4l-6 30M-20-4l54 6 26-8" fill="none" stroke={SULFUR_EDGE} strokeWidth="4" strokeLinejoin="round" /></g>}
  </Frame>
)

/** Metals are silver. The eight elements met before the first metal are gold. */
const KNOWN = ['H', 'He', 'C', 'N', 'O', 'Ne', 'P', 'S']
const MetalMap = ({ on }: SceneProps) => (
  <Frame sky="#0e4a42" on={on}>
    {ELEMENTS.map((e) => {
      const known = KNOWN.includes(e.symbol)
      const x = 16 + (e.col - 1) * 16, y = 34 + (e.row - 1) * 18 + (e.row > 7 ? 8 : 0)
      return (
        <g key={e.symbol}>
          <rect x={x} y={y} width="14.5" height="16.5" rx="2.5" fill={known ? '#ffb92e' : e.kind === 'metal' ? '#d5dee5' : '#1f6b5f'} />
          {known && <text x={x + 7.2} y={y + 12} fontSize={e.symbol.length > 1 ? 9 : 11} fontWeight="700" textAnchor="middle" fill={INK}>{e.symbol}</text>}
        </g>
      )
    })}
  </Frame>
)

export const BODY_SCENES = {
  pencil: Pencil, 'carbon-forms': CarbonForms, living: Living, bones: Bones, glow: Glow, hair: Hair, crystals: Crystals, banana: Banana,
  'soft-metal': SoftMetal, milk: Milk, 'calcium-metal': CalciumMetal, spoon: Spoon, 'metal-map': MetalMap,
  'circuit-metal': (p: SceneProps) => <Circuit {...p} metal />, 'circuit-sulfur': (p: SceneProps) => <Circuit {...p} metal={false} />,
}

/** The body museum gets one step closer to opening with every task. */
export const Museum = ({ ready }: { ready: number }) => {
  const at = (n: number) => (ready >= n ? 'is-ready' : 'not-ready')
  return (
    <svg viewBox="0 0 640 300" preserveAspectRatio="xMidYMid slice" className="shop" aria-hidden="true" focusable="false">
      <rect width="640" height="300" fill="#e9c98f" /><rect y="244" width="640" height="56" fill="#8a5a3a" /><rect y="238" width="640" height="10" fill={PAPER} stroke={INK} strokeWidth="3" />
      <rect x="196" y="27" width="248" height="44" rx="8" fill="#22232e" stroke={INK} strokeWidth="5" />
      <text x="320" y="58" textAnchor="middle" fontSize="25" fontWeight="700" letterSpacing="2" className={`shop-sign ${at(8)}`}>BODY MUSEUM</text>

      <rect x="42" y="44" width="116" height="204" rx="8" fill="#2b7468" stroke={INK} strokeWidth="5" />
      <g className={at(1)} fill="none" strokeLinecap="round" strokeLinejoin="round">
        {[[INK, 13], [PAPER, 7]].map(([stroke, w]) => (
          <g key={w} stroke={stroke as string} strokeWidth={w}>
            <path d="M100 104v64M80 118h40M83 132h34M86 146h28M82 174q18 12 36 0" /><path d="M78 118l-12 32 4 30M122 118l12-34-6-26" /><path d="M88 180l-4 28 2 28M112 180l4 28-2 28" />
          </g>
        ))}
        <path d="M100 58c16 0 22 10 22 22 0 9-5 12-8 14v8H86v-8c-3-2-8-5-8-14 0-12 6-22 22-22z" fill={PAPER} stroke={INK} strokeWidth="4" /><circle cx="92" cy="82" r="5" fill={INK} /><circle cx="109" cy="82" r="5" fill={INK} />
      </g>

      <g className={at(5)}><rect x="186" y="80" width="118" height="60" fill={PAPER} stroke={INK} strokeWidth="4" />{range(40).map((i) => <rect key={i} x={194 + (i % 10) * 10.4} y={87 + Math.floor(i / 10) * 12} width="8.4" height="9.5" rx="1.5" fill={i === 27 ? '#ffb92e' : '#2b7468'} />)}</g>

      <rect x="188" y="206" width="114" height="42" fill="#b5673a" stroke={INK} strokeWidth="5" />
      <g className={at(6)}><path d="M206 168c4 26 34 38 66 26 6-4 4-10 0-11-24 4-44-4-54-20z" fill="#ffcf33" stroke={INK} strokeWidth="4" strokeLinejoin="round" /><path d="M212 160c8 24 36 32 62 18 5-5 2-10-3-10-20 5-38-2-46-16z" fill="#ffd94f" stroke={INK} strokeWidth="4" strokeLinejoin="round" /><path d="M210 164l2-14 12 0-4 14z" fill="#8a5a3a" stroke={INK} strokeWidth="3.5" strokeLinejoin="round" /></g>
      <g className={at(2)}><rect x="222" y="214" width="46" height="27" rx="4" fill={PAPER} stroke={INK} strokeWidth="3.5" /><text x="245" y="235" textAnchor="middle" fontSize="21" fontWeight="800" fill={INK}>K</text></g>

      <g className={at(3)}><path d="M368 71v14" stroke={INK} strokeWidth="4" /><circle cx="368" cy="114" r="33" fill="#8fd0e6" opacity=".7" stroke={INK} strokeWidth="4" />{[[358, 104], [374, 100], [384, 113], [377, 126], [361, 128], [352, 116]].map(([x, y]) => <circle key={x} cx={x} cy={y} r="7.5" fill="#d63d2e" stroke={INK} strokeWidth="2.5" />)}</g>

      <rect x="326" y="164" width="92" height="84" fill="#cfe8ea" opacity=".65" /><g className={at(4)}><g transform="translate(55.8 34.8) scale(.85)"><path d="M340 232l-4-24 12-14 14 10 4-28 16-12 14 18-2 22 12-8 6 14-8 22z" fill={SULFUR} stroke={INK} strokeWidth="4" strokeLinejoin="round" /><path d="M362 204l4 28M394 204l-6 28M382 164l-4 34" stroke={SULFUR_EDGE} strokeWidth="4" strokeLinecap="round" /></g></g>
      <rect x="326" y="164" width="92" height="84" fill="none" stroke={INK} strokeWidth="5" /><path d="M338 176v30" stroke="#fff" strokeWidth="6" strokeLinecap="round" /><rect x="320" y="232" width="104" height="16" fill="#b5673a" stroke={INK} strokeWidth="4" />

      <rect x="456" y="84" width="142" height="164" rx="6" fill="#d08350" stroke={INK} strokeWidth="5" /><rect x="466" y="94" width="122" height="66" fill="#8a4c28" /><rect x="466" y="170" width="122" height="66" fill="#8a4c28" />
      <g className={at(7)}>
        <g fill="#d5dee5" stroke={INK} strokeWidth="3.5" strokeLinejoin="round"><path d="M476 160v-22l12-10 18 4 4 28zM516 160v-30h26v30zM550 160l6-28 20 4 6 24z" /></g><path d="M484 140l8-6M523 137h12M560 139h9" stroke="#fff" strokeWidth="4" strokeLinecap="round" />
        <g stroke={INK} strokeWidth="3.5" strokeLinejoin="round"><path d="M476 236l4-26 16-8 14 34z" fill="#33353f" /><path d="M516 236l4-34 12-10 12 14v30z" fill={SULFUR} /><path d="M552 236l4-22 14-10 14 32z" fill="#c4553f" /></g>
      </g>
    </svg>
  )
}
