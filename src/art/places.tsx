import type { ReactNode } from 'react'

/** Small drawings of familiar places, for the hot and cold slider. */

const ink = { stroke: '#17261f', strokeWidth: 2.6, strokeLinejoin: 'round', strokeLinecap: 'round' } as const

const PLACE_ART: Record<string, ReactNode> = {
  coldest: <><circle cx="24" cy="24" r="21" fill="#2f74c9" {...ink} /><path d="M24 9v30M11 16.5l26 15M37 16.5l-26 15M20 12l4 4 4-4M20 36l4-4 4 4M12.5 22l5.5-1.5-1.5-5.5M35.5 26l-5.5 1.5 1.5 5.5M12.5 26l5.5 1.5-1.5 5.5M35.5 22l-5.5-1.5 1.5-5.5" fill="none" stroke="#fdf8ec" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" /></>,
  freezer: <><rect x="10" y="4" width="28" height="40" rx="4" fill="#cfeafb" {...ink} /><path d="M10 19h28M15 10v5M15 24v8" fill="none" {...ink} /><path d="M27 25v13M21.5 28.3l11 6.5M32.5 28.3l-11 6.5" fill="none" stroke="#2f74c9" strokeWidth="2.6" strokeLinecap="round" /></>,
  room: <><path d="M5 23L24 6l19 17v20H5z" fill="#fdf8ec" {...ink} /><path d="M3 25L24 6l21 19" fill="none" stroke="#17261f" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" /><path d="M20 43V30h9v13z" fill="#8a5a3a" {...ink} /><rect x="10" y="27" width="7" height="7" fill="#8fd0e6" {...ink} strokeWidth={2} /><rect x="32" y="27" width="7" height="7" fill="#8fd0e6" {...ink} strokeWidth={2} /></>,
  oven: <><rect x="6" y="6" width="36" height="37" rx="4" fill="#d5dce3" {...ink} /><path d="M6 16h36" {...ink} /><circle cx="14" cy="11" r="2" fill="#17261f" /><circle cx="24" cy="11" r="2" fill="#17261f" /><circle cx="34" cy="11" r="2" fill="#17261f" /><rect x="12" y="22" width="24" height="15" rx="2" fill="#ff9a3d" {...ink} /><path d="M17 33h14M20 29q4-5 8 0" fill="none" {...ink} strokeWidth={2.4} /></>,
  lava: <><path d="M3 43l14-25h14l14 25z" fill="#6b4a3f" {...ink} /><path d="M17 18h14l3 6-4 3 2 8-5-3-3 7-3-10-4 3 0-8-3-1z" fill="#ff7a2f" {...ink} strokeWidth={2.2} /><path d="M24 13V5M16 13l-4-6M32 13l4-6" fill="none" stroke="#ff7a2f" strokeWidth="4" strokeLinecap="round" /></>,
  sun: <><path d="M24 2v6M24 40v6M2 24h6M40 24h6M8.5 8.5l4.2 4.2M35.3 35.3l4.2 4.2M39.5 8.5l-4.2 4.2M12.7 35.3l-4.2 4.2" stroke="#ffb92e" strokeWidth="4" strokeLinecap="round" /><circle cx="24" cy="24" r="12.5" fill="#ffb92e" {...ink} /><path d="M18 22q3-3 6 0t6 0M18 28q3-3 6 0t6 0" fill="none" stroke="#e0701c" strokeWidth="2.4" strokeLinecap="round" /></>,
}
export const placeNames = Object.keys(PLACE_ART)
export const Place = ({ name }: { name: string }) => <svg viewBox="0 0 48 48" className="icon" aria-hidden="true" focusable="false">{PLACE_ART[name]}</svg>
