import { Lens, Star } from './builders'
import { Frame, INK, PAPER, range, type SceneProps } from './frame'
import { Bowl } from './kitchen'

/** Drawings for Pack 6, "Power and gadgets". */

const ink = { stroke: INK, strokeWidth: 5, strokeLinejoin: 'round', strokeLinecap: 'round' } as const
const SILVER = '#c5cfd8', SHINE = '#eef4f8', STEEL = '#8b98a5', GOLD = '#ffb92e', COPPER = '#d98a4e', OXYGEN = '#d63d2e', SILICON = '#6c86a6', COBALT = '#2444c4', ZINC = '#cfe0ef', LEAD = '#6f7680', SAND = '#f0cf8a', BRASS = '#f2b636', BRASS_DARK = '#b97a14'
const Name = ({ x, y, size = 30, fill = INK, children }: { x: number; y: number; size?: number; fill?: string; children: string }) => <text x={x} y={y} textAnchor="middle" fontSize={size} fontWeight="800" fill={fill}>{children}</text>

const Phone = ({ on }: SceneProps) => (
  <Frame sky="#f3a98c" on={on}>
    <rect y="196" width="320" height="44" fill="#8f3f4f" />
    <g className="phone-cell"><path d="M196 66h84q10 0 10 10v104q0 10-10 10h-84q-10 0-10-10V76q0-10 10-10z" fill="#5bbf6a" {...ink} /><path d="M218 54h40v12h-40z" fill={SILVER} {...ink} /><path d="M200 84v78" stroke="#bfeac4" strokeWidth="7" strokeLinecap="round" /><Name x={240} y={126} size={40}>Li</Name><path d="M246 138l-18 20h12l-4 16 18-21h-12z" fill={GOLD} {...ink} strokeWidth={3.5} /></g>
    <rect x="44" y="18" width="116" height="204" rx="20" fill="#2b2f38" {...ink} /><rect className="phone-glass" x="55" y="36" width="94" height="166" rx="8" {...ink} strokeWidth={3} />
    <g className="phone-flat"><rect x="78" y="100" width="42" height="26" rx="5" fill="none" stroke="#aab4c2" strokeWidth="5" /><path d="M126 108v10" stroke="#aab4c2" strokeWidth="6" strokeLinecap="round" /><path d="M86 108v10" stroke={OXYGEN} strokeWidth="7" strokeLinecap="round" /></g>
    <g className="phone-live"><path d="M66 52h40" stroke="#fff" strokeWidth="6" strokeLinecap="round" /><path d="M126 46h14v11h-14z" fill="#5bbf6a" stroke="#fff" strokeWidth="3" />{range(9).map((i) => <rect key={i} x={65 + (i % 3) * 27} y={76 + Math.floor(i / 3) * 30} width="20" height="20" rx="6" fill={[GOLD, '#fdf8ec', OXYGEN, '#5bbf6a', '#ff9fc0', GOLD, '#fdf8ec', '#4ed8cf', '#ff8a5c'][i]} stroke={INK} strokeWidth="3" />)}<path d="M78 184h48" stroke="#fff" strokeWidth="6" strokeLinecap="round" /></g>
  </Frame>
)

const LithiumMetal = ({ on }: SceneProps) => (
  <Frame sky="#b9d8ee" on={on}>
    <rect y="206" width="320" height="34" fill="#3f4f74" />
    <path d="M84 38h152v166q0 12-12 12H96q-12 0-12-12z" fill="#eef8fb" /><path d="M86 118q37-10 74 0t74 0v86q0 10-10 10H96q-10 0-10-10z" fill="#e9b93c" /><path d="M86 118q37-10 74 0t74 0" fill="none" stroke="#b98717" strokeWidth="5" />
    <g className="light-bob"><path d="M124 122l6-34 34-10 32 14 2 32-24 14-34-2z" fill={SHINE} {...ink} /><path d="M164 78l2 32 32 14M166 110l-42 12" fill="none" stroke={INK} strokeWidth="3" /><path d="M136 98l14-6" stroke="#fff" strokeWidth="7" strokeLinecap="round" /></g>
    <path d="M86 122q37-10 74 0t74 0v82q0 10-10 10H96q-10 0-10-10z" fill="#e9b93c" opacity=".55" />
    <path d="M84 38v166q0 12 12 12h128q12 0 12-12V38" fill="none" {...ink} strokeWidth={7} /><path d="M76 38h20M224 38h20" stroke={INK} strokeWidth="9" strokeLinecap="round" /><path d="M102 60v40" stroke="#fff" strokeWidth="8" strokeLinecap="round" />
    <Star x={214} y={74} r={13} /><Star x={112} y={66} r={10} />
  </Frame>
)

