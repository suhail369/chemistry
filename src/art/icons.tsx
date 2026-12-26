import type { ReactNode } from 'react'

const Svg = ({ children, box = 48 }: { children: ReactNode; box?: number }) => (
  <svg viewBox={`0 0 ${box} ${box}`} className="icon" aria-hidden="true" focusable="false">{children}</svg>
)
const ink = { stroke: '#17261f', strokeWidth: 2.6, strokeLinejoin: 'round', strokeLinecap: 'round' } as const

/** Pictures a child can choose, for a player tile or as "My trick". */
export const PICTURES: Record<string, ReactNode> = {
  rocket: <><path d="M24 4c9 7 11 17 9 28H15C13 21 15 11 24 4z" fill="#fdf8ec" {...ink} /><circle cx="24" cy="19" r="4.5" fill="#2f74c9" {...ink} /><path d="M15 24l-7 11 8-2M33 24l7 11-8-2" fill="#d63d2e" {...ink} /><path d="M19 33q5 14 10 0z" fill="#ffb92e" {...ink} /></>,
  kite: <><path d="M26 4l14 14-14 18-13-16z" fill="#ffb92e" {...ink} /><path d="M26 4v32M13 20l27-2" fill="none" {...ink} /><path d="M26 36q-8 2-6 6t-9 3" fill="none" {...ink} /></>,
  crystal: <><path d="M16 6h16l9 12-17 25L7 18z" fill="#a9dcec" {...ink} /><path d="M7 18h34M16 6l4 12 4 25 4-25 4-12" fill="none" {...ink} /></>,
  compass: <><circle cx="24" cy="24" r="19" fill="#fdf8ec" {...ink} /><path d="M32 14l-5 13-11 7 5-13z" fill="#d63d2e" {...ink} /><circle cx="24" cy="24" r="2.2" fill="#17261f" /></>,
  leaf: <><path d="M8 40C6 18 20 6 41 7c1 22-11 35-33 33z" fill="#3b9c4f" {...ink} /><path d="M8 40L30 18M17 31l-1-9M22 26l9 0" fill="none" {...ink} /></>,
  bolt: <path d="M28 3L9 27h12l-3 18 20-26H26z" fill="#ffb92e" {...ink} />,
  shell: <><path d="M24 42C10 38 5 26 8 15c4-9 28-9 32 0 3 11-2 23-16 27z" fill="#f2a08a" {...ink} /><path d="M24 42V9M24 42L14 11M24 42L34 11" fill="none" {...ink} /></>,
  key: <><circle cx="15" cy="17" r="10" fill="#ffb92e" {...ink} /><circle cx="15" cy="17" r="3.4" fill="#fdf8ec" {...ink} /><path d="M22 24l18 18M33 35l5-5M38 40l4-4" fill="none" {...ink} strokeWidth={5} /></>,
  mountain: <><path d="M3 41L19 10l9 15 5-7 12 23z" fill="#6f8f86" {...ink} /><path d="M19 10l-6 12 6-2 4 4 2-4z" fill="#fdf8ec" {...ink} /></>,
  wave: <><path d="M3 34C6 14 24 6 35 15c-9 0-10 9-3 12 5 2 10-1 13-3v18H3z" fill="#2f86bd" {...ink} /><path d="M9 34q8-14 18-12" fill="none" stroke="#fdf8ec" strokeWidth="3" strokeLinecap="round" /></>,
  drop: <><path d="M24 4c9 13 14 19 14 27a14 14 0 0 1-28 0c0-8 5-14 14-27z" fill="#3d9fd1" {...ink} /><path d="M17 31q1 6 7 7" fill="none" stroke="#fdf8ec" strokeWidth="3.4" strokeLinecap="round" /></>,
  star: <path d="M24 4l6 13 14 2-10 10 2 15-12-7-12 7 2-15L4 19l14-2z" fill="#ffb92e" {...ink} />,
}
export const pictureNames = Object.keys(PICTURES)
export const Picture = ({ name }: { name: string }) => <Svg>{PICTURES[name] ?? PICTURES.star}</Svg>

