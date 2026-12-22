import { type ReactNode } from 'react'
import { Card, Flex, Progress, Statistic, Table, Typography, type TableProps } from 'antd'

import { TEXT, formatAmount, type Order } from '../../apps/shared/orders.js'
import { type Dashboard as DashboardData, type Figure, type StatusShare } from '../shared/data.js'
import { ADMIN_TEXT, shareText, trendText } from '../shared/text.js'
import { PageTitle } from './PageTitle.js'
import { RevenueChart } from './RevenueChart.js'
import { StatusTag } from './StatusTag.js'

interface Props {
  readonly dashboard: DashboardData
}

interface SectionProps {
  readonly title: string
  readonly children: ReactNode
}

type Columns = NonNullable<TableProps<Order>['columns']>

/** The title of a card is a second level heading that keeps the size the card gives to its title. */
const SECTION_TITLE = { margin: 0, fontSize: 'inherit' }

const LATEST_COLUMNS: Columns = [
  { key: 'customer', dataIndex: 'customer', title: TEXT.customer, rowScope: 'row' },
  { key: 'amount', dataIndex: 'amount', title: TEXT.amount, align: 'right', render: (_, order) => formatAmount(order.amount) },
  { key: 'date', dataIndex: 'date', title: TEXT.date },
  { key: 'status', dataIndex: 'status', title: TEXT.status, render: (_, order) => <StatusTag status={order.status} /> },
]

function FigureCard({ figure }: { readonly figure: Figure }): ReactNode {
  return (
    <Card>
      <Statistic title={figure.label} value={figure.value} />
      <Typography.Text type={figure.change < 0 ? 'danger' : 'success'}>{trendText(figure.change)}</Typography.Text>
    </Card>
  )
}

function Section({ title, children }: SectionProps): ReactNode {
  return (
    <Card title={<Typography.Title level={2} style={SECTION_TITLE}>{title}</Typography.Title>}>
      <div className="admin-section">{children}</div>
    </Card>
  )
}

function StatusBar({ share }: { readonly share: StatusShare }): ReactNode {
  const labelId = `status-${share.status}`
  return (
    <div>
      <Flex justify="space-between">
        <Typography.Text id={labelId}>{share.label}</Typography.Text>
        <Typography.Text type="secondary">{shareText(share.count, share.percent)}</Typography.Text>
      </Flex>
      <Progress percent={share.percent} showInfo={false} aria-labelledby={labelId} />
    </div>
  )
}

export function Dashboard({ dashboard }: Props): ReactNode {
  return (
    <div className="admin-page">
      <PageTitle title={ADMIN_TEXT.dashboard} />
      <div className="admin-figures">
        {dashboard.figures.map((figure) => <FigureCard key={figure.key} figure={figure} />)}
      </div>
      <div className="admin-columns">
        <Section title={ADMIN_TEXT.revenueByMonth}>
          <RevenueChart />
        </Section>
        <Section title={ADMIN_TEXT.ordersByStatus}>
          {dashboard.statuses.map((share) => <StatusBar key={share.status} share={share} />)}
        </Section>
      </div>
      <Section title={ADMIN_TEXT.latestOrders}>
        <Table<Order> rowKey="id" size="small" columns={LATEST_COLUMNS} dataSource={[...dashboard.latest]}
          pagination={false} aria-label={ADMIN_TEXT.latestOrders} />
      </Section>
    </div>
  )
}