const ElectricCar = ({ on }: SceneProps) => (
  <Frame sky="#bfe3c4" on={on}>
    <path d="M0 194h320v46H0z" fill="#5b6470" /><path d="M14 220h42M96 220h42M178 220h42M260 220h42" stroke={PAPER} strokeWidth="5" strokeLinecap="round" />
    <path d="M270 196V74q0-12 12-12h22q12 0 12 12v122z" fill={PAPER} {...ink} /><path d="M282 78h22v24h-22z" fill="#4ed8cf" {...ink} strokeWidth={4} /><path d="M276 124q-24 0-22 22t-24-4" fill="none" stroke={INK} strokeWidth="7" strokeLinecap="round" />
    <path d="M14 178v-34q4-18 34-22l28-34q8-10 22-10h66q14 0 23 10l27 32q26 4 26 24v34z" fill="#2f86bd" {...ink} /><path d="M70 120l20-24q4-4 10-4h22v28zM134 92h28q8 0 12 5l20 23h-60z" fill="#dff3f8" {...ink} strokeWidth={4} />
    <path d="M84 146h92q8 0 8 8v24H76v-24q0-8 8-8z" fill="#5bbf6a" {...ink} strokeWidth={4} /><Name x={130} y={173} size={27}>Li</Name><path d="M20 146h12" stroke={GOLD} strokeWidth="11" strokeLinecap="round" />
    {[52, 206].map((x) => <g key={x}><circle cx={x} cy="180" r="26" fill="#2b2f38" {...ink} /><circle cx={x} cy="180" r="10" fill={SILVER} {...ink} strokeWidth={4} /></g>)}
    <path d="M242 24l-20 28h14l-4 20 22-30h-14z" fill={GOLD} {...ink} strokeWidth={4} />
  </Frame>
)

const Chip = ({ on }: SceneProps) => (
  <Frame sky="#f6cf73" on={on}>
    <rect y="190" width="320" height="50" fill="#2b7468" />
    <path d="M34 52q0-10 10-10h138q10 0 10 10v108H34z" fill="#3b4354" {...ink} /><rect className="screen" x="46" y="54" width="134" height="94" rx="4" {...ink} strokeWidth={3} />
    <g className="screen-live"><path d="M60 72h52M60 88h78M60 104h38" stroke="#fff" strokeWidth="7" strokeLinecap="round" /><path d="M60 136l24-18 20 10 28-26 32 20v14z" fill="#5bbf6a" stroke={INK} strokeWidth="3" strokeLinejoin="round" /></g>
    <path d="M14 178l20-18h158l20 18v8q0 8-8 8H22q-8 0-8-8z" fill={SILVER} {...ink} /><path d="M46 170h134M92 182h42" stroke={STEEL} strokeWidth="5" strokeLinecap="round" />
    <g className="zoom-lens"><path d="M176 172l16-26" stroke={INK} strokeWidth="3" strokeDasharray="6 7" /><circle cx="246" cy="106" r="62" fill={PAPER} stroke={INK} strokeWidth="6" />
      {range(5).map((i) => <path key={i} d={`M${222 + i * 12} 66v80M206 ${82 + i * 12}h80`} stroke={INK} strokeWidth="5" strokeLinecap="round" />)}<rect x="214" y="74" width="64" height="64" rx="5" fill="#2b2f38" {...ink} strokeWidth={4} /><rect x="226" y="86" width="40" height="40" fill={SILICON} stroke="#dce8f3" strokeWidth="2.5" /><Name x={246} y={115} size={24} fill="#fff">Si</Name></g>
  </Frame>
)

