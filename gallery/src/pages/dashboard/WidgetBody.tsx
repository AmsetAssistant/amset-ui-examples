import { ActivityLog, AreaChart, BarChart, ComboChart, DonutChart, Stack, type DashboardWidget } from '@amset-ui/react'
import type { CSSProperties, ReactNode } from 'react'

import { ACTIVITY, CHANNELS, MARGIN, MONTHS, REVENUE, SIGNUPS, TOP_PRODUCTS } from '../../data/dashboard'
import { euros } from '../../data/today'

/** A chart shorter than its widget sits in the middle, with the space shared above and below. */
const FILL_WIDGET: CSSProperties = { blockSize: '100%' }
const CHART_HEIGHT = 220
/** Rows of products need more room than the time charts to fill the same widget. */
const PRODUCTS_HEIGHT = 260
const DONUT_DIAMETER = 200

function percent(value: number): string {
  return `${value}%`
}

function RevenueChart(): ReactNode {
  return (
    // Bars on the left axis, the margin line on the right one.
    <ComboChart
      label="Revenue and gross margin in 2026"
      categories={MONTHS}
      categoryName="Month"
      height={CHART_HEIGHT}
      format={euros}
      formatEnd={percent}
      series={[
        { key: 'revenue', label: 'Revenue', values: REVENUE, type: 'bar' },
        { key: 'margin', label: 'Gross margin', values: MARGIN, type: 'line', axis: 'end', tone: 'success' },
      ]}
      toggleSeries
    />
  )
}

function SignupsChart(): ReactNode {
  return (
    <AreaChart
      label="New sign-ups by plan in 2026"
      categories={MONTHS}
      categoryName="Month"
      height={CHART_HEIGHT}
      series={[
        { key: 'starter', label: 'Starter', values: SIGNUPS.starter },
        { key: 'team', label: 'Team', values: SIGNUPS.team },
        { key: 'enterprise', label: 'Enterprise', values: SIGNUPS.enterprise },
      ]}
      stacked
    />
  )
}

/** What each widget of the dashboard paints, by its type. */
export function WidgetBody({ widget }: { readonly widget: DashboardWidget }): ReactNode {
  switch (widget.type) {
    case 'revenue':
      return <RevenueChart />
    case 'channels':
      return (
        <Stack justify="center" style={FILL_WIDGET}>
          <DonutChart label="Sales by channel this month" slices={CHANNELS} format={euros} footerCenter="this month" diameter={DONUT_DIAMETER} legend />
        </Stack>
      )
    case 'products':
      return (
        <Stack justify="center" style={FILL_WIDGET}>
          <BarChart label="Top products this month" data={TOP_PRODUCTS} valueName="Revenue" orientation="rows" height={PRODUCTS_HEIGHT} format={euros} values />
        </Stack>
      )
    case 'signups':
      return <SignupsChart />
    case 'activity':
      return <ActivityLog label="Recent activity" events={ACTIVITY} />
    default:
      return null
  }
}
