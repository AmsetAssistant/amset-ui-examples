import { type ReactNode } from 'react'
import {
  Box,
  Card,
  CardContent,
  LinearProgress,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Typography,
} from '@mui/material'

import { TEXT, formatAmount, type Order } from '../../apps/shared/orders.js'
import { type Dashboard as DashboardData, type Figure, type StatusShare } from '../shared/data.js'
import { ADMIN_TEXT, shareText, trendText } from '../shared/text.js'
import { PageTitle } from './PageTitle.js'
import { RevenueChart } from './RevenueChart.js'
import { StatusChip } from './StatusChip.js'

interface Props {
  readonly dashboard: DashboardData
}

interface SectionProps {
  readonly title: string
  readonly children: ReactNode
}

function FigureCard({ figure }: { readonly figure: Figure }): ReactNode {
  return (
    <Card>
      <CardContent>
        <Typography variant="body2" color="text.secondary">{figure.label}</Typography>
        <Typography variant="h5" component="p">{figure.value}</Typography>
        <Typography variant="body2" color={figure.change < 0 ? 'error.main' : 'success.main'}>
          {trendText(figure.change)}
        </Typography>
      </CardContent>
    </Card>
  )
}

function Section({ title, children }: SectionProps): ReactNode {
  return (
    <Card>
      <CardContent className="admin-section">
        <Typography variant="h6" component="h2">{title}</Typography>
        {children}
      </CardContent>
    </Card>
  )
}

function StatusBar({ share }: { readonly share: StatusShare }): ReactNode {
  const labelId = `status-${share.status}`
  return (
    <div>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 0.5 }}>
        <Typography variant="body2" id={labelId}>{share.label}</Typography>
        <Typography variant="body2" color="text.secondary">{shareText(share.count, share.percent)}</Typography>
      </Box>
      <LinearProgress variant="determinate" value={share.percent} aria-labelledby={labelId} />
    </div>
  )
}

function LatestOrders({ orders }: { readonly orders: readonly Order[] }): ReactNode {
  return (
    <TableContainer>
      <Table size="small" aria-label={ADMIN_TEXT.latestOrders}>
        <TableHead>
          <TableRow>
            <TableCell>{TEXT.customer}</TableCell>
            <TableCell align="right">{TEXT.amount}</TableCell>
            <TableCell>{TEXT.date}</TableCell>
            <TableCell>{TEXT.status}</TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {orders.map((order) => (
            <TableRow key={order.id}>
              <TableCell component="th" scope="row">{order.customer}</TableCell>
              <TableCell align="right">{formatAmount(order.amount)}</TableCell>
              <TableCell>{order.date}</TableCell>
              <TableCell><StatusChip status={order.status} /></TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </TableContainer>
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
        <LatestOrders orders={dashboard.latest} />
      </Section>
    </div>
  )
}
