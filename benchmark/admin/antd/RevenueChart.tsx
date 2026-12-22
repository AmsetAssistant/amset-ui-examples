import { type ReactNode } from 'react'
import { Column } from '@ant-design/plots'

import { formatAmount } from '../../apps/shared/orders.js'
import { MONTHLY_REVENUE } from '../shared/data.js'
import { ADMIN_TEXT } from '../shared/text.js'

const CHART_HEIGHT = 280
const AXIS_FORMAT = new Intl.NumberFormat('es-ES')
const DATA = MONTHLY_REVENUE.map((month) => ({ month: month.label, revenue: month.value }))

function formatTick(value: number): string {
  return AXIS_FORMAT.format(value)
}

/**
 * The column chart of the charts package of the library. It draws on a canvas once mounted: the server only renders its
 * empty container, so the box reserves the height and nothing moves when the chart arrives.
 */
export function RevenueChart(): ReactNode {
  return (
    <div style={{ height: CHART_HEIGHT }}>
      <Column data={DATA} xField="month" yField="revenue" height={CHART_HEIGHT}
        axis={{ x: { title: false }, y: { title: false, labelFormatter: formatTick } }}
        tooltip={{ items: [{ channel: 'y', name: ADMIN_TEXT.revenueSeries, valueFormatter: formatAmount }] }} />
    </div>
  )
}
