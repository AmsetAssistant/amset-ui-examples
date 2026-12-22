import type { ActivityEvent, DashboardWidget, DonutSlice, DataBar, WidgetKind } from '@amset-ui/react'

export const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'] as const

/** Monthly revenue and gross margin (%) for 2026. December is month to date. */
export const REVENUE = [84_200, 79_800, 91_500, 96_300, 102_900, 99_400, 88_700, 81_200, 107_600, 114_300, 121_800, 63_400] as const
export const MARGIN = [38, 36, 39, 41, 42, 40, 37, 35, 43, 44, 46, 45] as const

/** New sign-ups per month, split by plan. */
export const SIGNUPS = {
  starter: [140, 152, 171, 168, 190, 204, 182, 175, 226, 241, 259, 131],
  team: [48, 51, 60, 63, 70, 74, 69, 66, 88, 95, 102, 54],
  enterprise: [4, 3, 6, 5, 7, 8, 6, 5, 9, 11, 12, 6],
} as const

export interface Kpi {
  readonly key: string
  readonly label: string
  readonly value: number
  readonly change: number
  readonly goodDirection: 'top' | 'bottom'
  readonly last7Days: readonly number[]
  readonly currency: boolean
}

export const KPIS: readonly Kpi[] = [
  { key: 'revenue', label: 'Revenue this month', value: 63_400, change: 0.082, goodDirection: 'top', last7Days: [7_900, 8_400, 8_100, 9_300, 9_900, 9_600, 10_200], currency: true },
  { key: 'customers', label: 'Active customers', value: 1_284, change: 0.041, goodDirection: 'top', last7Days: [1_251, 1_258, 1_262, 1_266, 1_271, 1_279, 1_284], currency: false },
  { key: 'orders', label: 'Orders today', value: 212, change: -0.036, goodDirection: 'top', last7Days: [198, 231, 219, 244, 205, 220, 212], currency: false },
  { key: 'churn', label: 'Cancellations this month', value: 17, change: -0.19, goodDirection: 'bottom', last7Days: [4, 3, 3, 2, 2, 2, 1], currency: false },
]

export const CHANNELS: readonly DonutSlice[] = [
  { key: 'web', label: 'Online store', value: 31_800 },
  { key: 'sales', label: 'Sales team', value: 18_200 },
  { key: 'partners', label: 'Partners', value: 9_700 },
  { key: 'marketplace', label: 'Marketplace', value: 3_700 },
]

export const TOP_PRODUCTS: readonly DataBar[] = [
  { key: 'pro', label: 'Pro plan (yearly)', value: 21_400, note: '+18% on November' },
  { key: 'team', label: 'Team plan (monthly)', value: 15_900 },
  { key: 'onboarding', label: 'Onboarding package', value: 9_800 },
  { key: 'api', label: 'Extra API calls', value: 6_300 },
  { key: 'support', label: 'Priority support', value: 4_100 },
]

export const ACTIVITY: readonly ActivityEvent[] = [
  { key: 'a1', kind: 'text', text: 'Northwind Traders upgraded to the Pro plan', time: '10:42', group: 'Today' },
  { key: 'a2', kind: 'text', text: 'Invoice INV-2026-0418 paid by Harbor & Pine (€4,250)', time: '10:15', group: 'Today' },
  { key: 'a3', kind: 'error', text: 'Card declined for Bluebird Bakery, retrying tomorrow', time: '09:58', group: 'Today' },
  { key: 'a4', kind: 'text', text: 'Elena Rossi closed the deal with Alpine Outfitters', time: '09:20', group: 'Today' },
  { key: 'a5', kind: 'system', text: 'Monthly report sent to 6 managers', time: '08:00', group: 'Today' },
  { key: 'a6', kind: 'text', text: 'Copperleaf Studio signed up for a trial', time: '18:34', group: 'Yesterday' },
  { key: 'a7', kind: 'text', text: 'Invoice INV-2026-0411 paid by Fjord Logistics (€12,900)', time: '16:02', group: 'Yesterday' },
]

/** The widgets a person can add, with their starting size in grid cells. */
export const WIDGET_KINDS: readonly WidgetKind[] = [
  { type: 'revenue', label: 'Revenue and margin', w: 7, h: 4, minW: 4, minH: 4 },
  { type: 'channels', label: 'Sales by channel', w: 5, h: 4, minW: 3, minH: 4 },
  { type: 'products', label: 'Top products', w: 6, h: 4, minW: 4, minH: 4 },
  { type: 'signups', label: 'Sign-ups by plan', w: 6, h: 4, minW: 4, minH: 4 },
  { type: 'activity', label: 'Recent activity', w: 12, h: 4, minW: 4, minH: 3 },
]

/** The starting layout: x, y, w and h are cells of a 12-column grid. */
export const INITIAL_WIDGETS: readonly DashboardWidget[] = [
  { id: 'revenue', type: 'revenue', title: 'Revenue and margin', x: 0, y: 0, w: 7, h: 4 },
  { id: 'channels', type: 'channels', title: 'Sales by channel', x: 7, y: 0, w: 5, h: 4 },
  { id: 'products', type: 'products', title: 'Top products', x: 0, y: 4, w: 6, h: 4 },
  { id: 'signups', type: 'signups', title: 'Sign-ups by plan', x: 6, y: 4, w: 6, h: 4 },
  { id: 'activity', type: 'activity', title: 'Recent activity', x: 0, y: 8, w: 12, h: 4 },
]
