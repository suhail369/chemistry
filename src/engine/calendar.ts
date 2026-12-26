/** A child's own calendar day, for example "2026-12-26". Never UTC. */
export type Day = string

const pad = (n: number) => String(n).padStart(2, '0')

export function localDay(date: Date): Day {
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`
}

// Noon UTC keeps day arithmetic clear of clock changes.
const noon = (day: Day) => Date.parse(`${day}T12:00:00Z`)
const DAY_MS = 86_400_000

export function addDays(day: Day, count: number): Day {
  return new Date(noon(day) + count * DAY_MS).toISOString().slice(0, 10)
}

export function daysBetween(from: Day, to: Day): number {
  return Math.round((noon(to) - noon(from)) / DAY_MS)
}
