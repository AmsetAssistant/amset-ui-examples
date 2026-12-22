import type {
  ActivityDay,
  CandlePoint,
  ChartSeries,
  FunnelStage,
  RingSection,
  SankeyLink,
  SankeyNode,
  ScatterSeries,
  SunburstNode,
  TrackerItem,
  TreemapItem,
  WaffleItem,
} from '@amset-ui/react'

import { dayFromToday } from './today'

export type PeriodKey = 'week' | 'month' | 'quarter'

export interface PeriodTotals {
  readonly revenue: number
  readonly orders: number
  readonly averageOrder: number
  readonly conversion: number
}

export const PERIODS: readonly { readonly key: PeriodKey; readonly label: string }[] = [
  { key: 'week', label: 'Last 7 days' },
  { key: 'month', label: 'December' },
  { key: 'quarter', label: 'Q4 2026' },
]

export const PERIOD_TOTALS: Readonly<Record<PeriodKey, PeriodTotals>> = {
  week: { revenue: 63_900, orders: 1_431, averageOrder: 44.65, conversion: 0.034 },
  month: { revenue: 121_400, orders: 2_756, averageOrder: 44.05, conversion: 0.032 },
  quarter: { revenue: 357_500, orders: 8_312, averageOrder: 43.01, conversion: 0.029 },
}

export const WEEKS = ['Oct 5', 'Oct 12', 'Oct 19', 'Oct 26', 'Nov 2', 'Nov 9', 'Nov 16', 'Nov 23', 'Nov 30', 'Dec 7', 'Dec 14'] as const

/** Sessions per week by channel: one legend drives this chart and the orders one. */
export const CHANNEL_SESSIONS: readonly ChartSeries[] = [
  { key: 'search', label: 'Organic search', values: [18_200, 18_900, 19_400, 19_100, 20_300, 21_000, 22_800, 27_400, 24_100, 23_600, 24_900] },
  { key: 'ads', label: 'Paid ads', values: [9_400, 9_800, 10_200, 11_000, 11_600, 12_900, 14_700, 19_800, 15_200, 13_400, 13_900] },
  { key: 'email', label: 'Email', values: [5_100, 4_800, 5_600, 5_200, 6_000, 6_300, 7_400, 11_200, 8_100, 6_900, 7_300] },
  { key: 'social', label: 'Social', values: [3_900, 4_200, 4_000, 4_600, 4_900, 5_300, 5_800, 8_400, 6_200, 5_900, 6_400] },
]

export const CHANNEL_ORDERS: readonly ChartSeries[] = [
  { key: 'search', label: 'Organic search', values: [612, 640, 655, 648, 690, 718, 781, 1_020, 842, 820, 866] },
  { key: 'ads', label: 'Paid ads', values: [301, 318, 330, 352, 371, 412, 470, 702, 498, 431, 449] },
  { key: 'email', label: 'Email', values: [214, 198, 236, 219, 251, 266, 318, 521, 352, 297, 310] },
  { key: 'social', label: 'Social', values: [88, 95, 91, 104, 111, 122, 133, 214, 148, 139, 151] },
]

export const FUNNEL: readonly FunnelStage[] = [
  { key: 'visit', label: 'Visited the store', value: 52_500 },
  { key: 'product', label: 'Viewed a product', value: 31_800 },
  { key: 'cart', label: 'Added to cart', value: 8_940 },
  { key: 'checkout', label: 'Started checkout', value: 4_210 },
  { key: 'paid', label: 'Paid', value: 1_776 },
]

export const SANKEY_NODES: readonly SankeyNode[] = [
  { key: 'search', label: 'Organic search' },
  { key: 'ads', label: 'Paid ads' },
  { key: 'email', label: 'Email' },
  { key: 'home', label: 'Home page' },
  { key: 'landing', label: 'Campaign landing' },
  { key: 'bought', label: 'Bought', tone: 'success' },
  { key: 'left', label: 'Left', tone: 'neutral' },
]

