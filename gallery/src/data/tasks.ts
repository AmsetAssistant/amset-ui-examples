import { dayFromToday } from './today'

export const STAGES = ['To do', 'In progress', 'Review', 'Done'] as const
export type Stage = (typeof STAGES)[number]

export const LABELS = ['Feature', 'Bug', 'Design', 'Docs', 'Ops'] as const
export type TaskLabel = (typeof LABELS)[number]

export interface Task {
  readonly key: string
  readonly title: string
  readonly description: string
  readonly assignee: string
  readonly label: TaskLabel
  /** `YYYY-MM-DD`. */
  readonly due: string
  readonly stage: Stage
}

export const SPRINT = { name: 'Sprint 24', ends: dayFromToday(8) } as const

export const TEAM: readonly string[] = ['Maya Patel', 'Lucas Moreau', 'Sofia Rossi', 'Daniel Kim', 'Hannah Becker']

type Row = readonly [key: string, title: string, description: string, assignee: string, label: TaskLabel, dueInDays: number, stage: Stage]

const ROWS: readonly Row[] = [
  ['WEB-412', 'Saved card on checkout', 'Let returning customers pay with the card on file.', 'Maya Patel', 'Feature', 6, 'To do'],
  ['WEB-418', 'Invoice PDF cuts the footer', 'Long addresses push the totals onto a second page.', 'Lucas Moreau', 'Bug', 2, 'To do'],
  ['WEB-421', 'Empty state for reports', 'Illustration and a first action when there is no data yet.', 'Sofia Rossi', 'Design', 9, 'To do'],
  ['WEB-425', 'Webhooks guide', 'Retries, signatures and a sample payload for each event.', 'Hannah Becker', 'Docs', 12, 'To do'],
  ['WEB-398', 'Team roles in settings', 'Owner, admin, member and viewer with per-project access.', 'Daniel Kim', 'Feature', 3, 'In progress'],
  ['WEB-402', 'Slow search on customers', 'Index the company name and debounce the query.', 'Lucas Moreau', 'Bug', -1, 'In progress'],
  ['WEB-406', 'Nightly backup to cold storage', 'Move the 02:00 dump to the archive bucket.', 'Daniel Kim', 'Ops', 4, 'In progress'],
  ['WEB-389', 'New onboarding checklist', 'Five steps that unlock the dashboard.', 'Sofia Rossi', 'Design', 1, 'Review'],
  ['WEB-393', 'CSV import for products', 'Map columns, preview and report the rows that fail.', 'Maya Patel', 'Feature', 0, 'Review'],
  ['WEB-371', 'Dark mode for charts', 'Chart colors follow the theme tokens.', 'Sofia Rossi', 'Design', -3, 'Done'],
  ['WEB-377', 'Rate limit on login', 'Five tries a minute per address, then a short wait.', 'Lucas Moreau', 'Ops', -2, 'Done'],
]

export const TASKS: readonly Task[] = ROWS.map(([key, title, description, assignee, label, dueInDays, stage]) => ({
  key, title, description, assignee, label, due: dayFromToday(dueInDays), stage,
}))
