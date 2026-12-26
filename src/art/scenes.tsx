import { AtomDelivery, atomArt, AtomWorkshop } from './atoms'
import { BigOrder, shellArt, ShellBoxes } from './shells'
import type { ReactNode } from 'react'
import { BODY_SCENES, Museum } from './body'
import { Frame, range, type SceneProps } from './frame'
import { BUILDER_SCENES, NewBridge } from './builders'
import { GADGET_SCENES, NightTown } from './gadgets'
import { House, KITCHEN_SCENES } from './kitchen'
import { TREASURE_SCENES, TreasureShip } from './treasure'

const Sun = ({ on }: SceneProps) => (
  <Frame sky="#14324f" on={on}>
    {[[40, 44], [84, 20], [270, 36], [292, 120], [30, 170], [70, 212], [250, 210], [226, 24]].map(([x, y]) => <circle key={x} cx={x} cy={y} r="2.5" fill="#cfe3f2" />)}
    <g className="sun-rays">
      {range(12).map((i) => <rect key={i} x="155" y="14" width="10" height="30" rx="5" fill="#ffb92e" transform={`rotate(${i * 30} 160 120)`} />)}
    </g>
    <circle cx="160" cy="120" r="66" fill="#ffb92e" />
    <circle cx="160" cy="120" r="66" fill="#ffd968" className="sun-glow" />
    <path d="M108 104q16-14 34-2t36-4 34 4M112 140q18 12 36 0t34 2 26-6" stroke="#e98a15" strokeWidth="7" strokeLinecap="round" fill="none" />
  </Frame>
)

const Water = ({ on }: SceneProps) => (
  <Frame sky="#f7dfae" on={on}>
    <rect y="186" width="320" height="54" fill="#b5673a" />
    <rect y="186" width="320" height="7" fill="#d08350" />
    <path d="M108 44h104l-12 146a10 10 0 0 1-10 9h-60a10 10 0 0 1-10-9z" fill="#ffffff" opacity=".55" />
    <path d="M113 92q24-10 47 0t47 0l-8 96a8 8 0 0 1-8 7h-62a8 8 0 0 1-8-7z" fill="#3d9fd1" className="water-body" />
    <path d="M113 92q24-10 47 0t47 0" stroke="#d9f2fc" strokeWidth="5" fill="none" strokeLinecap="round" />
    <path d="M108 44h104l-12 146a10 10 0 0 1-10 9h-60a10 10 0 0 1-10-9z" fill="none" stroke="#17261f" strokeWidth="5" strokeLinejoin="round" />
    <path d="M126 62l7 92" stroke="#fff" strokeWidth="7" strokeLinecap="round" opacity=".8" />
  </Frame>
)

const Balloon = ({ on }: SceneProps) => (
  <Frame sky="#cfe8ea" on={on}>
    <rect y="196" width="320" height="44" fill="#8a5a3a" />
    <rect x="222" y="34" width="70" height="88" rx="4" fill="#fdf8ec" stroke="#17261f" strokeWidth="4" />
    <path d="M257 34v88M222 78h70" stroke="#17261f" strokeWidth="4" />
    <g fill="#e5801a" stroke="#17261f" strokeWidth="4" strokeLinejoin="round">
      <path d="M46 96h12v112H46zM98 150h12v58H98z" />
      <path d="M44 142h70v14H44zM46 96h12v50H46z" />
    </g>
    <g className="balloon-rise">
      <path d="M160 128q-14 26-4 44t-46-24" stroke="#17261f" strokeWidth="3" fill="none" className="balloon-string" />
      <path d="M160 128q-10 22 2 40t-4 40" stroke="#17261f" strokeWidth="3" fill="none" className="balloon-string-free" />
      <path d="M160 24c34 0 54 25 54 52 0 28-26 46-54 52-28-6-54-24-54-52 0-27 20-52 54-52z" fill="#d63d2e" stroke="#17261f" strokeWidth="5" />
      <path d="M152 126h16l5 12h-26z" fill="#d63d2e" stroke="#17261f" strokeWidth="4" strokeLinejoin="round" />
      <path d="M128 66q4-20 22-25" stroke="#fff" strokeWidth="8" strokeLinecap="round" fill="none" opacity=".75" />
    </g>
  </Frame>
)