const SiliconLump = ({ on }: SceneProps) => (
  <Frame sky="#f2a08a" on={on}>
    <path d="M0 184q160-20 320 0v56H0z" fill="#8f3f4f" /><ellipse cx="164" cy="200" rx="116" ry="13" fill={INK} opacity=".25" />
    <path d="M58 196l-10-54 46-58 62-26 74 16 42 56-14 54-54 20H98z" fill={SILICON} {...ink} />
    <path d="M94 84l34 40-80 18M156 58l-28 66 58 10 44-60M186 134l72 50M186 134l-24 70M128 124l-30 80" fill="none" stroke={INK} strokeWidth="3.5" strokeLinejoin="round" /><path d="M94 84l62-26-28 66z" fill="#a9bfd8" stroke={INK} strokeWidth="3.5" strokeLinejoin="round" /><path d="M186 134l44-60 42 56-14 54z" fill="#4c6484" stroke={INK} strokeWidth="3.5" strokeLinejoin="round" /><path d="M114 88l20-10M146 142l24 4M74 152l28-6" stroke="#e5eff9" strokeWidth="7" strokeLinecap="round" />
    <Star x={262} y={58} r={17} /><Star x={56} y={66} r={14} /><Star x={196} y={40} r={11} />
  </Frame>
)

const Sand = ({ on }: SceneProps) => (
  <Frame sky="#8fd0e6" on={on}>
    <circle cx="44" cy="42" r="22" fill={GOLD} {...ink} /><path d="M0 96h320v50H0z" fill="#2f86bd" /><path d="M20 112h38M96 122h46M10 134h30" stroke="#a9dcf0" strokeWidth="5" strokeLinecap="round" /><path d="M0 146q60-18 130-6t190-6v106H0z" fill={SAND} {...ink} />
    <path d="M36 206l8-68h28v-14h22v14h28l8 68z" fill="#dcae5c" {...ink} /><path d="M44 138v-12h10v12M62 138v-12h8M112 138v-12h10v12" fill="#dcae5c" {...ink} /><path d="M74 206v-22q9-14 18 0v22z" fill="#8a5a3a" {...ink} strokeWidth={4} /><path d="M83 124V94" {...ink} /><path d="M83 94l24 7-24 8z" fill={OXYGEN} {...ink} strokeWidth={3.5} />
    {[[20, 218], [148, 220], [156, 176], [22, 178], [176, 206], [120, 226]].map(([x, y]) => <circle key={x} cx={x} cy={y} r="3" fill="#a5782d" />)}
    <Lens x={242} y={140} from="M134 190l48-24" fill={OXYGEN} kinds={{ 1: SILICON, 4: SILICON, 7: SILICON, 10: SILICON, 13: SILICON }} />
  </Frame>
)

const BOTTLE = 'M66 206q-14 0-14-16v-66q0-20 24-32V48h40v44q24 12 24 32v66q0 16-14 16z'
const BlueGlass = ({ on }: SceneProps) => (
  <Frame sky="#f9dfa6" on={on}>
    <rect y="192" width="320" height="48" fill="#b5673a" /><path className="blue-light" d="M136 206h70l70 26H94z" fill="#4a6bff" />
    <path d={BOTTLE} fill={COBALT} {...ink} /><path d="M70 36h52v14H70z" fill="#1a2f8f" {...ink} /><path d="M68 118v60" stroke="#8ea6ff" strokeWidth="9" strokeLinecap="round" /><path d="M86 62v20" stroke="#8ea6ff" strokeWidth="6" strokeLinecap="round" /><path d="M54 150q42 14 84 0" fill="none" stroke="#1a2f8f" strokeWidth="5" />
    <Lens x={236} y={104} from="M140 140l38-14" fill="#e6f2f6" kinds={{ 6: COBALT, 13: COBALT }} />
  </Frame>
)

const CobaltMetal = ({ on }: SceneProps) => (
  <Frame sky="#f7c95c" on={on}>
    <rect y="200" width="320" height="40" fill="#2b7468" />
    <path d="M92 122V72q0-56 68-56t68 56v50h-40V76q0-20-28-20t-28 20v46z" fill={OXYGEN} {...ink} /><path d="M92 96h40v26H92zM188 96h40v26h-40z" fill={SHINE} {...ink} /><path d="M108 78q2-36 38-42" fill="none" stroke="#f6a79d" strokeWidth="7" strokeLinecap="round" />
    <g className="cobalt-jump"><path d="M84 162l14-32h122l18 30-20 34H104z" fill="#9db3dc" {...ink} /><path d="M98 130l24 28-18 36M122 158l66 4 32-32M188 162l30 32" fill="none" stroke={INK} strokeWidth="3.5" strokeLinejoin="round" /><path d="M134 142h40" stroke="#e9f0ff" strokeWidth="7" strokeLinecap="round" /></g>
    <Star x={264} y={136} r={15} /><Star x={52} y={134} r={13} />
  </Frame>
)

