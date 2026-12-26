import { Lens, Star } from './builders'
import { Frame, INK, PAPER, range, type SceneProps } from './frame'
import { Bowl } from './kitchen'

/** Drawings for Pack 5, "Treasure". */

const ink = { stroke: INK, strokeWidth: 5, strokeLinejoin: 'round', strokeLinecap: 'round' } as const
const SILVER = '#c5cfd8', SHINE = '#eef4f8', STEEL = '#8b98a5', GOLD = '#ffc531', GOLD_DARK = '#d18f12', COPPER = '#d98a4e', COPPER_DARK = '#a4561f', BRONZE = '#b9803a', BRONZE_DARK = '#825218', SULFUR = '#f3d034', WOOD = '#8a5a3a'

const Wire = ({ on }: SceneProps) => (
  <Frame sky="#35507a" on={on}>
    <rect y="200" width="320" height="40" fill="#22314f" />
    <path className="lamp-glow" d={range(9).map((i) => { const a = Math.PI * (0.88 + i * 0.155), x = Math.cos(a), y = Math.sin(a); return `M${244 + x * 58} ${76 + y * 58}l${x * 15} ${y * 15}` }).join('')} stroke="#ffe08a" strokeWidth="7" strokeLinecap="round" />
    <path d="M244 124v36q0 14-16 14h-40" fill="none" stroke={INK} strokeWidth="9" strokeLinecap="round" />
    <path className="lamp-glass" d="M244 30c-28 0-44 20-44 44 0 22 18 28 22 44h44c4-16 22-22 22-44 0-24-16-44-44-44z" {...ink} /><path d="M232 114V84l12 10 12-10v30" fill="none" stroke={INK} strokeWidth="4" strokeLinejoin="round" />
    <path d="M222 118h44v18l-8 10h-28l-8-10z" fill={SILVER} {...ink} /><path d="M222 128h44" stroke={INK} strokeWidth="4" />
    {[158, 174, 190].map((y) => <path key={y} d={`M60 ${y}H182`} stroke={INK} strokeWidth="17" strokeLinecap="round" />)}
    {[158, 174, 190].map((y) => <g key={y}><path d={`M60 ${y}H182`} stroke={COPPER} strokeWidth="9" strokeLinecap="round" /><path d={`M100 ${y - 2}H176`} stroke="#f3b888" strokeWidth="3" strokeLinecap="round" /></g>)}
    <path d="M-8 146H64v56H-8z" fill="#d63d2e" {...ink} /><g className="wire-coat"><path d="M56 146H186v56H56z" fill="#d63d2e" {...ink} /><path d="M70 158H170" stroke="#f08a7e" strokeWidth="6" strokeLinecap="round" /></g>
  </Frame>
)

const CopperMetal = ({ on }: SceneProps) => (
  <Frame sky="#bfe0d8" on={on}>
    <rect y="184" width="320" height="56" fill="#2b7468" />
    <g className="wire-pull"><path d="M176 134H340" stroke={INK} strokeWidth="17" /><path d="M176 134H340" stroke={COPPER} strokeWidth="8" /><path d="M176 132H340" stroke="#f3b888" strokeWidth="3" /></g>
    <path d="M24 96l16-18h88l-14 18z" fill="#f0ad78" {...ink} /><path d="M114 96l14-18 52 44v24l-66 38z" fill={COPPER_DARK} {...ink} /><path d="M24 96h90v88H24z" fill={COPPER} {...ink} />
    <path d="M40 112v44M54 112v20" stroke="#f7cda6" strokeWidth="7" strokeLinecap="round" /><Star x={150} y={60} r={15} /><Star x={66} y={48} r={11} />
  </Frame>
)

