/** How many electrons each shell takes in the first 20 atoms. Shell 3 can hold more, but here it stops at 8. */
const STOPS = [2, 8, 8, 2]

export const total = (shells: number[]) => shells.reduce((a, b) => a + b, 0)

/** Always four, so the drawing never says how many this atom needs. */
export const four = (shells: number[] = []) => STOPS.map((_, i) => shells[i] ?? 0)

/** Where the next electron goes, counting shells from 1. */
export const nextShell = (now: number[]) => STOPS.findIndex((most, i) => (now[i] ?? 0) < most) + 1

/** The shells of an atom with this many electrons, up to 20. */
export function shellsFor(electrons: number): number[] {
  const shells: number[] = []
  for (let left = electrons, i = 0; left > 0 && i < STOPS.length; left -= STOPS[i], i++) shells.push(Math.min(left, STOPS[i]))
  return shells
}