const BluePlate = ({ on }: SceneProps) => (
  <Frame sky="#e79a72" on={on}>
    <rect y="196" width="320" height="44" fill="#7d2436" /><path d="M90 208l20-34M230 208l-20-34" stroke={INK} strokeWidth="16" strokeLinecap="round" /><path d="M90 208l20-34M230 208l-20-34" stroke="#8a5a3a" strokeWidth="7" strokeLinecap="round" />
    <circle cx="160" cy="110" r="94" fill={PAPER} {...ink} /><circle cx="160" cy="110" r="82" fill="none" stroke={COBALT} strokeWidth="5" /><circle cx="160" cy="110" r="54" fill="none" stroke={COBALT} strokeWidth="4" />
    {range(12).map((i) => <path key={i} d="M0-60q10-9 0-18-10 9 0 18z" fill={COBALT} transform={`translate(160 110) rotate(${i * 30})`} />)}{range(8).map((i) => <path key={i} d="M0-12q14-16 0-34-14 18 0 34z" fill={i % 2 ? '#6d86ea' : COBALT} transform={`translate(160 110) rotate(${i * 45})`} />)}<circle cx="160" cy="110" r="9" fill={COBALT} />
    <Star x={266} y={50} r={15} /><Star x={42} y={152} r={12} />
  </Frame>
)

const Bucket = ({ on }: SceneProps) => (
  <Frame sky="#7f9cb8" on={on}>
    <path d="M14 42q10-24 38-14 22-22 50 0 28-10 34 16H22q-8 0-8-2zM196 40q10-18 32-10 18-14 38 2 22-6 28 12h-98z" fill="#e3ebf2" /><rect y="198" width="320" height="42" fill="#4b6b52" />
    <g className="rain" stroke="#d3ecf6" strokeWidth="5" strokeLinecap="round">{[[30, 62], [62, 78], [98, 60], [134, 76], [206, 60], [240, 72], [282, 60]].map(([x, y]) => <path key={x} d={`M${x} ${y}l-6 18`} />)}</g>
    <path d="M40 112q0-52 58-52t58 52" fill="none" stroke={INK} strokeWidth="11" strokeLinecap="round" /><path d="M40 112q0-52 58-52t58 52" fill="none" stroke={SILVER} strokeWidth="4" strokeLinecap="round" />
    <path className="bucket-metal" d="M34 112h128l-16 94q-48 14-96 0z" {...ink} /><ellipse cx="98" cy="112" rx="64" ry="14" fill="#5f6d7a" {...ink} /><ellipse cx="98" cy="116" rx="50" ry="8" fill="#4fa3cf" /><path d="M42 146q56 14 112 0M48 180q50 12 100 0" fill="none" stroke="#77838f" strokeWidth="5" /><path d="M58 134l8 56" stroke="#fff" strokeWidth="7" strokeLinecap="round" opacity=".8" />
    <Star x={156} y={86} r={12} /><Lens x={240} y={134} from="M152 160l28-8" fill={STEEL} kinds={{ 0: ZINC, 1: ZINC, 2: ZINC, 3: ZINC }} />
  </Frame>
)

const Ingot = ({ x, y }: { x: number; y: number }) => (
  <g transform={`translate(${x} ${y})`}><path d="M0 48L14 12h84l14 36z" fill={ZINC} {...ink} /><path d="M14 12L28 0h84l-14 12z" fill="#f4faff" {...ink} /><path d="M98 12l14-12 14 32-14 16z" fill="#8fabc6" {...ink} /><path d="M26 22l-7 18" stroke="#fff" strokeWidth="7" strokeLinecap="round" /><path d="M44 30h38" stroke="#a9c1d8" strokeWidth="5" strokeLinecap="round" /></g>
)
const ZincMetal = ({ on }: SceneProps) => (
  <Frame sky="#ee9f5b" on={on}>
    <rect y="188" width="320" height="52" fill="#3c4a63" /><Ingot x={34} y={148} /><Ingot x={162} y={148} /><Ingot x={98} y={98} /><Star x={254} y={86} r={18} /><Star x={64} y={104} r={14} /><Star x={164} y={66} r={12} />
  </Frame>
)