/** 8 of 10 dots are nitrogen, which matches its share of the air. */
const airDots = [[216, 82], [240, 74], [262, 88], [204, 106], [230, 100], [254, 112], [276, 108], [218, 128], [242, 136], [264, 134]]
const Air = ({ on }: SceneProps) => (
  <Frame sky="#8fd0e6" on={on}>
    <path d="M0 200q60-26 130-8t190-10v58H0z" fill="#5aa469" />
    <g fill="#fdf8ec"><circle cx="58" cy="56" r="17" /><circle cx="82" cy="48" r="23" /><circle cx="108" cy="58" r="16" /><rect x="44" y="56" width="78" height="17" rx="8" /></g>
    <g className="kite">
      <path d="M108 100l36 20-22 44-36-24z" fill="#ffb92e" stroke="#17261f" strokeWidth="4" strokeLinejoin="round" />
      <path d="M108 100l14 64M86 140l58-20" stroke="#17261f" strokeWidth="3" />
      <path d="M122 164q-6 18 8 26t-4 26" stroke="#17261f" strokeWidth="3" fill="none" />
    </g>
    <g className="air-lens">
      <circle cx="240" cy="106" r="58" fill="#fdf8ec" stroke="#17261f" strokeWidth="6" />
      {airDots.map(([x, y], i) => <circle key={i} cx={x} cy={y} r="8.5" fill={i === 2 || i === 7 ? '#d63d2e' : '#2f74c9'} />)}
      <path d="M282 150l22 26" stroke="#17261f" strokeWidth="12" strokeLinecap="round" />
    </g>
  </Frame>
)

const Swimmer = ({ on }: SceneProps) => (
  <Frame sky="#bfe6ef" on={on}>
    <g className="breath" stroke="#fdf8ec" strokeWidth="8" strokeLinecap="round" fill="none">
      <path d="M306 40q-40-10-58 14t-34 34" /><path d="M308 78q-34-8-50 8t-40 18" /><path d="M300 112q-30-4-46 4t-34 4" />
    </g>
    <path d="M42 150q14-54 62-42l26 20-14 22q-26-20-44 14z" fill="#b8764f" stroke="#17261f" strokeWidth="5" strokeLinejoin="round" />
    <circle cx="166" cy="112" r="42" fill="#b8764f" stroke="#17261f" strokeWidth="5" />
    <path d="M124 108a42 42 0 0 1 82-12q-40-14-82 12z" fill="#e8452c" stroke="#17261f" strokeWidth="5" strokeLinejoin="round" />
    <rect x="170" y="100" width="34" height="17" rx="8" fill="#a9dcec" stroke="#17261f" strokeWidth="5" />
    <path d="M126 108h44" stroke="#17261f" strokeWidth="5" />
    <ellipse cx="196" cy="131" rx="6" ry="4" fill="#17261f" className="mouth" />
    <path d="M0 154q20-16 40 0t40 0 40 0 40 0 40 0 40 0 40 0 40 0v86H0z" fill="#2f86bd" />
    <path d="M0 186q20-14 40 0t40 0 40 0 40 0 40 0 40 0 40 0 40 0" stroke="#7cc4e2" strokeWidth="6" fill="none" />
    <path d="M0 214q20-14 40 0t40 0 40 0 40 0 40 0 40 0 40 0 40 0" stroke="#5aaed4" strokeWidth="6" fill="none" />
  </Frame>
)

const Sign = ({ on }: SceneProps) => (
  <Frame sky="#22232e" on={on}>
    <path d={range(6).map((r) => `M0 ${r * 40 + 20}h320`).join('') + range(6).map((r) => `M${r % 2 ? 40 : 80} ${r * 40 + 20}v40M${r % 2 ? 140 : 180} ${r * 40 + 20}v40M${r % 2 ? 240 : 280} ${r * 40 + 20}v40`).join('')} stroke="#31333f" strokeWidth="4" />
    <rect x="28" y="62" width="264" height="116" rx="18" fill="#191a22" stroke="#4a4c5a" strokeWidth="5" />
    <path d="M90 62V26M230 62V26" stroke="#4a4c5a" strokeWidth="6" />
    <g fill="none" strokeLinecap="round" strokeLinejoin="round">
      <g className="tube-halo" stroke="#ff4b1f" strokeWidth="22" opacity=".35"><Tube /></g>
      <g className="tube" strokeWidth="9"><Tube /></g>
      <g className="tube-core" stroke="#ffe3d2" strokeWidth="3"><Tube /></g>
    </g>
  </Frame>
)
/** "OPEN" bent from glass tube. */
const Tube = () => (
  <>
    <path d="M74 92c17 0 24 12 24 28s-7 28-24 28-24-12-24-28 7-28 24-28z" />
    <path d="M118 148V92h18c22 0 22 32 0 32h-18" />
    <path d="M206 92h-32v56h32M174 120h24" />
    <path d="M226 148V92l34 56V92" />
  </>
)

