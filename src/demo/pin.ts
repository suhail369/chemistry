import type { Access, PinError, PinResult } from '../data/pin'

export type { Access, PinError, PinResult }

/** The demo build uses this file in place of data/pin.ts. There is no PIN and no login. */
const yes = async (_pin?: string): Promise<PinResult> => ({ ok: true })

export const PIN_LENGTH = 8
export const waitSeconds = () => 0
export const isEasyPin = (_pin: string) => false
export const enterPin = yes, checkPin = yes, confirmPin = yes, changePin = yes
export const lockDevice = async () => {}
export function watchAccess(show: (a: Access) => void): () => void {
  show({ state: 'open', familyId: 'demo' })
  return () => {}
}