const Trumpet = ({ on }: SceneProps) => (
  <Frame sky="#6f5fa8" on={on}>
    <rect y="204" width="320" height="36" fill="#4a3d78" /><path d="M0 204h320" stroke={INK} strokeWidth="4" />
    <g transform="translate(0 -4)"><path d="M58 92v28q0 26 26 26h70q26 0 26-26V92" fill="none" stroke={INK} strokeWidth="21" /><path d="M58 92v28q0 26 26 26h70q26 0 26-26V92" fill="none" stroke={BRASS} strokeWidth="11" />
      <path d="M20 90h172" stroke={INK} strokeWidth="23" strokeLinecap="round" /><path d="M20 90h176" stroke={BRASS} strokeWidth="13" strokeLinecap="round" /><path d="M188 79q50-2 76-52 20 4 20 63t-20 63q-26-50-76-52z" fill={BRASS} {...ink} /><ellipse cx="268" cy="90" rx="16" ry="62" fill={BRASS_DARK} {...ink} /><path d="M10 80h12v20H10z" fill={BRASS_DARK} {...ink} strokeWidth={4} />
      {[92, 116, 140].map((x) => <g key={x}><path d={`M${x - 8} 74h16v54h-16z`} fill={BRASS} {...ink} strokeWidth={4} /><path d={`M${x} 74V58`} {...ink} strokeWidth={6} /><path d={`M${x - 8} 54h16`} stroke={INK} strokeWidth="9" strokeLinecap="round" /></g>)}
      <path d="M36 86h44M208 74q22-8 34-26" fill="none" stroke="#fff0c0" strokeWidth="5" strokeLinecap="round" /></g>
    <Star x={36} y={44} r={13} /><Star x={196} y={42} r={11} />
    <Lens x={226} y={170} from="M160 142l14 10" fill={COPPER} kinds={{ 1: ZINC, 6: ZINC, 8: ZINC, 11: ZINC, 13: ZINC }} />
  </Frame>
)

const CarBattery = ({ on }: SceneProps) => (
  <Frame sky="#9fd0c4" on={on}>
    <rect y="196" width="320" height="44" fill="#5b6470" /><ellipse cx="160" cy="208" rx="126" ry="9" fill={INK} opacity=".3" />
    <path d="M72 60V40h34v20zM214 60V40h34v20z" fill={SILVER} {...ink} /><path d="M66 44h46M208 44h46" stroke={INK} strokeWidth="13" strokeLinecap="round" /><path d="M66 44h46" stroke={OXYGEN} strokeWidth="6" strokeLinecap="round" /><path d="M208 44h46" stroke="#2f74c9" strokeWidth="6" strokeLinecap="round" />
    <path d="M44 60h232v28H44z" fill="#2b2f38" {...ink} /><path d="M54 88h212v116H54z" fill="#dfeaf0" {...ink} />
    {range(9).map((i) => <path key={i} d={`M${66 + i * 22} 100h13v94h-13z`} fill={i % 2 ? '#8a5a3a' : LEAD} stroke={INK} strokeWidth="3.5" strokeLinejoin="round" />)}
    <g className="battery-side"><path d="M54 88h212v116H54z" fill="#3b4354" {...ink} /><path d="M78 112h164v66H78z" fill={GOLD} {...ink} /><path d="M112 145h30M127 130v30M182 145h30" stroke={INK} strokeWidth="8" strokeLinecap="round" /></g>
    <g className="battery-name"><circle cx="160" cy="146" r="33" fill={PAPER} {...ink} /><Name x={160} y={158} size={34}>Pb</Name></g>
  </Frame>
)