const line = { fill: 'none', stroke: 'currentColor', strokeWidth: 3.4, strokeLinecap: 'round', strokeLinejoin: 'round' } as const
const ICONS = {
  speaker: <><path d="M7 18v12h8l11 9V9L15 18z" {...line} fill="currentColor" /><path d="M33 17q5 7 0 14M38 11q10 13 0 26" {...line} /></>,
  sounds: <><path d="M18 36V12l20-4v24" {...line} /><ellipse cx="13" cy="36" rx="5.5" ry="4.5" {...line} fill="currentColor" /><ellipse cx="33" cy="32" rx="5.5" ry="4.5" {...line} fill="currentColor" /></>,
  soundsOff: <><path d="M18 36V22M18 12l20-4v14M38 29v3" {...line} /><ellipse cx="13" cy="36" rx="5.5" ry="4.5" {...line} fill="currentColor" /><path d="M7 7l34 34" {...line} /></>,
  next: <path d="M10 24h26M26 12l12 12-12 12" {...line} />,
  back: <path d="M38 24H12M22 12L10 24l12 12" {...line} />,
  close: <path d="M12 12l24 24M36 12L12 36" {...line} />,
  check: <path d="M8 26l11 11 21-26" {...line} strokeWidth={5} />,
  plus: <path d="M24 9v30M9 24h30" {...line} strokeWidth={5} />,
  minus: <path d="M9 24h30" {...line} strokeWidth={5} />,
  erase: <><path d="M17 11h24v26H17L5 24z" {...line} /><path d="M23 19l10 10M33 19L23 29" {...line} /></>,
  lock: <><rect x="10" y="21" width="28" height="20" rx="4" {...line} /><path d="M16 21v-6a8 8 0 0 1 16 0v6" {...line} /></>,
  remember: <><rect x="7" y="16" width="34" height="24" rx="4" {...line} /><path d="M12 16v-4h24v4M20 28h8" {...line} /></>,
  learn: <><circle cx="21" cy="21" r="13" {...line} /><path d="M31 31l11 11M21 15v12M15 21h12" {...line} /></>,
  show: <><rect x="8" y="8" width="20" height="22" rx="4" {...line} /><path d="M24 22l5 19 4-8 8-4z" {...line} fill="currentColor" /></>,
  challenge: <><path d="M8 18l4-9h24l4 9zM11 18v22h26V18M20 40V28h9v12" {...line} /></>,
  table: <><path d="M6 10h7v28H6zM35 10h7v28h-7zM13 24h22v14H13zM13 31h22M20 24v14M28 24v14M6 24h7M35 24h7" {...line} strokeWidth={2.6} /></>,
  drawer: <><rect x="5" y="8" width="38" height="14" rx="3" {...line} /><path d="M3 24h42v16H3zM20 32h8M20 15h8" {...line} /></>,
  find: <><circle cx="21" cy="21" r="13" {...line} /><path d="M31 31l11 11" {...line} /></>,
}
export type IconName = keyof typeof ICONS
export const Icon = ({ name }: { name: IconName }) => <Svg>{ICONS[name]}</Svg>

/** How well an element is remembered: shape and fill change together, never colour alone. */
export function Specimen({ stage }: { stage: 'new' | 'learning' | 'strong' | 'longTerm' }) {
  return (
    <svg viewBox="0 0 24 24" className={`specimen specimen-${stage}`} aria-hidden="true" focusable="false">
      {stage === 'new' && <circle cx="12" cy="12" r="7" fill="none" stroke="currentColor" strokeWidth="2" strokeDasharray="3 3" />}
      {stage === 'learning' && <><path d="M12 4l8 8-8 8-8-8z" fill="#fdf8ec" stroke="#17261f" strokeWidth="2" /><path d="M4 12h16l-8 8z" fill="#17261f" /></>}
      {stage === 'strong' && <path d="M12 3l9 9-9 9-9-9z" fill="#17261f" />}
      {stage === 'longTerm' && <><path d="M12 1l3.2 6.8L23 9l-5.6 5.2L18.8 22 12 18l-6.8 4 1.4-7.8L1 9l7.8-1.2z" fill="#17261f" /><circle cx="12" cy="12.6" r="2.8" fill="#ffb92e" /></>}
    </svg>
  )
}
