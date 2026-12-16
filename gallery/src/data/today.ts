/** Every business screen counts days from this date, so screenshots stay the same. */
export const TODAY = '2026-12-15'

const DAY_MS = 86_400_000
const ISO_DATE_LENGTH = 10

/** `YYYY-MM-DD` for the day `days` after TODAY (negative goes back). */
export function dayFromToday(days: number): string {
  const base = new Date(`${TODAY}T12:00:00Z`)
  return new Date(base.getTime() + days * DAY_MS).toISOString().slice(0, ISO_DATE_LENGTH)
}

/** A local Date for the day `days` after TODAY, at `time` (HH:MM). */
export function dateFromToday(days: number, time = '09:00'): Date {
  return new Date(`${dayFromToday(days)}T${time}:00`)
}

const EUROS = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'EUR', maximumFractionDigits: 0 })
const EUROS_EXACT = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'EUR' })
const SHORT_DATE = new Intl.DateTimeFormat('en-US', { month: 'short', day: 'numeric', year: 'numeric', timeZone: 'UTC' })

/** Whole euros: €12,480. */
export function euros(value: number): string {
  return EUROS.format(value)
}

/** Euros with cents: €1,240.50. */
export function eurosExact(value: number): string {
  return EUROS_EXACT.format(value)
}

/** `2026-12-15` as `Dec 15, 2026`. */
export function shortDate(isoDay: string): string {
  return SHORT_DATE.format(new Date(`${isoDay}T00:00:00Z`))
}
