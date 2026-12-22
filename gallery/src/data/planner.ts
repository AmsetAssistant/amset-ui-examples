import type { Holiday, OnboardingStep, Step, TimelineTask, WeekAgendaEvent, WeekSchedule, YearAgendaEvent } from '@amset-ui/react'

import { dayFromToday } from './today'

/** The team's week: Monday Dec 14 to Friday Dec 18, 2026. */
export const WEEK_EVENTS: readonly WeekAgendaEvent[] = [
  { key: 'standup-mon', title: 'Daily stand-up', date: dayFromToday(-1), start: '09:30', end: '09:45', tone: 'neutral', repeat: { freq: 'daily', until: dayFromToday(3) } },
  { key: 'ernst', title: 'Ernst Handel: renewal call', date: dayFromToday(0), start: '11:00', end: '12:00', tone: 'accent', detail: 'Roland Mendel' },
  { key: 'design', title: 'Checkout design review', date: dayFromToday(0), start: '15:00', end: '16:30', tone: 'secondary' },
  { key: 'payroll', title: 'Payroll cut-off', date: dayFromToday(0), start: '16:30', end: '17:00', tone: 'warning', locked: true },
  { key: 'release', title: 'Release 4.12 to production', date: dayFromToday(1), start: '10:00', end: '11:30', tone: 'success' },
  { key: 'one-on-one', title: '1:1 Nancy / Andrew', date: dayFromToday(2), start: '13:00', end: '13:30', tone: 'info' },
  { key: 'board', title: 'Quarterly board meeting', date: dayFromToday(3), start: '10:00', end: '13:00', tone: 'error' },
  { key: 'party', title: 'Team holiday lunch', date: dayFromToday(3), start: '14:00', end: '16:00', tone: 'tertiary' },
]

export const YEAR_EVENTS: readonly YearAgendaEvent[] = [
  { key: 'r1', date: '2026-01-20' }, { key: 'r2', date: '2026-02-17' }, { key: 'r3', date: '2026-03-24' },
  { key: 'r4', date: '2026-04-21' }, { key: 'r5', date: '2026-05-19' }, { key: 'r6', date: '2026-06-23' },
  { key: 'r7', date: '2026-07-21' }, { key: 'r8', date: '2026-09-15' }, { key: 'r9', date: '2026-10-20' },
  { key: 'r10', date: '2026-11-17' }, { key: 'r11', date: dayFromToday(1) }, { key: 'r11b', date: dayFromToday(1) },
]

/** Madrid office holidays around the end of the year. */
export const HOLIDAYS: readonly Holiday[] = [
  { date: '2026-12-08', name: 'Immaculate Conception', scope: 'national' },
  { date: '2026-12-24', name: 'Christmas Eve (office closed)', scope: 'local' },
  { date: '2026-12-25', name: 'Christmas Day' },
  { date: '2026-12-31', name: "New Year's Eve (office closed)", scope: 'local' },
  { date: '2027-01-01', name: "New Year's Day" },
  { date: '2027-01-06', name: 'Epiphany' },
]

export const OPENING_HOURS: WeekSchedule = [
  { day: 'monday', slots: [{ from: '09:00', to: '14:00' }, { from: '16:00', to: '19:00' }] },
  { day: 'tuesday', slots: [{ from: '09:00', to: '14:00' }, { from: '16:00', to: '19:00' }] },
  { day: 'wednesday', slots: [{ from: '09:00', to: '14:00' }, { from: '16:00', to: '19:00' }] },
  { day: 'thursday', slots: [{ from: '09:00', to: '14:00' }, { from: '16:00', to: '19:00' }] },
  { day: 'friday', slots: [{ from: '09:00', to: '15:00' }] },
  { day: 'saturday', slots: [{ from: '10:00', to: '13:00' }] },
  { day: 'sunday', slots: [] },
]

export const MILESTONES: readonly TimelineTask[] = [
  { key: 'discovery', title: 'Discovery', from: '2026-11-02', to: '2026-11-20', tone: 'success', progress: 100, detail: 'Workshops with Ernst Handel' },
  { key: 'design', title: 'Design', from: '2026-11-16', to: '2026-12-11', tone: 'success', progress: 100 },
  { key: 'build', title: 'Build web shop', from: '2026-12-01', to: '2027-01-29', tone: 'info', progress: 35 },
  { key: 'migration', title: 'Catalog migration', from: '2027-01-11', to: '2027-02-05', tone: 'warning', progress: 0 },
  { key: 'launch', title: 'Launch', from: '2027-02-15', to: '2027-02-19', tone: 'accent', progress: 0 },
]

export const NEW_HIRE_STEPS: readonly OnboardingStep[] = [
  { key: 'contract', title: 'Sign the contract', description: 'Sent by HR on Dec 1', done: true },
  { key: 'laptop', title: 'Collect your laptop', description: 'From Steven at the Madrid office', done: true },
  { key: 'accounts', title: 'Set up email and Slack', description: 'Use the invite in your personal inbox', done: false },
  { key: 'security', title: 'Security training', description: '30-minute video and quiz', done: false },
  { key: 'buddy', title: 'Coffee with your buddy', description: 'Margaret Peacock', done: false, optional: true },
]

export const RELEASE_STEPS: readonly Step[] = [
  { key: 'freeze', title: 'Code freeze', description: 'Dec 14' },
  { key: 'qa', title: 'QA sign-off', description: 'Dec 15' },
  { key: 'deploy', title: 'Deploy', description: 'Dec 16, 10:00' },
  { key: 'monitor', title: 'Monitor', description: 'Dec 16–18' },
]

export const ON_SHIFT: readonly string[] = ['Nancy Davolio', 'Margaret Peacock', 'Steven Buchanan']
