import { PageHeader, Stack } from '@amset-ui/react'
import type { ReactNode } from 'react'

import { Behaviour } from './analytics/Behaviour'
import { ChannelTrends } from './analytics/ChannelTrends'
import { Conversion } from './analytics/Conversion'
import { Mix } from './analytics/Mix'
import { PeriodSummary } from './analytics/PeriodSummary'
import { SalesPivot } from './analytics/SalesPivot'
import { Targets } from './analytics/Targets'

/** Northwind's sales and marketing numbers, from the headline figures down to every closed deal. */
export default function AnalyticsPage(): ReactNode {
  return (
    <Stack gap="lg">
      <PageHeader
        title="Analytics"
        description="How Northwind's store and campaigns are doing this quarter: traffic, conversion, targets, spend and every closed deal."
      />
      <PeriodSummary />
      <ChannelTrends />
      <Conversion />
      <Targets />
      <Behaviour />
      <Mix />
      <SalesPivot />
    </Stack>
  )
}