const GreenRoof = ({ on }: SceneProps) => (
  <Frame sky="#8fd0e6" on={on}>
    <path d="M20 60q14-18 34-6 22-14 34 8H20zM236 44q14-16 32-4 20-12 32 8h-64z" fill={PAPER} />
    <path d="M0 210q90-24 180-8t140-6v44H0z" fill="#6fa35e" />
    <path d="M70 136h180v76H70z" fill="#f2dcb4" {...ink} /><path d="M58 126h204v14H58z" fill={PAPER} {...ink} />
    {[92, 136, 180, 224].map((x) => <path key={x} d={`M${x - 9} 192v-30q9-12 18 0v30z`} fill="#4a5a66" {...ink} strokeWidth={4} />)}
    <g className="roof-metal"><path d="M76 126q4-72 84-78 80 6 84 78z" {...ink} /><path d="M150 50V32h20v18z" {...ink} /></g>
    <path d="M160 48v78M118 126q2-52 32-76M202 126q-2-52-32-76" fill="none" stroke={INK} strokeWidth="3" opacity=".55" /><path d="M160 32V14" {...ink} /><path d="M160 14l22 6-22 8z" fill="#d63d2e" {...ink} strokeWidth={3} />
  </Frame>
)

const Bangle = ({ x, y, tilt }: { x: number; y: number; tilt: number }) => (
  <g transform={`translate(${x} ${y}) rotate(${tilt})`}>
    <ellipse rx="62" ry="40" fill="none" stroke={INK} strokeWidth="25" /><ellipse rx="62" ry="40" fill="none" stroke={SILVER} strokeWidth="15" /><ellipse rx="62" ry="40" fill="none" stroke="#7f8d9c" strokeWidth="5" strokeDasharray="1 14" strokeLinecap="round" />
    <path d="M-56-20q16-22 44-24" fill="none" stroke="#fff" strokeWidth="6" strokeLinecap="round" />
  </g>
)
const Bangles = ({ on }: SceneProps) => (
  <Frame sky="#f7b7a3" on={on}>
    <path d="M0 176h320v64H0z" fill="#8f2d3f" /><path d="M26 186q134-44 268 0l12 36q-146 26-292 0z" fill="#c74158" {...ink} />
    <Bangle x={112} y={134} tilt={-10} /><Bangle x={206} y={148} tilt={12} /><Bangle x={164} y={98} tilt={2} />
    <Star x={262} y={76} r={18} /><Star x={58} y={76} r={14} /><Star x={166} y={36} r={11} />
  </Frame>
)

const Flower = () => (
  <><path d="M0 0v-50" stroke="#2f7d3c" strokeWidth="7" strokeLinecap="round" /><path d="M0-14q20-22 30-8-8 16-30 8z" fill="#3b9c4f" stroke={INK} strokeWidth="3.5" strokeLinejoin="round" />{range(6).map((i) => <ellipse key={i} cx="0" cy="-15" rx="8" ry="12" transform={`translate(0 -62) rotate(${i * 60})`} fill="#ffb92e" stroke={INK} strokeWidth="3.5" />)}<circle cy="-62" r="9" fill="#d63d2e" stroke={INK} strokeWidth="3.5" /><path d="M-19-2h38l-6 30h-26z" fill="#b5673a" stroke={INK} strokeWidth="4" strokeLinejoin="round" /></>
)
const Mirror = ({ on }: SceneProps) => (
  <Frame sky="#7fb8a8" on={on}>
    <rect y="194" width="320" height="46" fill="#5d3a28" />
    <ellipse cx="190" cy="106" rx="88" ry="94" fill={WOOD} {...ink} /><ellipse className="mirror-glass" cx="190" cy="106" rx="70" ry="76" {...ink} />
    <g className="mirror-seen"><g transform="translate(190 146) scale(-.92 .92)"><Flower /></g><path d="M140 82q8-26 30-36M146 104q0-8 2-12" fill="none" stroke="#fff" strokeWidth="8" strokeLinecap="round" /></g>
    <g className="mirror-dull" fill="none" stroke="#6e7577" strokeWidth="6" strokeLinecap="round"><path d="M150 80l22-16M168 120l34-24M204 146l22-16" /></g>
    <g transform="translate(66 186) scale(1.18)"><Flower /></g>
  </Frame>
)

