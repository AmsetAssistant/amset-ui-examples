import { Card, ChartLegend, Grid, LineChart, StackedBarChart, Stack } from '@amset-ui/react'
import { useState, type ReactNode } from 'react'

import { CHANNEL_ORDERS, CHANNEL_SESSIONS, WEEKS } from '../../data/analytics'

const CHART_HEIGHT = 240

function thousands(value: number): string {
  return value >= 1_000 ? `${(value / 1_000).toFixed(1)}k` : String(value)
}

/** One legend for two charts: hovering a channel highlights it in both. */
export function ChannelTrends(): ReactNode {
  const [highlighted, setHighlighted] = useState<string | null>(null)
  return (
    <Card title="Traffic and orders by channel" subtitle="Weekly, since October. Black Friday week stands out in every channel.">
      <Stack gap="md">
        <ChartLegend label="Acquisition channels" series={CHANNEL_SESSIONS} highlighted={highlighted} onHighlight={setHighlighted} />
        <Grid fixed columns={{ base: 1, lg: 2 }} gap="lg">
          <LineChart
            label="Sessions per week"
            categories={WEEKS}
            categoryName="Week"
            series={CHANNEL_SESSIONS}
            legend={false}
            highlightedSeries={highlighted}
            height={CHART_HEIGHT}
            format={thousands}
            curve="monotone"
            axes
          />
          <StackedBarChart
            label="Orders per week"
            categories={WEEKS}
            categoryName="Week"
            series={CHANNEL_ORDERS}
            legend={false}
            highlightedSeries={highlighted}
            height={CHART_HEIGHT}
            axes
          />
        </Grid>
      </Stack>
    </Card>
  )
}