export const SANKEY_LINKS: readonly SankeyLink[] = [
  { source: 'search', target: 'home', value: 18_400 },
  { source: 'search', target: 'landing', value: 6_500 },
  { source: 'ads', target: 'landing', value: 11_800 },
  { source: 'ads', target: 'home', value: 2_100 },
  { source: 'email', target: 'landing', value: 5_200 },
  { source: 'email', target: 'home', value: 2_100 },
  { source: 'home', target: 'bought', value: 820 },
  { source: 'home', target: 'left', value: 21_780 },
  { source: 'landing', target: 'bought', value: 956 },
  { source: 'landing', target: 'left', value: 22_544 },
]

export const DAYS_OF_WEEK = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'] as const
export const HOURS = ['8h', '10h', '12h', '14h', '16h', '18h', '20h', '22h'] as const

/** Orders by weekday and two-hour slot over the last four weeks. */
export const ORDERS_BY_HOUR: readonly (readonly number[])[] = [
  [42, 88, 131, 104, 97, 126, 158, 71],
  [39, 91, 127, 110, 102, 131, 162, 69],
  [44, 85, 135, 98, 95, 122, 149, 66],
  [47, 93, 140, 115, 108, 137, 171, 80],
  [51, 99, 146, 121, 119, 152, 133, 58],
  [22, 64, 118, 132, 141, 120, 94, 47],
  [18, 51, 96, 117, 126, 138, 176, 92],
]

export const COMPETITORS_AXES = ['Price', 'Delivery speed', 'Product range', 'Support', 'Website', 'Returns'] as const

export const COMPETITORS: readonly ChartSeries[] = [
  { key: 'northwind', label: 'Northwind', values: [7, 9, 6, 9, 8, 7] },
  { key: 'contoso', label: 'Contoso Market', values: [8, 6, 9, 5, 7, 6] },
]

/** Daily cost per click of search ads, week by week, in euros. */
export const CPC_WEEKS: readonly CandlePoint[] = [
  { label: 'Oct 26', open: 0.62, high: 0.71, low: 0.58, close: 0.66 },
  { label: 'Nov 2', open: 0.66, high: 0.74, low: 0.61, close: 0.69 },
  { label: 'Nov 9', open: 0.69, high: 0.83, low: 0.67, close: 0.8 },
  { label: 'Nov 16', open: 0.8, high: 0.97, low: 0.78, close: 0.94 },
  { label: 'Nov 23', open: 0.94, high: 1.32, low: 0.9, close: 1.18 },
  { label: 'Nov 30', open: 1.18, high: 1.21, low: 0.86, close: 0.88 },
  { label: 'Dec 7', open: 0.88, high: 0.95, low: 0.79, close: 0.82 },
  { label: 'Dec 14', open: 0.82, high: 0.9, low: 0.77, close: 0.85 },
]

export const CAMPAIGNS: readonly ScatterSeries[] = [
  {
    key: 'search',
    label: 'Search',
    points: [
      { x: 4_200, y: 312, size: 18_400, label: 'Winter boots' },
      { x: 2_900, y: 251, size: 12_600, label: 'Brand terms' },
      { x: 6_100, y: 340, size: 21_300, label: 'Gift guide' },
    ],
  },
  {
    key: 'social',
    label: 'Social',
    points: [
      { x: 3_300, y: 96, size: 9_800, label: 'Reels: packing tips' },
      { x: 5_400, y: 188, size: 15_100, label: 'Black Friday teaser' },
    ],
  },
  {
    key: 'email',
    label: 'Email',
    points: [
      { x: 600, y: 221, size: 14_000, label: 'Advent newsletter' },
      { x: 450, y: 143, size: 8_900, label: 'Cart reminder' },
    ],
  },
]

export const QUARTER_TARGET = 400_000

export const BUDGET: readonly RingSection[] = [
  { key: 'search', label: 'Search ads', value: 13_200, tone: 'accent' },
  { key: 'social', label: 'Social ads', value: 8_700, tone: 'secondary' },
  { key: 'email', label: 'Email tools', value: 1_050, tone: 'tertiary' },
]

export const BUDGET_TOTAL = 30_000

export const TEAM_GOALS: readonly WaffleItem[] = [
  { key: 'enterprise', label: 'Enterprise sales', value: 92, tone: 'success' },
  { key: 'smb', label: 'Small business', value: 78, tone: 'accent' },
  { key: 'partners', label: 'Partners', value: 64, tone: 'warning' },
  { key: 'online', label: 'Online store', value: 104, tone: 'secondary' },
]

