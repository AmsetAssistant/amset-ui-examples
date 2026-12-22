import type { BoardColumn, MenuAction, MenubarMenu, NavigationMenuItem, SortableItem, TreeNode } from '@amset-ui/react'

import { dayFromToday } from './today'

/** The files of the Northwind docs workspace, as the file tree reads them. */
export const WORKSPACE_PATHS: readonly string[] = [
  'Board/',
  'Board/Q4 board report.md',
  'Board/2027 budget.xlsx',
  'Finance/',
  'Finance/Invoicing playbook.md',
  'Finance/Month-end checklist.md',
  'Finance/VAT rules by country.md',
  'Sales/',
  'Sales/Pricing 2027.md',
  'Sales/Enterprise proposal template.docx',
  'Onboarding.md',
]

export const WORKSPACE_FILE_DETAILS: Readonly<Record<string, string>> = {
  'Board/Q4 board report.md': '18 KB',
  'Board/2027 budget.xlsx': '240 KB',
  'Finance/Invoicing playbook.md': '32 KB',
  'Finance/Month-end checklist.md': '6 KB',
  'Finance/VAT rules by country.md': '11 KB',
  'Sales/Pricing 2027.md': '9 KB',
  'Sales/Enterprise proposal template.docx': '88 KB',
  'Onboarding.md': '4 KB',
}

export const DEFAULT_FILE = 'Board/Q4 board report.md'

/** The headings of the open document, for the outline. */
export const OUTLINE: readonly TreeNode[] = [
  {
    key: 'summary',
    label: 'Executive summary',
    children: [
      { key: 'highlights', label: 'Highlights' },
      { key: 'risks', label: 'Risks and mitigations' },
    ],
  },
  {
    key: 'financials',
    label: 'Financials',
    children: [
      { key: 'revenue', label: 'Revenue by region', detail: '€4.2M' },
      { key: 'costs', label: 'Operating costs', detail: '€2.9M' },
      { key: 'cash', label: 'Cash position' },
    ],
  },
  { key: 'people', label: 'People and hiring' },
  { key: 'next', label: 'Plan for Q1 2027' },
]

export const DOCUMENT_TEXT = `Northwind closed Q4 with revenue of €4.2M, 18% above Q4 2025. Growth came mostly from Iberia, where the new invoicing flow shortened payment times by nine days.

Operating costs stayed at €2.9M. The biggest new line is the Berlin office, which opened in October with six people.

For Q1 2027 we propose two priorities: launching the self-service portal for enterprise customers and hiring a second collections specialist in Lisbon.`

export const DOCUMENT_QUOTE = 'Growth came mostly from Iberia, where the new invoicing flow shortened payment times by nine days. The Berlin office opened in October with six people and is already billing its first customers.'

export const NAVIGATION: readonly NavigationMenuItem[] = [
  {
    key: 'docs',
    label: 'Docs',
    links: [
      { key: 'mine', label: 'My documents', href: '/workspace', description: 'Everything you created or edited recently.', current: true },
      { key: 'starred', label: 'Starred', href: '/workspace', description: 'The documents you pinned for quick access.' },
    ],
  },
  {
    key: 'templates',
    label: 'Templates',
    links: [
      { key: 'reports', label: 'Board reports', href: '/workspace', description: 'Quarterly report with financials and hiring.' },
      { key: 'proposals', label: 'Proposals', href: '/workspace', description: 'Enterprise proposal with pricing tables.' },
    ],
  },
  { key: 'shared', label: 'Shared with me', href: '/files' },
]

const FILE_MENU: readonly MenuAction[] = [
  { key: 'new', label: 'New document', detail: 'Ctrl+N' },
  { key: 'rename', label: 'Rename…' },
  { key: 'export-pdf', label: 'Export as PDF', separatedBefore: true },
  { key: 'delete', label: 'Move to trash', destructive: true, separatedBefore: true },
]

export const MENUS: readonly MenubarMenu[] = [
  { key: 'file', label: 'File', actions: FILE_MENU },
  {
    key: 'edit',
    label: 'Edit',
    actions: [
      { key: 'undo', label: 'Undo', detail: 'Ctrl+Z' },
      { key: 'redo', label: 'Redo', detail: 'Ctrl+Y' },
      { key: 'find', label: 'Find in document', detail: 'Ctrl+F', separatedBefore: true },
    ],
  },
  {
    key: 'view',
    label: 'View',
    actions: [
      { key: 'properties', label: 'Properties' },
      { key: 'palette', label: 'Command palette', detail: 'Ctrl+K' },
      { key: 'quick-actions', label: 'Show or hide quick actions' },
      { key: 'tour', label: 'Take the tour', separatedBefore: true },
    ],
  },
]

export const EXPORT_ACTIONS: readonly MenuAction[] = [
  { key: 'export-pdf', label: 'Export as PDF' },
  { key: 'export-docx', label: 'Export as Word' },
  { key: 'export-md', label: 'Export as Markdown' },
]

