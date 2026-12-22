import { type ReactNode } from 'react'
import { BarChart } from '@mui/x-charts/BarChart'

import { formatAmount } from '../../apps/shared/orders.js'
import { MONTHLY_REVENUE } from '../shared/data.js'
import { ADMIN_TEXT } from '../shared/text.js'

const CHART_HEIGHT = 280
const AXIS_WIDTH = 56
const AXIS_FORMAT = new Intl.NumberFormat('es-ES')
const MONTHS = MONTHLY_REVENUE.map((month) => month.label)
const VALUES = MONTHLY_REVENUE.map((month) => month.value)

function formatTick(value: number): string {
  return AXIS_FORMAT.format(value)
}

function formatValue(value: number | null): string {
  return value === null ? '' : formatAmount(value)
}

/**
 * Only the height is given, as in the documentation: the chart takes the width of its card once it is in the browser.
 * The axis is given room and the Spanish number format: by default "10,000" is cut to "10,...".
 */
export function RevenueChart(): ReactNode {
  return (
    <BarChart
      height={CHART_HEIGHT}
      xAxis={[{ data: MONTHS, scaleType: 'band' }]}
      yAxis={[{ width: AXIS_WIDTH, valueFormatter: formatTick }]}
      series={[{ data: VALUES, label: ADMIN_TEXT.revenueSeries, valueFormatter: formatValue }]}
    />
  )
}