const LeadMetal = ({ on }: SceneProps) => (
  <Frame sky="#e9d9b4" on={on}>
    <rect y="206" width="320" height="34" fill="#6b5a45" /><path d="M36 206v-46h28v46zM184 206v-46h28v46z" fill="#8a5a3a" {...ink} />
    <path d="M22 146q102 56 204 0v16q-102 56-204 0z" fill="#c98a55" {...ink} />
    <path d="M78 166l8-54 30-16h52l12 60q-52 22-102 10z" fill={LEAD} {...ink} /><path d="M86 112l58 4 24-20M144 116l8 54" fill="none" stroke={INK} strokeWidth="3.5" strokeLinejoin="round" /><path d="M98 130h26" stroke="#8d949d" strokeWidth="6" strokeLinecap="round" />
    <g transform="translate(258 84)"><circle r="46" fill={PAPER} stroke={INK} strokeWidth="19" /><circle r="46" fill="none" stroke={OXYGEN} strokeWidth="11" /><path d="M-14 26q-10-16-12-24 4-6 10 2V-18q5-7 9 0v-8q5-7 9 0v6q5-6 9 0v8q5-6 9 0v22q0 12-8 18z" fill="#c98a55" stroke={INK} strokeWidth="3.5" strokeLinejoin="round" /><path d="M-31-31l62 62" stroke={INK} strokeWidth="15" /><path d="M-32-32l64 64" stroke={OXYGEN} strokeWidth="9" /></g><path d="M258 140v66" stroke={INK} strokeWidth="9" />
  </Frame>
)

const PIPE = 'M-10 62h118q22 0 22 22v52q0 22 22 22h74'
const OldPipe = ({ on }: SceneProps) => (
  <Frame sky="#c9855f" on={on}>
    {range(6).map((r) => <path key={r} d={`M0 ${r * 40}h320${range(5).map((i) => `M${i * 80 + (r % 2) * 40} ${r * 40}v40`).join('')}`} stroke="#a3603f" strokeWidth="5" fill="none" />)}<rect y="212" width="320" height="28" fill="#5d3a28" />
    <path d={PIPE} fill="none" stroke={INK} strokeWidth="39" /><path d={PIPE} fill="none" stroke={LEAD} strokeWidth="28" /><path d="M0 55h104" stroke="#a7aeb7" strokeWidth="5" strokeLinecap="round" />
    <path d="M44 36h24v52H44zM106 96h48v22h-48z" fill="#8b939d" {...ink} /><path d="M214 130h20v56h-20z" fill="#8b939d" {...ink} />
    <path d="M234 144h30q16 0 16 16v14h-22v-8h-24z" fill="#b98a3a" {...ink} /><path d="M250 144v-14M236 128h28" stroke={INK} strokeWidth="9" strokeLinecap="round" />
    <path className="drip" d="M269 184q8 11 0 16-8-5 0-16z" fill="#4fa3cf" stroke={INK} strokeWidth="3" strokeLinejoin="round" />
  </Frame>
)

const BlueWindow = ({ on }: SceneProps) => (
  <Frame sky="#d9b48a" on={on}>
    <path d="M0 0h320v240H0z" fill="#c79a6b" /><path d="M20 40h36M260 70h44M14 130h30M276 150h36M30 200h40" stroke="#a97c4d" strokeWidth="6" strokeLinecap="round" />
    <path d="M88 220V102q0-78 72-78t72 78v118z" fill="#8a5a3a" {...ink} /><path className="blue-pane" d="M102 208V104q0-66 58-66t58 66v104z" {...ink} />
    <path d="M160 38v170M102 104h116M102 156h116" stroke={INK} strokeWidth="6" /><path className="blue-star" d="M160 66l12 26 28 12-28 12-12 26-12-26-28-12 28-12z" {...ink} strokeWidth={4} /><path d="M116 124v22M116 172v20" stroke="#fff" strokeWidth="7" strokeLinecap="round" opacity=".7" />
    <path d="M78 212h164v16H78z" fill="#a9764c" {...ink} />
  </Frame>
)

const SandBowl = ({ on }: SceneProps) => (
  <Bowl sky="#2f6f9a" fill={PAPER} stripe="#2f86bd" on={on}>
    {/* Low in the middle, because the two joined tiles sit there. */}
    <path d="M64 158v-38h14v8h16v-8h16v8h16v-8h16v8h36v-8h16v8h16v-8h16v8h16v-8h14v38z" fill={SAND} {...ink} strokeWidth={4} /><path d="M148 158v-10q12-14 24 0v10z" fill="#8a5a3a" {...ink} strokeWidth={4} />
    {[44, 248].map((x) => <g key={x}><path d={`M${x} 158v-66h9v9h10v-9h9v66z`} fill={SAND} {...ink} strokeWidth={4} /><path d={`M${x + 14} 98V62`} {...ink} strokeWidth={4} /><path d={`M${x + 14} 62l${x < 160 ? -20 : 20} 7 ${x < 160 ? 20 : -20} 7z`} fill={OXYGEN} {...ink} strokeWidth={3.5} /></g>)}
    {[[58, 122], [54, 140], [92, 140], [118, 146], [200, 144], [228, 140], [264, 124], [260, 144]].map(([x, y]) => <circle key={`${x}-${y}`} cx={x} cy={y} r="3" fill="#a5782d" />)}
  </Bowl>
)

