import type { ChatStarter, ModelProvider, Source, SuggestionGroup, UsageRecord } from '@amset-ui/react'

/** The usage history ends on this day, so the dashboard looks the same on every screenshot. */
export const CHAT_TODAY = '2026-12-15'

export const ASSISTANT_NAME = 'Atlas'

export const MODEL_PROVIDERS: readonly ModelProvider[] = [
  {
    key: 'northwind',
    label: 'Northwind AI',
    description: 'Hosted in the EU',
    models: [
      { key: 'nw-pro', label: 'Northwind Pro', description: 'Best for long reports' },
      { key: 'nw-swift', label: 'Northwind Swift', description: 'Fast and cheap' },
    ],
  },
  {
    key: 'local',
    label: 'Local model',
    description: 'Runs on your own server',
    models: [{ key: 'local-8b', label: 'Granite 8B', description: 'Private, no data leaves the office' }],
  },
  {
    key: 'orbit',
    label: 'Orbit Labs',
    available: false,
    unavailableReason: 'Add an API key in Settings to use it.',
    fixLabel: 'Add key',
  },
]

export const STARTERS: readonly ChatStarter[] = [
  { key: 'summary', title: 'Summarise last week', description: 'Sales, refunds and top products', prompt: 'Summarise last week’s sales for me.' },
  { key: 'email', title: 'Draft a customer email', description: 'Friendly, short, on brand', prompt: 'Draft an email to tell wholesale customers about our new prices.' },
  { key: 'stock', title: 'What is running low?', description: 'Stock under two weeks of sales', prompt: 'Which products will run out in the next two weeks?' },
  { key: 'refunds', title: 'Explain refunds', description: 'Why they went up in November', prompt: 'Why did refunds go up in November?' },
]

/** Clarifying questions the assistant asks before it writes the price update. */
export const PRICE_QUESTIONS: readonly SuggestionGroup[] = [
  { key: 'tone', question: 'Which tone should the email have?', options: ['Warm and personal', 'Short and factual'] },
  { key: 'when', question: 'When do the new prices start?', options: ['1 January', '1 February'] },
]

export const Q4_SOURCES: readonly Source[] = [
  { key: 's1', title: 'Q4 sales export', url: 'https://reports.example.com/q4-sales.csv', description: 'Orders from 1 October to 14 December' },
  { key: 's2', title: 'Green coffee price index, December', url: 'https://markets.example.org/coffee-index', description: 'Arabica futures rose 18% this quarter' },
  { key: 's3', title: 'Wholesale price list 2026', url: 'https://docs.example.com/price-list-2026', description: 'Current prices per kilo' },
]

export const EMAIL_DRAFT = `# New wholesale prices from 1 January

Hi {{first_name}},

Thank you for another great year with Ember & Oak.

Green coffee prices rose 18% this quarter, so from **1 January**
our wholesale prices go up by 6% on average:

| Blend         | Now      | From 1 January |
|---------------|----------|----------------|
| House Espresso| €21.40/kg| €22.60/kg      |
| Single Origin | €26.90/kg| €28.50/kg      |
| Decaf         | €23.10/kg| €24.50/kg      |

Orders placed before 31 December keep today’s prices.

Warm regards,
Lena from Ember & Oak
`

/** Canned answers: the page picks one after a short pause instead of calling a real model. */
export const CANNED_REPLIES: readonly string[] = [
  'Done. Revenue last week was €18,240, up 9% on the week before. Most of it came from the House Espresso 1 kg bag.',
  'Three products will run out within two weeks: Decaf 250 g, Ethiopia Guji 1 kg and the paper filters. Want me to draft purchase orders?',
  'Refunds rose in November because of 14 late deliveries from one courier. Switching those routes would have avoided 11 of them.',
  'Good question. I would start with the wholesale customers who ordered in the last 30 days: there are 48 of them.',
]

const DAY_MS = 86_400_000
const USAGE_DAYS = 28

interface DailyPattern {
  readonly model: string
  readonly input: number
  readonly output: number
  readonly costPerThousand: number
}

const PATTERNS: readonly DailyPattern[] = [
  { model: 'Northwind Pro', input: 42_000, output: 9_000, costPerThousand: 0.012 },
  { model: 'Northwind Swift', input: 65_000, output: 14_000, costPerThousand: 0.002 },
  { model: 'Granite 8B', input: 30_000, output: 8_000, costPerThousand: 0 },
]

/** Weekdays are busier than weekends; the wave keeps the chart from looking flat. */
function dayFactor(index: number): number {
  const WEEKEND_FACTOR = 0.3
  const WAVE = 0.25
  const weekday = new Date(Date.parse(`${CHAT_TODAY}T00:00:00Z`) - index * DAY_MS).getUTCDay()
  const weekend = weekday === 0 || weekday === 6
  return (weekend ? WEEKEND_FACTOR : 1) * (1 + WAVE * Math.sin(index))
}

function isoDay(index: number): string {
  return new Date(Date.parse(`${CHAT_TODAY}T00:00:00Z`) - index * DAY_MS).toISOString().slice(0, 10)
}

export const USAGE_RECORDS: readonly UsageRecord[] = Array.from({ length: USAGE_DAYS }, (_, index) =>
  PATTERNS.map((pattern) => {
    const factor = dayFactor(index)
    const inputTokens = Math.round(pattern.input * factor)
    const outputTokens = Math.round(pattern.output * factor)
    const cost = ((inputTokens + outputTokens) / 1000) * pattern.costPerThousand
    return { date: isoDay(index), model: pattern.model, inputTokens, outputTokens, cost }
  }),
).flat()

export const MONTHLY_LIMITS = { cost: 25, tokens: 6_000_000 } as const
