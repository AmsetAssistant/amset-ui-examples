import { type ReactNode } from 'react'
import { BarChart, Card, PageHeader, Progress, Stat, Table } from '@amset-ui/react'

import { formatAmount } from '../../apps/shared/orders.js'
import { MONTHLY_REVENUE, type Dashboard as DashboardData } from '../shared/data.js'
import { ADMIN_TEXT, shareText } from '../shared/text.js'
import { orderColumns } from './columns.js'

interface Props {
  readonly dashboard: DashboardData
}

const SECTION_LEVEL = 2
const LATEST_COLUMNS = orderColumns(false)

export function Dashboard({ dashboard }: Props): ReactNode {
  return (
    <div className="admin-page">
      <PageHeader title={ADMIN_TEXT.dashboard} />
      <div className="admin-figures">
        {dashboard.figures.map((figure) => (
          <Stat
            key={figure.key}
            label={figure.label}
            value={figure.value}
            trend={{ value: figure.change, period: ADMIN_TEXT.againstLastMonth }}
          />
        ))}
      </div>
      <div className="admin-columns">
        <Card title={ADMIN_TEXT.revenueByMonth} headingLevel={SECTION_LEVEL}>
          <BarChart
            label={ADMIN_TEXT.revenueByMonth}
            valueName={ADMIN_TEXT.revenueSeries}
            data={MONTHLY_REVENUE}
            format={formatAmount}
            values={false}
          />
        </Card>
        <Card title={ADMIN_TEXT.ordersByStatus} headingLevel={SECTION_LEVEL}>
          <div className="admin-section">
            {dashboard.statuses.map((share) => (
              <Progress
                key={share.status}
                label={share.label}
                value={share.percent}
                withPercent
                valueLabel={shareText(share.count, share.percent)}
              />
            ))}
          </div>
        </Card>
      </div>
      <Card title={ADMIN_TEXT.latestOrders} headingLevel={SECTION_LEVEL}>
        <Table
          label={ADMIN_TEXT.latestOrders}
          rows={dashboard.latest}
          rowKey={(order) => order.id}
          columns={LATEST_COLUMNS}
          pagination={false}
        />
      </Card>
    </div>
  )
}
