import type { ReactNode } from 'react'

/** Original drawings. Each has a quiet state and an "on" state that shows what the element does. */
export interface SceneProps {
  on: boolean
}

export const Frame = ({ sky, children, on }: { sky: string; children: ReactNode; on: boolean }) => (
  <svg viewBox="0 0 320 240" preserveAspectRatio="xMidYMid slice" className={`scene${on ? ' is-on' : ''}`} aria-hidden="true" focusable="false">
    <rect width="320" height="240" fill={sky} />
    {children}
  </svg>
)

export const range = (n: number) => Array.from({ length: n }, (_, i) => i)
export const INK = '#17261f'
export const PAPER = '#fdf8ec'