const Jar = ({ on }: SceneProps) => (
  <Frame sky="#dfe9df" on={on}>
    <rect y="196" width="320" height="44" fill="#a9b9a6" />
    <rect x="122" y="24" width="76" height="26" rx="6" fill="#c99a63" stroke="#17261f" strokeWidth="5" />
    <path d="M118 50h84v14q24 10 24 36v88a18 18 0 0 1-18 18h-96a18 18 0 0 1-18-18v-88q0-26 24-36z" fill="#fff" opacity=".5" />
    <path d="M118 50h84v14q24 10 24 36v88a18 18 0 0 1-18 18h-96a18 18 0 0 1-18-18v-88q0-26 24-36z" fill="none" stroke="#17261f" strokeWidth="5" strokeLinejoin="round" />
    <path d="M112 104v74" stroke="#fff" strokeWidth="9" strokeLinecap="round" />
    <path d="M206 160v18" stroke="#fff" strokeWidth="7" strokeLinecap="round" />
  </Frame>
)

const Gas = ({ on }: SceneProps) => (
  <Frame sky="#e9e3f0" on={on}>
    <rect x="46" y="34" width="228" height="172" rx="16" fill="#fdf8ec" stroke="#17261f" strokeWidth="6" />
    {range(14).map((i) => (
      <circle key={i} cx={78 + ((i * 67) % 168)} cy={62 + ((i * 41) % 118)} r="9" fill="#2f74c9" className="gas-dot"
        style={{ '--dx': `${160 - (78 + ((i * 67) % 168))}px`, '--dy': `${120 - (62 + ((i * 41) % 118))}px`, animationDelay: `${(i % 7) * 0.12}s` } as React.CSSProperties} />
    ))}
  </Frame>
)

const Ice = ({ on }: SceneProps) => (
  <Frame sky="#cfe0ee" on={on}>
    <rect y="190" width="320" height="50" fill="#8fa9bd" />
    <path d="M96 92l66-34 66 34v74l-66 34-66-34z" fill="#d9f2fc" stroke="#17261f" strokeWidth="5" strokeLinejoin="round" />
    <path d="M96 92l66 32 66-32M162 124v76" stroke="#17261f" strokeWidth="4" fill="none" strokeLinejoin="round" />
    <path d="M96 92l66 32v76l-66-34z" fill="#9ed3ea" opacity=".7" />
    <path d="M112 116l26 13M112 136l14 7M182 146l28-14" stroke="#fff" strokeWidth="6" strokeLinecap="round" />
  </Frame>
)

const Pour = ({ on }: SceneProps) => (
  <Frame sky="#f7dfae" on={on}>
    <rect y="200" width="320" height="40" fill="#b5673a" />
    <g transform="rotate(38 110 70)">
      <path d="M66 30h84l-6 86a10 10 0 0 1-10 9H82a10 10 0 0 1-10-9z" fill="#fff" opacity=".6" />
      <path d="M66 30h84l-6 86a10 10 0 0 1-10 9H82a10 10 0 0 1-10-9z" fill="none" stroke="#17261f" strokeWidth="5" strokeLinejoin="round" />
      <path d="M68 48q-30 4-26 34t32 22" fill="none" stroke="#17261f" strokeWidth="8" />
    </g>
    <path d="M168 74q28 10 30 46v48" stroke="#3d9fd1" strokeWidth="17" strokeLinecap="round" fill="none" className="stream" />
    <path d="M156 118h88l-9 78a9 9 0 0 1-9 8h-52a9 9 0 0 1-9-8z" fill="#fff" opacity=".45" />
    <path d="M161 158q20-8 39 0t39 0l-5 38a8 8 0 0 1-8 7h-52a8 8 0 0 1-8-7z" fill="#3d9fd1" />
    <path d="M156 118h88l-9 78a9 9 0 0 1-9 8h-52a9 9 0 0 1-9-8z" fill="none" stroke="#17261f" strokeWidth="5" strokeLinejoin="round" />
  </Frame>
)

