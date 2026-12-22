import { type ReactNode } from 'react'
import { BarChart } from '@mantine/charts'
import { Group, Paper, Progress, Table, Text, Title } from '@mantine/core'

import { TEXT, formatAmount } from '../../apps/shared/orders.js'
import { MONTHLY_REVENUE, type Dashboard as DashboardData, type Figure, type StatusShare } from '../shared/data.js'
import { ADMIN_TEXT, shareText, trendText } from '../shared/text.js'
import { StatusBadge } from './StatusBadge.js'

interface Props {
  readonly dashboard: DashboardData
}

const CHART_HEIGHT = 280
/** Room for an amount such as «14.000,00 €»: with the default width of the axis its first digits are cut off. */
const AXIS_WIDTH = 84
const REVENUE_KEY = 'value'
const REVENUE = MONTHLY_REVENUE.map((month) => ({ label: month.label, [REVENUE_KEY]: month.value }))
const SERIES = [{ name: REVENUE_KEY, label: ADMIN_TEXT.revenueSeries, color: 'blue.8' }]

function FigureCard({ figure }: { readonly figure: Figure }): ReactNode {
  return (
    <Paper withBorder p="md" radius="md">
      <Text size="sm">{figure.label}</Text>
      <Text fw={700} fz="xl">{figure.value}</Text>
      <Text size="sm">{trendText(figure.change)}</Text>
    </Paper>
  )
}

function StatusBar({ share }: { readonly share: StatusShare }): ReactNode {
  return (
    <div>
      <Group justify="space-between" mb={4}>
        <Text size="sm">{share.label}</Text>
        <Text size="sm">{shareText(share.count, share.percent)}</Text>
      </Group>
      <Progress value={share.percent} aria-label={share.label} />
    </div>
  )
}

function LatestOrders({ dashboard }: Props): ReactNode {
  return (
    <Table.ScrollContainer minWidth={600}>
      <Table aria-label={ADMIN_TEXT.latestOrders}>
        <Table.Thead>
          <Table.Tr>
            <Table.Th>{TEXT.customer}</Table.Th>
            <Table.Th ta="right">{TEXT.amount}</Table.Th>
            <Table.Th>{TEXT.date}</Table.Th>
            <Table.Th>{TEXT.status}</Table.Th>
          </Table.Tr>
        </Table.Thead>
        <Table.Tbody>
          {dashboard.latest.map((order) => (
            <Table.Tr key={order.id}>
              <Table.Th scope="row" fw={400}>{order.customer}</Table.Th>
              <Table.Td ta="right">{formatAmount(order.amount)}</Table.Td>
              <Table.Td>{order.date}</Table.Td>
              <Table.Td><StatusBadge status={order.status} /></Table.Td>
            </Table.Tr>
          ))}
        </Table.Tbody>
      </Table>
    </Table.ScrollContainer>
  )
}

export function Dashboard({ dashboard }: Props): ReactNode {
  return (
    <div className="admin-page">
      <Title order={1}>{ADMIN_TEXT.dashboard}</Title>
      <div className="admin-figures">
        {dashboard.figures.map((figure) => <FigureCard key={figure.key} figure={figure} />)}
      </div>
      <div className="admin-columns">
        <Paper withBorder p="md" radius="md" className="admin-section">
          <Title order={2} size="h4">{ADMIN_TEXT.revenueByMonth}</Title>
          <BarChart
            h={CHART_HEIGHT}
            data={REVENUE}
            dataKey="label"
            series={SERIES}
            valueFormatter={formatAmount}
            yAxisProps={{ width: AXIS_WIDTH }}
          />
        </Paper>
        <Paper withBorder p="md" radius="md" className="admin-section">
          <Title order={2} size="h4">{ADMIN_TEXT.ordersByStatus}</Title>
          {dashboard.statuses.map((share) => <StatusBar key={share.status} share={share} />)}
        </Paper>
      </div>
      <Paper withBorder p="md" radius="md" className="admin-section">
        <Title order={2} size="h4">{ADMIN_TEXT.latestOrders}</Title>
        <LatestOrders dashboard={dashboard} />
      </Paper>
    </div>
  )
}
