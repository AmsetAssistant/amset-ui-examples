import { Card, CandlestickChart, ScatterChart, Stack, Text, type ScatterPointPress } from '@amset-ui/react'
import { useState, type ReactNode } from 'react'

import { CAMPAIGNS, CPC_WEEKS } from '../../data/analytics'
import { euros, eurosExact } from '../../data/today'

const CHART_HEIGHT = 260
const NUMBER = new Intl.NumberFormat('en-US')

function count(value: number): string {
  return NUMBER.format(value)
}

function describe(point: ScatterPointPress | null): string {
  if (!point) return 'Pick a campaign to compare its cost per order.'
  const perOrder = point.y > 0 ? eurosExact(point.x / point.y) : 'n/a'
  return `${point.label ?? point.seriesLabel} (${point.seriesLabel}): ${euros(point.x)} for ${point.y} orders, ${perOrder} per order.`
}

/** What each campaign cost and the orders it brought back; pressing a bubble explains it. */
export function CampaignScatter(): ReactNode {
  const [point, setPoint] = useState<ScatterPointPress | null>(null)
  return (
    <Card title="Campaigns: spend against orders" subtitle="Bubble size is reach">
      <Stack gap="sm">
        <ScatterChart
          label="Campaign spend against orders in Q4"
          series={CAMPAIGNS}
          xLabel="Spend"
          yLabel="Orders"
          sizeLabel="People reached"
          formatX={euros}
          formatY={count}
          formatSize={count}
          height={CHART_HEIGHT}
          onPointPress={setPoint}
          toggleSeries
        />
        <Text ink="secondary" size="sm" aria-live="polite">{describe(point)}</Text>
      </Stack>
    </Card>
  )
}

/** The price of a click, week by week: Black Friday shows as the tall candle. */
export function CostPerClick(): ReactNode {
  return (
    <Card title="Cost per click on search ads" subtitle="Weekly open, high, low and close">
      <CandlestickChart label="Search ads cost per click by week" data={CPC_WEEKS} format={eurosExact} height={CHART_HEIGHT} />
    </Card>
  )
}