export const CUSTOMERS_BY_PLAN: readonly WaffleItem[] = [
  { key: 'starter', label: 'Starter', value: 612 },
  { key: 'team', label: 'Team', value: 437 },
  { key: 'business', label: 'Business', value: 188 },
  { key: 'enterprise', label: 'Enterprise', value: 47 },
]

export const CATEGORIES: readonly TreemapItem[] = [
  { key: 'outerwear', label: 'Outerwear', value: 38_400 },
  { key: 'footwear', label: 'Footwear', value: 27_900 },
  { key: 'bags', label: 'Bags', value: 16_300 },
  { key: 'knitwear', label: 'Knitwear', value: 14_800 },
  { key: 'accessories', label: 'Accessories', value: 11_200 },
  { key: 'home', label: 'Home', value: 7_600 },
  { key: 'gift', label: 'Gift cards', value: 5_200 },
]

export const REGIONS: readonly SunburstNode[] = [
  {
    key: 'south',
    label: 'Southern Europe',
    children: [
      { key: 'es', label: 'Spain', value: 31_200 },
      { key: 'pt', label: 'Portugal', value: 8_900 },
      { key: 'it', label: 'Italy', value: 14_600 },
    ],
  },
  {
    key: 'west',
    label: 'Western Europe',
    children: [
      { key: 'fr', label: 'France', value: 22_400 },
      { key: 'de', label: 'Germany', value: 26_100 },
      { key: 'nl', label: 'Netherlands', value: 7_300 },
    ],
  },
  {
    key: 'north',
    label: 'Nordics',
    children: [
      { key: 'se', label: 'Sweden', value: 6_200 },
      { key: 'dk', label: 'Denmark', value: 4_700 },
    ],
  },
]

const YEAR_DAYS = 364
const WEEKEND_DIP = 0.55

/** Orders per day over the last year, with a deterministic wave so screenshots stay the same. */
export const DAILY_ORDERS: readonly ActivityDay[] = Array.from({ length: YEAR_DAYS + 1 }, (_, index) => {
  const daysAgo = YEAR_DAYS - index
  const weekday = index % 7
  const season = 60 + Math.round(40 * Math.sin(index / 29)) + (index > 320 ? 60 : 0)
  const count = Math.max(0, Math.round(season * (weekday >= 5 ? WEEKEND_DIP : 1)) - ((index * 7) % 23))
  return { date: dayFromToday(-daysAgo), count }
})

export const YEAR_START = dayFromToday(-YEAR_DAYS)
export const YEAR_END = dayFromToday(0)

const MISSED_DAYS: ReadonlySet<number> = new Set([3, 9, 10])

/** December so far: was the daily sales target of €3,500 met? */
export const DAILY_TARGET: readonly TrackerItem[] = Array.from({ length: 15 }, (_, index) => {
  const day = index + 1
  const missed = MISSED_DAYS.has(day)
  return {
    key: `dec-${day}`,
    label: `Dec ${day}`,
    status: missed ? 'Missed' : 'Met',
    tone: missed ? 'error' : 'success',
    detail: missed ? 'Below €3,500' : 'Above €3,500',
  }
})

export interface SaleRow {
  readonly id: string
  readonly rep: string
  readonly region: string
  readonly product: string
  readonly month: string
  readonly amount: number
}

const REPS = ['Elena Rossi', 'Marcus Webb', 'Priya Nair', 'Tom Lindqvist'] as const
const SALE_REGIONS = ['Spain', 'France', 'Germany', 'Nordics'] as const
const PRODUCTS = ['Pro plan', 'Team plan', 'Onboarding'] as const
const MONTHS = ['Oct', 'Nov', 'Dec'] as const

/** One row per closed deal in Q4: the pivot table crosses them. */
export const SALES: readonly SaleRow[] = REPS.flatMap((rep, r) =>
  SALE_REGIONS.flatMap((region, g) =>
    MONTHS.map((month, m) => ({
      id: `${r}-${g}-${m}`,
      rep,
      region,
      month,
      product: PRODUCTS[(r + g + m) % PRODUCTS.length] ?? 'Pro plan',
      amount: 1_800 + ((r * 7 + g * 13 + m * 5) % 11) * 650,
    })),
  ),
)