const BlackSpoon = ({ on }: SceneProps) => (
  <Frame sky="#f2d9b0" on={on}>
    <path d="M0 0h320v240H0z" fill="#d9694a" /><path d="M20 24h280v192H20z" fill={PAPER} {...ink} strokeWidth={4} /><path d="M34 38h252v164H34z" fill="none" stroke="#e9b9a9" strokeWidth="4" />
    <g transform="translate(92 150) rotate(-42)"><path className="spoon-metal" d="M-30-8C-34-34-94-36-98 0c4 36 64 34 68 8l124 6q20-14 0-28z" {...ink} /><path className="spoon-shine" d="M-82-12q14-14 34-10M10-2h64" fill="none" stroke="#fff" strokeWidth="6" strokeLinecap="round" /></g>
    <Lens x={238} y={148} from="M132 124l48 14" fill={SILVER} kinds={{ 2: SULFUR, 4: SULFUR, 9: SULFUR, 11: SULFUR, 14: SULFUR }} />
  </Frame>
)

const FoodCan = ({ on }: SceneProps) => (
  <Frame sky="#ffd36b" on={on}>
    <rect y="196" width="320" height="44" fill="#2f74c9" />
    <path d="M36 52v144q56 24 116 0V52z" fill={STEEL} {...ink} /><ellipse cx="94" cy="52" rx="58" ry="16" className="can-top" {...ink} /><ellipse cx="94" cy="52" rx="42" ry="9" fill="none" stroke={INK} strokeWidth="3" />
    <path d="M36 84q58 22 116 0v80q-58 22-116 0z" fill="#3b9c4f" {...ink} strokeWidth={4} /><circle cx="78" cy="132" r="14" fill="#a7d46f" {...ink} strokeWidth={4} /><circle cx="106" cy="126" r="14" fill="#a7d46f" {...ink} strokeWidth={4} /><circle cx="94" cy="148" r="14" fill="#a7d46f" {...ink} strokeWidth={4} />
    <path d="M50 66v12M50 176v12" stroke="#fff" strokeWidth="7" strokeLinecap="round" /><Star x={150} y={30} r={12} />
    <Lens x={238} y={104} from="M154 72l28 12" fill={STEEL} kinds={{ 0: SHINE, 1: SHINE, 2: SHINE, 3: SHINE }} />
  </Frame>
)

const TinMetal = ({ on }: SceneProps) => (
  <Frame sky="#f4a98a" on={on}>
    <rect y="186" width="320" height="54" fill="#3f4f74" />
    <g className="tin-flat"><path d="M34 158l14-14h238l-14 14z" fill={SHINE} {...ink} /><path d="M34 158h238v26H34z" fill={SILVER} {...ink} /><path d="M50 170h90" stroke="#fff" strokeWidth="6" strokeLinecap="round" /></g>
    <g className="tin-bent"><path d="M34 178Q56 72 160 70t126 108h-30Q240 98 160 98T64 178z" fill={SILVER} {...ink} /><path d="M58 138q20-48 78-54" fill="none" stroke="#fff" strokeWidth="7" strokeLinecap="round" /><Star x={248} y={62} r={15} /><Star x={60} y={64} r={12} /></g>
  </Frame>
)

const BELL = 'M-14-62h28v14c30 6 38 34 40 66 2 16 8 24 16 32H-70c8-8 14-16 16-32 2-32 10-60 40-66z'
const BellShape = () => (
  <><circle cy="56" r="12" fill={BRONZE_DARK} {...ink} strokeWidth={4} /><path d={BELL} fill={BRONZE} {...ink} /><path d="M-52 32h104" stroke={BRONZE_DARK} strokeWidth="6" strokeLinecap="round" /><path d="M-30 14q0-34 18-44" fill="none" stroke="#e8bf7d" strokeWidth="7" strokeLinecap="round" /></>
)
const Bell = ({ on }: SceneProps) => (
  <Frame sky="#9fcfe0" on={on}>
    <path d="M0 204h320v36H0z" fill="#6fa35e" /><path d="M20 208V34M186 208V34" stroke={INK} strokeWidth="21" strokeLinecap="round" /><path d="M20 208V34M186 208V34" stroke={WOOD} strokeWidth="12" strokeLinecap="round" /><path d="M8 26h190v18H8z" fill={WOOD} {...ink} />
    <g className="bell-swing"><g transform="translate(103 114)"><BellShape /></g></g>
    <Lens x={250} y={112} from="M150 120l44-6" fill={COPPER} kinds={{ 3: SHINE, 5: SHINE, 12: SHINE, 14: SHINE }} />
  </Frame>
)

