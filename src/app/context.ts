import { createContext, useContext } from 'react'
import type { PackOutline } from '../engine/planner'
import type { ProgressMap, Session } from '../engine/types'
import type { Child } from '../data/records'
import type { Store } from '../data/store'

export interface Family {
  store: Store
  children: Child[]
}
export const FamilyContext = createContext<Family | null>(null)
export const useFamily = () => {
  const f = useContext(FamilyContext)
  if (!f) throw new Error('No family')
  return f
}

/** The child who is playing now, and everything known about their progress. */
export interface Player {
  child: Child
  sessions: Session[]
  latest: () => Session[]
  progress: ProgressMap
  passed: string[]
  pack: PackOutline | null
}
export const PlayerContext = createContext<Player | null>(null)
export const usePlayer = () => {
  const p = useContext(PlayerContext)
  if (!p) throw new Error('Nobody is playing')
  return p
}