const kinds = ['#d63d2e', '#2f74c9', '#ffb92e', '#3b9c4f', '#d6578f']
const AtomsZoom = ({ on }: SceneProps) => (
  <Frame sky="#cfe8ea" on={on}>
    <path d="M96 40c34 0 54 25 54 52 0 28-26 46-54 52-28-6-54-24-54-52 0-27 20-52 54-52z" fill="#d63d2e" stroke="#17261f" strokeWidth="5" />
    <path d="M96 146q-12 30 4 70" stroke="#17261f" strokeWidth="3" fill="none" />
    <circle cx="126" cy="96" r="12" fill="none" stroke="#17261f" strokeWidth="4" />
    <path d="M136 88l66-42M134 106l56 74" stroke="#17261f" strokeWidth="3" strokeDasharray="6 7" />
    <g className="zoom-lens">
      <circle cx="230" cy="116" r="74" fill="#fdf8ec" stroke="#17261f" strokeWidth="6" />
      {[[196, 84], [226, 70], [258, 82], [182, 114], [212, 106], [243, 110], [274, 114], [196, 140], [228, 142], [260, 144], [214, 170], [246, 172]].map(([x, y], i) => (
        <circle key={i} cx={x} cy={y} r="12.5" fill={i % 3 ? '#d63d2e' : '#2f74c9'} stroke="#17261f" strokeWidth="2.5" />
      ))}
    </g>
  </Frame>
)

const AtomsKinds = ({ on }: SceneProps) => (
  <Frame sky="#0e4a42" on={on}>
    {kinds.map((fill, k) => (
      <g key={fill}>
        <rect x={20 + k * 57} y="40" width="50" height="160" rx="10" fill="#0a3832" stroke="#2b7468" strokeWidth="3" />
        {range(4).map((i) => <circle key={i} cx={45 + k * 57} cy={66 + i * 36} r={9 + k * 1.8} fill={fill} stroke="#fdf8ec" strokeWidth="2.5" className="kind-dot" style={{ animationDelay: `${k * 0.08 + i * 0.05}s` }} />)}
      </g>
    ))}
  </Frame>
)


const TileNumber = ({ on }: SceneProps) => (
  <Frame sky="#0e4a42" on={on}>
    <rect x="36" y="44" width="132" height="156" rx="16" fill="#c98300" />
    <rect x="36" y="36" width="132" height="152" rx="16" fill="#ffb92e" />
    <text x="54" y="80" fontSize="38" fontWeight="800" fill="#17261f">2</text>
    <circle cx="66" cy="67" r="25" fill="none" stroke="#d63d2e" strokeWidth="6" />
    <text x="102" y="152" fontSize="66" fontWeight="700" textAnchor="middle" fill="#17261f">He</text>
    <path d="M94 62h92" stroke="#fdf8ec" strokeWidth="5" strokeDasharray="8 8" />
    <circle cx="236" cy="112" r="54" fill="#fdf8ec" opacity=".22" /><circle cx="236" cy="112" r="38" fill="#fdf8ec" opacity=".3" />
    <circle cx="224" cy="106" r="17" fill="#d63d2e" stroke="#fdf8ec" strokeWidth="4" /><circle cx="250" cy="120" r="17" fill="#d63d2e" stroke="#fdf8ec" strokeWidth="4" />
  </Frame>
)

const Column = ({ on }: SceneProps) => (
  <Frame sky="#0e4a42" on={on}>
    {range(5).flatMap((r) => range(8).map((c) => {
      const gone = (r === 0 && c > 0 && c < 7) || (r > 0 && r < 3 && c === 2)
      return gone ? null : <rect key={`${r}${c}`} x={18 + c * 28} y={24 + r * 40} width="24" height="34" rx="5" fill="#16584e" />
    }))}
    <rect x="236" y="12" width="70" height="216" rx="14" fill="#fdf8ec" opacity=".16" />
    {['He', 'Ne'].map((s, i) => (
      <g key={s}>
        <rect x="244" y={24 + i * 62} width="54" height="54" rx="9" fill="#c98300" />
        <rect x="244" y={20 + i * 62} width="54" height="52" rx="9" fill="#ffb92e" />
        <text x="271" y={55 + i * 62} fontSize="26" fontWeight="700" textAnchor="middle" fill="#17261f">{s}</text>
      </g>
    ))}
    {range(2).map((i) => <rect key={i} x="244" y={146 + i * 40} width="54" height="32" rx="7" fill="#1c6a5e" />)}
  </Frame>
)

