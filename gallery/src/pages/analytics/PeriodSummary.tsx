import { AnimatedNumber, AnimatedNumberGroup, Card, Grid, SegmentedGroup, Stack, Stat } from '@amset-ui/react'
import { useState, type ReactNode } from 'react'

import { PERIOD_TOTALS, PERIODS, type PeriodKey } from '../../data/analytics'

const WHOLE_EUROS: Intl.NumberFormatOptions = { style: 'currency', currency: 'EUR', maximumFractionDigits: 0 }
const EXACT_EUROS: Intl.NumberFormatOptions = { style: 'currency', currency: 'EUR' }
const PLAIN: Intl.NumberFormatOptions = { maximumFractionDigits: 0 }
const PERCENT: Intl.NumberFormatOptions = { style: 'percent', minimumFractionDigits: 1 }
/** All four figures travel together and land at the same time. */
const GROUP_DURATION_MS = 900

function isPeriod(key: string): key is PeriodKey {
  return PERIODS.some((period) => period.key === key)
}

/** The headline numbers for the period picked: changing it moves the four figures at once. */
export function PeriodSummary(): ReactNode {
  const [period, setPeriod] = useState<PeriodKey>('month')
  const totals = PERIOD_TOTALS[period]
  return (
    <Card title="Store performance">
      <Stack gap="md">
        <SegmentedGroup label="Period" options={PERIODS} value={period} onChange={(key) => isPeriod(key) && setPeriod(key)} />
        <AnimatedNumberGroup duration={GROUP_DURATION_MS}>
          <Grid fixed columns={{ base: 1, sm: 2, xl: 4 }} gap="md">
            <Stat label="Revenue" value={<AnimatedNumber value={totals.revenue} format={WHOLE_EUROS} />} />
            <Stat label="Orders" value={<AnimatedNumber value={totals.orders} format={PLAIN} />} />
            <Stat label="Average order" value={<AnimatedNumber value={totals.averageOrder} format={EXACT_EUROS} />} />
            <Stat label="Conversion rate" value={<AnimatedNumber value={totals.conversion} format={PERCENT} />} />
          </Grid>
        </AnimatedNumberGroup>
      </Stack>
    </Card>
  )
}