const Puff = ({ x, y, r }: { x: number; y: number; r: number }) => <path d={`M${x - r} ${y}a${r * 0.6} ${r * 0.6} 0 0 1 ${r * 0.5}-${r * 0.9} ${r * 0.7} ${r * 0.7} 0 0 1 ${r * 1.2} ${r * 0.1} ${r * 0.55} ${r * 0.55} 0 0 1 ${r * 0.1} ${r}z`} stroke={INK} strokeWidth="4" strokeLinejoin="round" />
const Exhaust = ({ on }: SceneProps) => (
  <Frame sky="#c4e3ea" on={on}>
    <path d="M0 196h320v44H0z" fill="#5b6470" /><path d="M14 220h42M96 220h42M178 220h42M260 220h42" stroke={PAPER} strokeWidth="5" strokeLinecap="round" />
    <path d="M-10 156V92q34-4 48-34 6-12 22-12h70q14 0 22 14l22 34q26 2 26 20v42z" fill="#d63d2e" {...ink} /><path d="M50 90q10-28 22-28h24v28zM108 62h22q8 0 12 8l14 20h-48z" fill="#bfe6ef" {...ink} strokeWidth={4} /><path d="M186 112h14" stroke="#ffb92e" strokeWidth="11" strokeLinecap="round" />
    <path d="M20 168H252" stroke={INK} strokeWidth="19" strokeLinecap="round" /><path d="M20 168H252" stroke={STEEL} strokeWidth="9" strokeLinecap="round" />
    <circle cx="40" cy="168" r="30" fill="#2b2f38" {...ink} /><circle cx="40" cy="168" r="12" fill={SILVER} {...ink} strokeWidth={4} />
    <rect className="car-part" x="100" y="142" width="86" height="50" rx="18" {...ink} /><text className="car-pt" x="143" y="178" textAnchor="middle" fontSize="32" fontWeight="800" fill={INK}>Pt</text>
    <g className="car-gas"><Puff x={274} y={166} r={16} /><Puff x={290} y={130} r={22} /><Puff x={262} y={92} r={26} /></g>
  </Frame>
)

const PlatinumMetal = ({ on }: SceneProps) => (
  <Frame sky="#6d8fb5" on={on}>
    <path d="M30 40q14-26 42-14 26-22 50 2 32-10 38 18H26q-6 0 4-6zM190 52q10-18 30-10 20-16 38 2 24-6 30 14h-98z" fill="#dfe8f0" />
    <g className="rain" stroke="#bfe6ef" strokeWidth="5" strokeLinecap="round">{[[50, 62], [84, 74], [118, 60], [150, 78], [210, 70], [244, 82], [276, 68]].map(([x, y]) => <path key={x} d={`M${x} ${y}l-6 18`} />)}</g>
    <rect y="196" width="320" height="44" fill="#4b6b52" />
    <path d="M58 196l24-62h132l26 62z" fill="#d5dde3" {...ink} /><path d="M82 134l28-24h134l-30 24z" fill="#f7fafc" {...ink} /><path d="M214 134l30-24 30 56-34 30z" fill="#a3b1bd" {...ink} />
    <path d="M100 148l-12 32M118 148l-6 16" stroke="#fff" strokeWidth="7" strokeLinecap="round" /><Star x={262} y={104} r={17} /><Star x={64} y={120} r={13} /><Star x={168} y={100} r={11} />
  </Frame>
)

const Band = ({ fill, light }: { fill: string; light: string }) => (
  <><circle r="50" fill="none" stroke={INK} strokeWidth="27" /><circle r="50" fill="none" stroke={fill} strokeWidth="17" /><path d="M-46-20A50 50 0 0 1-18-47" fill="none" stroke={light} strokeWidth="6" strokeLinecap="round" /></>
)
const PtRing = ({ on }: SceneProps) => (
  <Frame sky="#f6cf73" on={on}>
    <rect y="190" width="320" height="50" fill="#b5673a" />
    <g transform="translate(160 112)"><Band fill="#dde5eb" light="#fff" /></g>
    <path d="M160 58l-26-22 12-18h28l12 18z" fill="#bfeaf5" {...ink} /><path d="M134 36h52M148 36l12 22 12-22-12-18z" fill="none" stroke={INK} strokeWidth="3" strokeLinejoin="round" />
    <path d="M70 152h180v60H70z" fill="#1f5f7a" {...ink} /><path d="M58 146h204v20H58z" fill="#2f86a8" {...ink} /><Star x={232} y={52} r={18} /><Star x={84} y={74} r={14} /><Star x={248} y={108} r={11} />
  </Frame>
)