export const FILE_CONTEXT_ACTIONS: readonly MenuAction[] = [
  { key: 'open', label: 'Open' },
  { key: 'rename', label: 'Rename…' },
  { key: 'properties', label: 'Properties' },
  { key: 'delete', label: 'Move to trash', destructive: true, separatedBefore: true },
]

export const MORE_ACTIONS: readonly MenuAction[] = [
  { key: 'duplicate', label: 'Duplicate document' },
  { key: 'history', label: 'Version history' },
  { key: 'tour', label: 'Take the tour' },
]

export const INITIAL_SECTIONS: readonly SortableItem[] = [
  { key: 'summary', label: 'Executive summary', detail: '1 page' },
  { key: 'financials', label: 'Financials', detail: '4 pages' },
  { key: 'people', label: 'People and hiring', detail: '2 pages' },
  { key: 'next', label: 'Plan for Q1 2027', detail: '1 page' },
]

export const APPENDICES: readonly SortableItem[] = [
  { key: 'a', label: 'A · Revenue table' },
  { key: 'b', label: 'B · Headcount' },
  { key: 'c', label: 'C · Glossary' },
]

export const REVIEW_BOARD: readonly BoardColumn[] = [
  { key: 'draft', title: 'Draft', cards: [{ key: 'next', title: 'Plan for Q1 2027', detail: 'Tom Becker' }] },
  {
    key: 'review',
    title: 'In review',
    limit: 2,
    cards: [
      { key: 'financials', title: 'Financials', detail: 'Lucía Romero' },
      { key: 'people', title: 'People and hiring', detail: 'Ana Ruiz' },
    ],
  },
  { key: 'approved', title: 'Approved', cards: [{ key: 'summary', title: 'Executive summary', detail: 'Daniel Ortega' }] },
]

export interface Asset {
  readonly key: string
  readonly name: string
  readonly kind: 'chart' | 'photo' | 'table'
  readonly isNew?: boolean
}

export const ASSETS: readonly Asset[] = [
  { key: 'rev-chart', name: 'Revenue by region', kind: 'chart', isNew: true },
  { key: 'cost-chart', name: 'Operating costs', kind: 'chart' },
  { key: 'berlin', name: 'Berlin office opening', kind: 'photo' },
  { key: 'team', name: 'Finance team offsite', kind: 'photo' },
  { key: 'headcount', name: 'Headcount by office', kind: 'table' },
  { key: 'pricing', name: '2027 price list', kind: 'table', isNew: true },
]

export const DOCUMENT_TAGS: readonly string[] = ['Board', 'Q4 2026', 'Confidential', 'Finance', 'Iberia', 'Berlin', 'Hiring', 'Budget 2027']

export interface RecentDoc {
  readonly key: string
  readonly title: string
  readonly editedBy: string
  readonly edited: string
}

const RECENT_TITLES: readonly (readonly [string, string])[] = [
  ['Q4 board report', 'Lucía Romero'], ['2027 budget', 'Daniel Ortega'], ['Invoicing playbook', 'Lucía Romero'],
  ['Month-end checklist', 'Ana Ruiz'], ['VAT rules by country', 'Tom Becker'], ['Pricing 2027', 'Marta Gil'],
  ['Enterprise proposal template', 'Marta Gil'], ['Onboarding', 'Ana Ruiz'], ['Berlin office handbook', 'Tom Becker'],
  ['Collections policy', 'Lucía Romero'], ['Security review notes', 'Tom Becker'], ['Customer survey results', 'Marta Gil'],
  ['Hiring plan Lisbon', 'Ana Ruiz'], ['Supplier contracts index', 'Daniel Ortega'],
]

export const RECENT_DOCS: readonly RecentDoc[] = RECENT_TITLES.map(([title, editedBy], index) => ({
  key: `doc-${String(index)}`,
  title,
  editedBy,
  edited: dayFromToday(-index),
}))

export interface Activity {
  readonly key: string
  readonly text: string
  readonly when: string
}

const ACTIVITY_TEXTS: readonly string[] = [
  'Lucía Romero commented on Financials', 'Tom Becker renamed "Pricing draft" to Pricing 2027',
  'Ana Ruiz approved Executive summary', 'Marta Gil shared Enterprise proposal template with Sales',
  'Daniel Ortega exported Q4 board report as PDF', 'Lucía Romero moved Month-end checklist to Finance',
  'Tom Becker restored version 12 of VAT rules by country', 'Ana Ruiz added 3 images to Q4 board report',
  'Marta Gil created Customer survey results', 'Daniel Ortega starred 2027 budget',
  'Lucía Romero resolved 4 comments', 'Tom Becker changed sharing of Onboarding to Everyone',
]

export const ACTIVITY: readonly Activity[] = ACTIVITY_TEXTS.map((text, index) => ({
  key: `act-${String(index)}`,
  text,
  when: `${String(index + 1)} h ago`,
}))
