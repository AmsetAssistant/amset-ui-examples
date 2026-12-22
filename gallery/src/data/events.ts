import type { AgendaDay, AgendaEvent, TimelineEvent, TimelineResource } from '@amset-ui/react'

import { dateFromToday, dayFromToday } from './today'

/** The clock every deadline on the calendar page is measured against, so screenshots stay the same. */
export const NOW = dateFromToday(0, '10:30')

export const AGENDA_EVENTS: readonly AgendaEvent[] = [
  { key: 'e1', title: 'Weekly planning', date: dayFromToday(-14), time: '09:30', tone: 'accent' },
  { key: 'e2', title: 'Weekly planning', date: dayFromToday(-7), time: '09:30', tone: 'accent' },
  { key: 'e3', title: 'Weekly planning', date: dayFromToday(0), time: '09:30', tone: 'accent' },
  { key: 'e4', title: 'Weekly planning', date: dayFromToday(7), time: '09:30', tone: 'accent' },
  { key: 'e5', title: 'Northwind kickoff', date: dayFromToday(-10), time: '11:00', detail: 'Client call', tone: 'info' },
  { key: 'e6', title: 'Design review', date: dayFromToday(1), time: '15:00', tone: 'tertiary' },
  { key: 'e7', title: 'Release 4.2', date: dayFromToday(3), tone: 'success' },
  { key: 'e8', title: 'Web Summit Lisbon', date: dayFromToday(-5), endDate: dayFromToday(-3), tone: 'secondary' },
  { key: 'e9', title: 'Payroll cut-off', date: dayFromToday(0), time: '17:00', tone: 'warning' },
  { key: 'e10', title: 'Quarterly board meeting', date: dayFromToday(2), time: '10:00', tone: 'info' },
  { key: 'e11', title: 'Office closed', date: dayFromToday(9), endDate: dayFromToday(10), tone: 'neutral' },
  { key: 'e12', title: 'Year-end retro', date: dayFromToday(8), time: '16:00', tone: 'tertiary' },
  { key: 'e13', title: 'VAT return due', date: dayFromToday(-13), tone: 'error' },
  { key: 'e14', title: 'Product demo', date: dayFromToday(-6), time: '10:00', detail: 'Brightline Retail', tone: 'success' },
  { key: 'e15', title: 'Product demo', date: dayFromToday(1), time: '09:00', detail: 'Kestrel Logistics', tone: 'success' },
]

export interface Deadline {
  readonly key: string
  readonly title: string
  readonly customer: string
  readonly startedAt: Date
  readonly dueAt: Date
  readonly completedAt?: Date
}

export const DEADLINES: readonly Deadline[] = [
  { key: 'SUP-2291', title: 'Checkout returns a 502', customer: 'Brightline Retail', startedAt: dateFromToday(0, '08:45'), dueAt: dateFromToday(0, '12:45') },
  { key: 'SUP-2288', title: 'Export to CSV misses columns', customer: 'Kestrel Logistics', startedAt: dateFromToday(-1, '15:00'), dueAt: dateFromToday(0, '11:00') },
  { key: 'SUP-2283', title: 'Invite email never arrives', customer: 'Harbor & Pine', startedAt: dateFromToday(-1, '09:10'), dueAt: dateFromToday(0, '09:10') },
  { key: 'SUP-2279', title: 'Change the billing address', customer: 'Atlas Dental', startedAt: dateFromToday(-1, '10:00'), dueAt: dateFromToday(1, '10:00'), completedAt: dateFromToday(-1, '16:20') },
]

/** The next fixed deadline the whole team watches. */
export const PAYROLL_CUTOFF = dateFromToday(0, '17:00')

const DEMO_TIMES: readonly string[] = ['09:00', '09:30', '10:00', '11:00', '12:30', '15:00', '15:30', '16:30', '18:00']
const DEMO_DAYS = 7
const BUSY_EVERY = 3

/** A week of demo slots from tomorrow; some are already taken. */
export const DEMO_DAYS_AVAILABLE: readonly AgendaDay[] = Array.from({ length: DEMO_DAYS }, (_, index) => ({
  date: dayFromToday(index + 1),
  slots: DEMO_TIMES.map((time, slot) => ({ time, busy: (slot + index) % BUSY_EVERY === 0 })),
}))

export const PEOPLE: readonly TimelineResource[] = [
  { key: 'maya', label: 'Maya Patel', group: 'Product', data: { role: 'Product lead' } },
  { key: 'sofia', label: 'Sofia Rossi', group: 'Product', data: { role: 'Designer' } },
  { key: 'lucas', label: 'Lucas Moreau', group: 'Engineering', data: { role: 'Backend' } },
  { key: 'daniel', label: 'Daniel Kim', group: 'Engineering', data: { role: 'Platform' } },
  { key: 'hannah', label: 'Hannah Becker', group: 'Engineering', data: { role: 'Frontend' } },
]

export const ASSIGNMENTS: readonly TimelineEvent[] = [
  { key: 'a1', resource: 'maya', title: 'Northwind discovery', start: dayFromToday(-2), end: dayFromToday(2), tone: 'info' },
  { key: 'a2', resource: 'maya', title: 'Holiday', start: dayFromToday(6), end: dayFromToday(10), tone: 'neutral' },
  { key: 'a3', resource: 'sofia', title: 'Onboarding redesign', start: dayFromToday(-1), end: dayFromToday(4), tone: 'tertiary' },
  { key: 'a4', resource: 'lucas', title: 'Search indexing', start: dayFromToday(-2), end: dayFromToday(1), tone: 'accent' },
  { key: 'a5', resource: 'lucas', title: 'On call', start: dayFromToday(2), end: dayFromToday(8), tone: 'warning' },
  { key: 'a6', resource: 'daniel', title: 'Backups migration', start: dayFromToday(0), end: dayFromToday(5), tone: 'secondary' },
  { key: 'a7', resource: 'hannah', title: 'Release 4.2', start: dayFromToday(-2), end: dayFromToday(3), tone: 'success' },
  { key: 'a8', resource: 'hannah', title: 'Conference talk', start: dayFromToday(7), end: dayFromToday(9), tone: 'info' },
]

export const TIMELINE_START = dayFromToday(-2)