const Chest = ({ crown }: { crown?: boolean }) => (
  <><path d="M-76 0h152v66H-76z" fill={WOOD} {...ink} /><path d="M-76 22H76" stroke={INK} strokeWidth="3" /><path d="M-60 0v66M60 0v66" stroke={INK} strokeWidth="17" /><path d="M-60 2v62M60 2v62" stroke={GOLD_DARK} strokeWidth="9" />{!crown && <path d="M-13-6h26v28q-13 12-26 0z" fill={GOLD_DARK} {...ink} strokeWidth={4} />}</>
)
const Gold = ({ x, y }: { x: number; y: number }) => <g><ellipse cx={x} cy={y} rx="19" ry="12" fill={GOLD} {...ink} strokeWidth={4} /><path d={`M${x - 9} ${y - 3}q6-5 14-4`} fill="none" stroke="#fff2c4" strokeWidth="3.5" strokeLinecap="round" /></g>
const Treasure = ({ on }: SceneProps) => (
  <Frame sky="#2b7488" on={on}>
    <path d="M0 0l60 0-90 240H0zM150 0h50l-70 240H60z" fill="#fff" opacity=".07" />
    <path d="M0 194q80-18 160-4t160-6v56H0z" fill="#e6c48a" /><path d="M36 200q-14-40 4-66 14 30 6 66zM56 202q0-24 16-38 6 22-4 38z" fill="#3b9c4f" {...ink} strokeWidth={4} />
    <g transform="translate(180 138)">
      <g className="chest-open"><path d="M-76-6q-6-56 26-60H50q32 4 26 60z" fill="#5d3a28" {...ink} /><path d="M-66-8q-4-40 20-46H46q24 6 20 46z" fill="#3c2417" />{[[-48, -8], [-14, -14], [20, -12], [50, -6], [-32, -24], [4, -30], [36, -24]].map(([x, y]) => <Gold key={x} x={x} y={y} />)}</g>
      <Chest /><g className="chest-lid"><path d="M-80 0v-14q0-40 40-40h80q40 0 40 40V0z" fill={WOOD} {...ink} /><path d="M-60-2v-46M60-2v-46" stroke={INK} strokeWidth="17" /><path d="M-60-2v-44M60-2v-44" stroke={GOLD_DARK} strokeWidth="9" /><path d="M-13-10h26v32q-13 12-26 0z" fill={GOLD_DARK} {...ink} strokeWidth={4} /></g>
    </g>
    <Star x={92} y={74} r={16} /><Star x={274} y={56} r={18} /><Star x={182} y={52} r={12} />
  </Frame>
)

const Nugget = ({ on }: SceneProps) => (
  <Frame sky="#a8d5c0" on={on}>
    <path d="M0 74l60-44 54 40 70-52 66 50 70-36v110H0z" fill="#6f9a86" /><path d="M0 108h320v132H0z" fill="#7fae5c" />
    <path d="M196 108q-36 30-96 46T-10 212v40h340v-28q-40-34-60-60t-14-56z" fill="#3d9bd1" {...ink} /><path d="M40 214h44M210 180h36M232 214h48" stroke="#a9dcf0" strokeWidth="6" strokeLinecap="round" />
    <path d="M70 206l10-40 40-18 34 10 16 48z" fill="#7a7f86" {...ink} /><path d="M204 150l14-22 28 0 12 22z" fill="#8f949b" {...ink} strokeWidth={4} />
    <path d="M102 186l-6-26 18-18 26-4 22 14 4 22-16 18-28 4z" fill={GOLD} {...ink} /><path d="M114 164l14-12M150 166l6 8M126 182l12-4" stroke={GOLD_DARK} strokeWidth="5" strokeLinecap="round" /><path d="M112 152q8-6 16-6" fill="none" stroke="#fff2c4" strokeWidth="6" strokeLinecap="round" />
    <Star x={176} y={126} r={18} /><Star x={84} y={134} r={13} /><Star x={136} y={112} r={10} />
  </Frame>
)

