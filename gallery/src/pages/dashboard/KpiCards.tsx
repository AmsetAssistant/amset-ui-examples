import { AnimatedNumber, Card, Grid, Stack, Stat, Trend } from '@amset-ui/react'
import type { ReactNode } from 'react'

import { KPIS, type Kpi } from '../../data/dashboard'
import { euros } from '../../data/today'

const CURRENCY_FORMAT: Intl.NumberFormatOptions = { style: 'currency', currency: 'EUR', maximumFractionDigits: 0 }
const PLAIN_FORMAT: Intl.NumberFormatOptions = { maximumFractionDigits: 0 }
const SPARKLINE_HEIGHT = 36
const DAYS = ['Wed', 'Thu', 'Fri', 'Sat', 'Sun', 'Mon', 'Tue'] as const

function KpiCard({ kpi }: { readonly kpi: Kpi }): ReactNode {
  return (
    <Card>
      <Stack gap="sm">
        {/* Stat takes any node as value: AnimatedNumber counts up to it. */}
        <Stat
          label={kpi.label}
          value={<AnimatedNumber value={kpi.value} format={kpi.currency ? CURRENCY_FORMAT : PLAIN_FORMAT} />}
          trend={{ value: kpi.change, period: 'vs. last month', goodDirection: kpi.goodDirection }}
        />
        <Trend
          label={`${kpi.label}, last 7 days`}
          values={kpi.last7Days}
          points={DAYS}
          height={SPARKLINE_HEIGHT}
          tone={kpi.goodDirection === 'bottom' ? 'neutral' : 'accent'}
          format={kpi.currency ? euros : undefined}
          markLast
        />
      </Stack>
    </Card>
  )
}

/** The four numbers people look at first, each with a 7-day sparkline. */
export function KpiCards(): ReactNode {
  return (
    <Grid fixed columns={{ base: 1, md: 2, xl: 4 }} gap="md">
      {KPIS.map((kpi) => (
        <KpiCard key={kpi.key} kpi={kpi} />
      ))}
    </Grid>
  )
}
