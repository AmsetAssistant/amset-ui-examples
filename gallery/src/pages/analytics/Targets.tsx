import { Card, Gauge, Grid, GridItem, RadialBarChart, RingProgress, Stack, Text, Tracker } from '@amset-ui/react'
import type { ReactNode } from 'react'

import { BUDGET, BUDGET_TOTAL, DAILY_TARGET, PERIOD_TOTALS, QUARTER_TARGET, TEAM_GOALS } from '../../data/analytics'
import { euros } from '../../data/today'

/** Budget pace: by Dec 15 we expected to have spent about 83% of the quarter. */
const BUDGET_PACE = 25_000
const FULL_GOAL = 100

function percent(value: number): string {
  return `${value}%`
}

/** How far each target is: the quarter, the ad budget, each team and every day of December. */
export function Targets(): ReactNode {
  const spent = BUDGET.reduce((total, section) => total + section.value, 0)
  const revenue = PERIOD_TOTALS.quarter.revenue
  return (
    <Grid fixed columns={{ base: 1, xl: 3 }} gap="lg">
      <Card title="Quarter revenue target">
        <Stack gap="md">
          <Gauge
            label="Q4 revenue against target"
            value={revenue}
            max={QUARTER_TARGET}
            shape="arc"
            size="lg"
            thresholds={[{ from: 0, tone: 'error' }, { from: 60, tone: 'warning' }, { from: 85, tone: 'success' }]}
            hint={`${euros(revenue)} of ${euros(QUARTER_TARGET)}`}
          />
          <Text ink="secondary" size="sm">16 days left to close {euros(QUARTER_TARGET - revenue)}.</Text>
        </Stack>
      </Card>
      <Card title="Ad budget spent">
        <RingProgress
          label="Q4 marketing budget"
          sections={BUDGET}
          max={BUDGET_TOTAL}
          target={BUDGET_PACE}
          format={euros}
          center={<Text weight="bold">{euros(spent)}</Text>}
          legend
        />
      </Card>
      <Card title="Team goals" subtitle="Percent of the Q4 quota closed">
        <RadialBarChart label="Q4 quota closed by team" items={TEAM_GOALS} max={FULL_GOAL} format={percent} />
      </Card>
      <GridItem span={{ base: 1, xl: 3 }}>
        <Card title="Daily sales target in December">
          <Tracker label="Days the €3,500 daily target was met" data={DAILY_TARGET} startLabel="Dec 1" endLabel="Today" />
        </Card>
      </GridItem>
    </Grid>
  )
}