export const GADGET_SCENES = {
  phone: Phone, 'lithium-metal': LithiumMetal, 'electric-car': ElectricCar, chip: Chip, 'silicon-lump': SiliconLump, sand: Sand, 'blue-glass': BlueGlass, 'cobalt-metal': CobaltMetal, 'blue-plate': BluePlate,
  bucket: Bucket, 'zinc-metal': ZincMetal, trumpet: Trumpet, 'car-battery': CarBattery, 'lead-metal': LeadMetal, 'old-pipe': OldPipe, 'blue-window': BlueWindow, 'sand-bowl': SandBowl,
}

/** The dark town gets one of its lights back with every task. */
export const NightTown = ({ ready }: { ready: number }) => {
  const at = (n: number) => (ready >= n ? 'is-ready' : 'not-ready')
  const wall = { stroke: INK, strokeWidth: 5, strokeLinejoin: 'round' } as const
  const LIGHT = '#ffe08a'
  const Lit = ({ x, y, cols, rows, w = 14, h = 16, gap = 8 }: { x: number; y: number; cols: number; rows: number; w?: number; h?: number; gap?: number }) => <>{range(cols * rows).map((i) => <rect key={i} x={x + (i % cols) * (w + gap)} y={y + Math.floor(i / cols) * (h + gap)} width={w} height={h} fill={LIGHT} stroke={INK} strokeWidth="3" />)}</>
  return (
    <svg viewBox="0 0 640 300" preserveAspectRatio="xMidYMid slice" className="shop" aria-hidden="true" focusable="false">
      <rect width="640" height="300" fill="#2a3d70" /><path d="M0 200q90-60 200-24t220-20 220 30v60H0z" fill="#20305a" />
      <g className={at(8)}><path d="M584 30a26 26 0 1 0 22 40 30 30 0 0 1-22-40z" fill="#fff0c4" />{[[40, 34], [118, 22], [206, 40], [330, 24], [430, 42], [512, 20], [280, 66], [500, 76]].map(([x, y]) => <path key={x} d={`M${x} ${y - 6}l2 4 4 2-4 2-2 4-2-4-4-2 4-2z`} fill="#fff0c4" />)}</g>

      <path d="M26 232V74h86v158z" fill="#475a92" {...wall} /><path d="M20 62h98v14H20z" fill="#5d73b3" {...wall} /><g className={at(1)}><Lit x={40} y={136} cols={3} rows={3} /><rect x="50" y="22" width="38" height="104" rx="8" fill="#2b2f38" {...wall} /><rect x="56" y="34" width="26" height="78" rx="3" fill="#4ed8cf" stroke={INK} strokeWidth="3" /><path d="M71 56l-9 16h7l-3 14 11-18h-8z" fill={GOLD} stroke={INK} strokeWidth="2.5" strokeLinejoin="round" /></g>

      <path d="M130 232V108h100v124z" fill="#7a4d78" {...wall} /><path d="M160 232v-34h40v34z" fill="#3a2744" {...wall} strokeWidth={4} /><g className={at(2)}><rect x="140" y="120" width="80" height="58" rx="4" fill="#8fd0e6" {...wall} /><path d="M152 134h30M152 146h44" stroke="#fff" strokeWidth="5" strokeLinecap="round" /><path d="M148 172l16-14 12 8 18-18 20 14v10z" fill="#5bbf6a" stroke={INK} strokeWidth="3" strokeLinejoin="round" /></g>

      <path d="M252 232V130h118v102z" fill="#b5673a" {...wall} /><path d="M242 132l69-44 69 44z" fill="#8f3f4f" {...wall} /><path d="M299 232v-32h24v32z" fill="#3a2744" {...wall} strokeWidth={4} /><g className={at(5)}><Lit x={262} y={146} cols={1} rows={2} w={24} h={22} /><Lit x={336} y={146} cols={1} rows={2} w={24} h={22} /><rect x="294" y="142" width="34" height="26" fill={PAPER} stroke={INK} strokeWidth="3" />{range(15).map((i) => <rect key={i} x={297.5 + (i % 5) * 5.6} y={146 + Math.floor(i / 5) * 6.6} width="4.4" height="5.2" fill={i === 8 ? COBALT : '#2b7468'} />)}<circle cx="311" cy="114" r="10" fill={LIGHT} stroke={INK} strokeWidth="4" /></g>

      <path d="M392 232V96q0-10 10-10h84q10 0 10 10v136z" fill="#5f6f8f" {...wall} /><path d="M384 86l60-40 60 40z" fill="#475a92" {...wall} /><path d="M420 216v-66q0-34 24-34t24 34v66z" fill="#2c3a5c" {...wall} /><g className={at(6)}><path d="M420 216v-66q0-34 24-34t24 34v66z" fill="#3f63ff" {...wall} /><path d="M444 116v100M420 154h48M420 186h48" stroke={INK} strokeWidth="4" /><path d="M444 140l5 10 10 4-10 4-5 10-5-10-10-4 10-4z" fill="#bcd0ff" stroke={INK} strokeWidth="2.5" strokeLinejoin="round" /></g>

      <path d="M0 230h640v70H0z" fill="#33443f" {...wall} /><path d="M0 252h640v48H0z" fill="#4a5262" /><path d="M20 292h46M120 292h46M220 292h46M320 292h46M420 292h46M520 292h46" stroke="#c9cfd8" strokeWidth="4" strokeLinecap="round" />
      <path d="M514 230v-6h110v6z" fill="#8a5a3a" {...wall} /><g className={at(3)}><path d="M520 226q16-26 36-14l6-20h22l6 20q20-10 30 14z" fill={SAND} {...wall} strokeWidth={4} /><path d="M573 192v-20" stroke={INK} strokeWidth="4" /><path d="M573 172l16 5-16 6z" fill={OXYGEN} stroke={INK} strokeWidth="3" strokeLinejoin="round" /></g>

      {[122, 382, 508].map((x) => <path key={x} d={`M${x} 250V160q0-12 12-12h6`} fill="none" stroke={INK} strokeWidth="7" strokeLinecap="round" />)}<g className={at(4)}>{[122, 382, 508].map((x) => <g key={x}><path d={`M${x + 18} 156l-26 94h64z`} fill={LIGHT} opacity=".28" /><path d={`M${x} 250V160q0-12 12-12h6`} fill="none" stroke={ZINC} strokeWidth="3" strokeLinecap="round" /><path d={`M${x + 6} 156q12-16 24 0z`} fill={LIGHT} stroke={INK} strokeWidth="4" strokeLinejoin="round" /></g>)}</g>

      <path d="M150 278v-52q0-10 10-10h142q12 0 12 12v50z" fill="#3b8f5a" {...wall} /><g className={at(7)}><path d="M160 226h132v24H160z" fill={LIGHT} stroke={INK} strokeWidth="4" strokeLinejoin="round" /><path d="M193 226v24M226 226v24M259 226v24" stroke={INK} strokeWidth="4" /><path d="M314 262l44-8v24l-44-6z" fill={LIGHT} opacity=".7" /></g>{[182, 280].map((x) => <circle key={x} cx={x} cy="278" r="13" fill="#2b2f38" {...wall} />)}
      <path d="M398 280v-20q2-8 18-10l12-14q4-6 12-6h30q8 0 13 6l12 14q14 2 14 12v18z" fill={OXYGEN} {...wall} /><path d="M430 250l8-10h12v10zM458 240h12q4 0 6 2l6 8h-24z" fill="#bfe6ef" stroke={INK} strokeWidth="3" strokeLinejoin="round" /><g className={at(8)}><path d="M508 262l56-10v30l-56-10z" fill={LIGHT} opacity=".75" /><circle cx="504" cy="266" r="6" fill="#fff6d2" stroke={INK} strokeWidth="3" /></g>{[424, 482].map((x) => <circle key={x} cx={x} cy="281" r="12" fill="#2b2f38" {...wall} />)}
    </svg>
  )
}
