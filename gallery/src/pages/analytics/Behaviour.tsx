import { ActivityMap, Card, Grid, HeatmapChart, Stack, Text, type HeatmapCell } from '@amset-ui/react'
import { useState, type ReactNode } from 'react'

import { DAILY_ORDERS, DAYS_OF_WEEK, HOURS, ORDERS_BY_HOUR, YEAR_END, YEAR_START } from '../../data/analytics'
import { CampaignScatter } from './Spend'

function describeCell(cell: HeatmapCell | null): string {
  if (!cell) return 'Pick a cell to see the orders of that slot.'
  return `${cell.row} at ${cell.column}: ${cell.value ?? 0} orders over the last four weeks. A good slot for the next email send.`
}

function OrdersHeatmap(): ReactNode {
  const [cell, setCell] = useState<HeatmapCell | null>(null)
  return (
    <Card title="Orders by day and hour" subtitle="Last four weeks">
      <Stack gap="sm">
        <HeatmapChart label="Orders by weekday and time of day" rows={DAYS_OF_WEEK} columns={HOURS} values={ORDERS_BY_HOUR} rowName="Day" onCellPress={setCell} />
        <Text ink="secondary" size="sm" aria-live="polite">{describeCell(cell)}</Text>
      </Stack>
    </Card>
  )
}

/** When people buy (day by day over the year, and by hour of the week) and which campaigns brought them. */
export function Behaviour(): ReactNode {
  return (
    <Stack gap="lg">
      <Card title="Orders every day" subtitle="The last twelve months">
        <ActivityMap label="Orders per day in the last year" days={DAILY_ORDERS} from={YEAR_START} to={YEAR_END} unit="orders" />
      </Card>
      <Grid fixed columns={{ base: 1, xl: 2 }} gap="lg">
        <OrdersHeatmap />
        <CampaignScatter />
      </Grid>
    </Stack>
  )
}
