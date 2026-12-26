import { localDay, type Day } from '../engine/calendar'

const KEY = 'element-tray:test-days'

/** In test mode only, the parent page can jump ahead a day to see what comes back. */
export const testDays = () => (__TEST_MODE__ ? Number(localStorage.getItem(KEY) ?? 0) : 0)
export function setTestDays(days: number) {
  if (__TEST_MODE__) localStorage.setItem(KEY, String(days))
}

export function now(): Date {
  const date = new Date()
  const days = testDays()
  if (days) date.setDate(date.getDate() + days)
  return date
}
export const today = (): Day => localDay(now())
