import { type ReactNode } from 'react'
import { Bar, BarChart, CartesianGrid, XAxis, YAxis } from 'recharts'

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { ChartContainer, ChartTooltip, ChartTooltipContent, type ChartConfig } from '@/components/ui/chart'
import { Progress, ProgressLabel, ProgressValue } from '@/components/ui/progress'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'

import { TEXT, formatAmount } from '../../apps/shared/orders.js'
import { MONTHLY_REVENUE, type Dashboard as DashboardData, type Figure, type StatusShare } from '../shared/data.js'
import { ADMIN_TEXT, shareText, trendText } from '../shared/text.js'
import { StatusBadge } from './StatusBadge.js'

interface Props {
  readonly dashboard: DashboardData
}

interface SectionProps {
  readonly title: string
  readonly children: ReactNode
}

const REVENUE = MONTHLY_REVENUE.map((month) => ({ label: month.label, value: month.value }))
const CHART_CONFIG = { value: { label: ADMIN_TEXT.revenueSeries, color: 'var(--chart-1)' } } satisfies ChartConfig

function FigureCard({ figure }: { readonly figure: Figure }): ReactNode {
  return (
    <Card>
      <CardHeader>
        <CardDescription>{figure.label}</CardDescription>
        <CardTitle className="text-2xl tabular-nums">{figure.value}</CardTitle>
      </CardHeader>
      <CardContent>{trendText(figure.change)}</CardContent>
    </Card>
  )
}

/** The bar chart of the documentation of shadcn: its `ChartContainer` around the `BarChart` of Recharts. */
function RevenueChart(): ReactNode {
  return (
    <ChartContainer config={CHART_CONFIG} className="aspect-auto h-70 w-full">
      <BarChart accessibilityLayer data={REVENUE}>
        <CartesianGrid vertical={false} />
        <XAxis dataKey="label" tickLine={false} tickMargin={10} axisLine={false} />
        <YAxis width="auto" tickLine={false} axisLine={false} tickFormatter={formatAmount} />
        <ChartTooltip cursor={false} content={<ChartTooltipContent />} />
        <Bar dataKey="value" fill="var(--color-value)" radius={4} />
      </BarChart>
    </ChartContainer>
  )
}

function StatusBar({ share }: { readonly share: StatusShare }): ReactNode {
  return (
    <Progress value={share.percent}>
      <ProgressLabel>{share.label}</ProgressLabel>
      <ProgressValue>{() => shareText(share.count, share.percent)}</ProgressValue>
    </Progress>
  )
}

function LatestOrders({ dashboard }: Props): ReactNode {
  return (
    <Table aria-label={ADMIN_TEXT.latestOrders}>
      <TableHeader>
        <TableRow>
          <TableHead>{TEXT.customer}</TableHead>
          <TableHead className="text-right">{TEXT.amount}</TableHead>
          <TableHead>{TEXT.date}</TableHead>
          <TableHead>{TEXT.status}</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {dashboard.latest.map((order) => (
          <TableRow key={order.id}>
            <TableCell className="font-medium">{order.customer}</TableCell>
            <TableCell className="text-right">{formatAmount(order.amount)}</TableCell>
            <TableCell>{order.date}</TableCell>
            <TableCell><StatusBadge status={order.status} /></TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  )
}

/** `CardTitle` is a `div`: the heading goes inside it, and takes its size and weight from it. */
function Section({ title, children }: SectionProps): ReactNode {
  return (
    <Card>
      <CardHeader>
        <CardTitle><h2>{title}</h2></CardTitle>
      </CardHeader>
      <CardContent className="grid gap-4">{children}</CardContent>
    </Card>
  )
}

export function Dashboard({ dashboard }: Props): ReactNode {
  return (
    <div className="admin-page">
      <h1 className="text-2xl font-semibold">{ADMIN_TEXT.dashboard}</h1>
      <div className="admin-figures">
        {dashboard.figures.map((figure) => <FigureCard key={figure.key} figure={figure} />)}
      </div>
      <div className="admin-columns">
        <Section title={ADMIN_TEXT.revenueByMonth}><RevenueChart /></Section>
        <Section title={ADMIN_TEXT.ordersByStatus}>
          {dashboard.statuses.map((share) => <StatusBar key={share.status} share={share} />)}
        </Section>
      </div>
      <Section title={ADMIN_TEXT.latestOrders}><LatestOrders dashboard={dashboard} /></Section>
    </div>
  )
}
