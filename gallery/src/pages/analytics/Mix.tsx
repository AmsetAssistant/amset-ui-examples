import { Card, Grid, RadarChart, Stack, SunburstChart, TreemapChart, WaffleChart } from '@amset-ui/react'
import type { ReactNode } from 'react'

import { CATEGORIES, COMPETITORS, COMPETITORS_AXES, CUSTOMERS_BY_PLAN, REGIONS } from '../../data/analytics'
import { euros } from '../../data/today'
import { CostPerClick } from './Spend'

const SCORE_MAX = 10

/** What sells, where, to whom, what it costs and how we compare. */
export function Mix(): ReactNode {
  return (
    <Stack gap="lg">
      <Grid fixed columns={{ base: 1, xl: 2 }} gap="lg">
        <CostPerClick />
        <Card title="Northwind against Contoso" subtitle="Score out of 10 from 420 customer interviews">
          <RadarChart label="Customer scores: Northwind and Contoso Market" categories={COMPETITORS_AXES} series={COMPETITORS} max={SCORE_MAX} axes />
        </Card>
      </Grid>
      <Grid fixed columns={{ base: 1, xl: 2 }} gap="lg">
        <Card title="Revenue by region" subtitle="Region, then country">
          <SunburstChart label="Q4 revenue by region and country" nodes={REGIONS} format={euros} />
        </Card>
        <Stack gap="lg">
          <Card title="Revenue by category" subtitle="Q4 to date">
            <TreemapChart label="Q4 revenue by product category" items={CATEGORIES} format={euros} />
          </Card>
          <Card title="Customers by plan" subtitle="1,284 active customers, one square each 1%">
            <WaffleChart label="Active customers by plan" items={CUSTOMERS_BY_PLAN} />
          </Card>
        </Stack>
      </Grid>
    </Stack>
  )
}