const GoldRing = ({ on }: SceneProps) => (
  <Frame sky="#b7475a" on={on}>
    <path d="M0 190h320v50H0z" fill="#7d2436" /><ellipse cx="106" cy="196" rx="78" ry="12" fill={INK} opacity=".25" />
    <g transform="translate(106 128)"><g transform="scale(1.15)"><Band fill={GOLD} light="#fff2c4" /></g></g>
    <Star x={52} y={52} r={15} /><Star x={164} y={58} r={11} />
    <Lens x={242} y={112} from="M166 122l22-4" fill={GOLD} kinds={{ 1: COPPER, 6: SHINE, 8: COPPER, 11: SHINE, 13: COPPER }} />
  </Frame>
)

const CROWN = 'M-74 46l-12-86 42 34L0-60l44 54 42-34-12 86z'
const CrownShape = () => (
  <><path d={CROWN} {...ink} /><path d="M-74 46H74v18H-74z" {...ink} />{[[-86, -42], [0, -62], [86, -42]].map(([x, y]) => <circle key={x} cx={x} cy={y} r="10" {...ink} strokeWidth={4} />)}</>
)
const Crown = ({ on }: SceneProps) => (
  <Frame sky="#7db3c9" on={on}>
    <rect y="196" width="320" height="44" fill="#22496b" /><path d="M50 186q-12-14 4-26 106-30 212 0 16 12 4 26-6 24-20 24-90 14-180 0-14 0-20-24z" fill="#d63d2e" {...ink} /><path d="M50 186q-14 0-18 12M270 186q14 0 18 12" fill="none" stroke="#ffb92e" strokeWidth="7" strokeLinecap="round" />
    <g className="crown-metal" transform="translate(160 106)"><CrownShape /></g>
    <g transform="translate(160 106)">{[[-44, '#2f74c9'], [0, '#d63d2e'], [44, '#3b9c4f']].map(([x, f]) => <circle key={x} cx={x} cy="26" r="9" fill={f as string} stroke={INK} strokeWidth="4" />)}</g>
    <Star x={44} y={88} r={15} /><Star x={276} y={92} r={17} /><Star x={206} y={36} r={12} />
  </Frame>
)

const BronzeBowl = ({ on }: SceneProps) => (
  <Bowl sky="#7a3f34" fill={PAPER} stripe="#d98a4e" on={on}><g transform="translate(160 118) scale(.86)"><BellShape /></g></Bowl>
)

export const TREASURE_SCENES = {
  wire: Wire, 'copper-metal': CopperMetal, 'green-roof': GreenRoof, bangles: Bangles, mirror: Mirror, 'black-spoon': BlackSpoon, 'food-can': FoodCan, 'tin-metal': TinMetal, bell: Bell,
  exhaust: Exhaust, 'platinum-metal': PlatinumMetal, 'pt-ring': PtRing, treasure: Treasure, nugget: Nugget, 'gold-ring': GoldRing, crown: Crown, 'bronze-bowl': BronzeBowl,
}