/** The balloon shop gets one step closer to opening with every task. */
const Shop = ({ ready }: { ready: number }) => {
  const at = (n: number) => (ready >= n ? 'is-ready' : 'not-ready')
  return (
    <svg viewBox="0 0 640 300" preserveAspectRatio="xMidYMid slice" className="shop" aria-hidden="true" focusable="false">
      <rect width="640" height="300" fill="#8fd0e6" />
      <rect y="262" width="640" height="38" fill="#8b8f86" />
      <rect x="90" y="54" width="460" height="210" fill="#f2c9a0" stroke="#17261f" strokeWidth="5" />
      <g className={at(2)}><path d="M80 96h480l22 40H58z" fill="#d63d2e" stroke="#17261f" strokeWidth="5" strokeLinejoin="round" />{range(5).map((i) => <path key={i} d={`M${122 + i * 96} 96h48l6 40h-60z`} fill="#fdf8ec" />)}</g>
      <rect x="200" y="22" width="240" height="56" rx="10" fill="#22232e" stroke="#17261f" strokeWidth="5" />
      <text x="320" y="61" textAnchor="middle" fontSize="32" fontWeight="700" letterSpacing="3" className={`shop-sign ${at(5)}`}>BALLOONS</text>
      <rect x="118" y="152" width="210" height="94" className={`shop-window ${at(3)}`} stroke="#17261f" strokeWidth="5" />
      <rect x="410" y="152" width="96" height="112" fill="#2f74c9" stroke="#17261f" strokeWidth="5" />
      <rect x="424" y="166" width="68" height="44" fill="#a9dcec" stroke="#17261f" strokeWidth="4" />
      <circle cx="422" cy="226" r="5" fill="#ffb92e" />
      <g className={`shop-rise ${at(1)}`}>
        {[[150, '#d63d2e'], [184, '#ffb92e'], [218, '#3b9c4f']].map(([x, f]) => <g key={x}><path d={`M${x} 206v36`} stroke="#17261f" strokeWidth="2.5" /><ellipse cx={x as number} cy="188" rx="15" ry="19" fill={f as string} stroke="#17261f" strokeWidth="3.5" /></g>)}
      </g>
      <g className={at(6)}><rect x="250" y="164" width="62" height="42" fill="#fdf8ec" stroke="#17261f" strokeWidth="3" />{range(12).map((i) => <rect key={i} x={256 + (i % 6) * 9} y={171 + Math.floor(i / 6) * 14} width="7" height="10" fill={i === 5 ? '#ffb92e' : '#2b7468'} />)}</g>
      <g className={at(4)}><rect x="252" y="214" width="24" height="28" rx="3" fill="#ffb92e" stroke="#17261f" strokeWidth="3" /><rect x="282" y="214" width="24" height="28" rx="3" fill="#d6578f" stroke="#17261f" strokeWidth="3" /></g>
      <g className={at(7)}>{[340, 520].map((x) => <g key={x}><rect x={x} y="238" width="34" height="26" fill="#b5673a" stroke="#17261f" strokeWidth="4" /><circle cx={x + 17} cy="222" r="19" fill="#3b9c4f" stroke="#17261f" strokeWidth="4" /></g>)}</g>
      <g className={at(8)}><rect x="430" y="172" width="56" height="30" rx="5" fill="#fdf8ec" stroke="#17261f" strokeWidth="3" /><text x="458" y="193" textAnchor="middle" fontSize="17" fontWeight="800" fill="#d63d2e">OPEN</text></g>
    </svg>
  )
}

const SCENES: Record<string, (p: SceneProps) => ReactNode> = {
  sun: Sun, water: Water, balloon: Balloon, air: Air, swimmer: Swimmer, sign: Sign, jar: Jar, gas: Gas, ice: Ice, pour: Pour,
  'atoms-zoom': AtomsZoom, 'atoms-kinds': AtomsKinds, 'tile-number': TileNumber, column: Column, ...BODY_SCENES, ...KITCHEN_SCENES, ...BUILDER_SCENES, ...TREASURE_SCENES, ...GADGET_SCENES,
}
export const sceneNames = Object.keys(SCENES)

export function Scene({ name, on = true }: { name: string; on?: boolean }) {
  const Drawing = SCENES[name]
  return Drawing ? <Drawing on={on} /> : atomArt(name) ?? shellArt(name)
}

/** Pack Challenge pictures. `ready` counts finished tasks, from 0 to 8. */
const STORIES: Record<string, (p: { ready: number }) => ReactNode> = { shop: Shop, museum: Museum, house: House, 'new-bridge': NewBridge, 'treasure-ship': TreasureShip, 'night-town': NightTown, 'atom-workshop': AtomWorkshop, 'atom-delivery': AtomDelivery, 'shell-boxes': ShellBoxes, 'big-order': BigOrder }
export const storyNames = Object.keys(STORIES)

export function StoryPicture({ name, ready }: { name: string; ready: number }) {
  const Drawing = STORIES[name]
  return Drawing ? <Drawing ready={ready} /> : null
}