/** The old ship gets one shining thing back with every task. */
export const TreasureShip = ({ ready }: { ready: number }) => {
  const at = (n: number) => (ready >= n ? 'is-ready' : 'not-ready')
  const wall = { stroke: INK, strokeWidth: 5, strokeLinejoin: 'round' } as const
  return (
    <svg viewBox="0 0 640 300" preserveAspectRatio="xMidYMid slice" className="shop" aria-hidden="true" focusable="false">
      <rect width="640" height="300" fill="#f6c58f" /><circle cx="86" cy="70" r="30" fill="#fff0c4" /><path d="M0 214q60-46 130-22t110 22zM420 214q70-54 140-30t90 30z" fill="#7fa88a" />
      <path d="M304 184V18" stroke={INK} strokeWidth="15" strokeLinecap="round" /><path d="M304 184V18" stroke={WOOD} strokeWidth="7" strokeLinecap="round" /><path d="M204 42h200" stroke={INK} strokeWidth="13" strokeLinecap="round" /><path d="M204 42h200" stroke={WOOD} strokeWidth="5" strokeLinecap="round" />
      <g className={at(8)}><path d="M214 46h180q-16 34 0 66-90 18-180 0 16-32 0-66z" fill={PAPER} {...wall} /><path d="M304 54l7 17 18 1-14 12 5 18-16-10-16 10 5-18-14-12 18-1z" fill={GOLD} stroke={INK} strokeWidth="3" strokeLinejoin="round" /><path d="M304 18l-40-4 8-10-8-10h40z" fill="#d63d2e" {...wall} strokeWidth={4} transform="translate(0 12)" /></g>

      <path d="M438 100h108v84H438z" fill="#c98a55" {...wall} /><path d="M428 86h128v16H428z" fill="#d63d2e" {...wall} />
      <g className={at(5)}><rect x="450" y="112" width="52" height="38" fill={PAPER} stroke={INK} strokeWidth="3" />{range(24).map((i) => <rect key={i} x={454 + (i % 8) * 5.7} y={118 + Math.floor(i / 8) * 9.4} width="4.6" height="7.6" fill={i === 18 ? '#ffb92e' : '#2b7468'} />)}</g><path d="M512 118h24v66h-24z" fill="#5d3a28" stroke={INK} strokeWidth="4" />

      <path d="M112 184V104h26" fill="none" stroke={INK} strokeWidth="8" strokeLinejoin="round" strokeLinecap="round" /><g className={at(1)}><circle cx="138" cy="128" r="25" fill="#ffe08a" opacity=".65" /><path d="M126 116h24v26h-24z" fill="#ffe08a" stroke={INK} strokeWidth="4" strokeLinejoin="round" /><path d="M122 116h32l-8-10h-16z" fill={COPPER} stroke={INK} strokeWidth="4" strokeLinejoin="round" /></g>
      <g className={at(2)}><path d="M160 184v-28h34v28z" fill="#c74158" stroke={INK} strokeWidth="4" strokeLinejoin="round" />{[162, 170, 178].map((y, i) => <g key={y}><ellipse cx="177" cy={y - 12} rx={19 - i} ry="6" fill="none" stroke={INK} strokeWidth="8" /><ellipse cx="177" cy={y - 12} rx={19 - i} ry="6" fill="none" stroke={SHINE} strokeWidth="4" /></g>)}</g>
      <path d="M210 184v-66h62v66" fill="none" stroke={INK} strokeWidth="9" strokeLinejoin="round" /><g className={at(3)}><g transform="translate(241 148) scale(.4)"><BellShape /></g></g>
      <g className={at(4)}>{[[322, 158], [346, 158], [334, 132]].map(([x, y]) => <g key={x}><path d={`M${x} ${y}h21v26h-21z`} fill={SILVER} stroke={INK} strokeWidth="4" strokeLinejoin="round" /><path d={`M${x + 2} ${y + 8}h17v10h-17z`} fill="#3b9c4f" /></g>)}</g>
      <g transform="translate(402 155) scale(.42)"><Chest crown /></g><g className={at(6)}><g fill={GOLD} transform="translate(402 133) scale(.3)"><CrownShape /></g></g>
      <g className={at(7)}><path d="M556 184v-26h40v26q-20 10-40 0z" fill={COPPER} stroke={INK} strokeWidth="4" strokeLinejoin="round" /><path d="M552 156h48" stroke={INK} strokeWidth="9" strokeLinecap="round" /><path d="M554 156h44" stroke="#f0ad78" strokeWidth="3" strokeLinecap="round" /></g>

      <path d="M58 182h552q8 0 4 10-24 62-84 78H168Q92 262 54 192q-4-10 4-10z" fill={WOOD} {...wall} /><path d="M66 206h534M88 232h488" stroke="#5d3a28" strokeWidth="5" strokeLinecap="round" />{range(7).map((i) => <circle key={i} cx={166 + i * 52} cy="219" r="8" fill="#ffe08a" stroke={INK} strokeWidth="4" />)}
      <path d="M0 256q26-14 54 0t54 0 54 0 54 0 54 0 54 0 54 0 54 0 54 0 54 0 54 0 54 0v44H0z" fill="#2f74c9" {...wall} /><path d="M70 282h46M250 280h60M420 284h44M540 280h40" stroke="#8fd0e6" strokeWidth="6" strokeLinecap="round" />
    </svg>
  )
}
