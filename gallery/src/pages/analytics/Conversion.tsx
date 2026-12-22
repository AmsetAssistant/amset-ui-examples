import { Card, FunnelChart, Grid, SankeyChart } from '@amset-ui/react'
import type { ReactNode } from 'react'

import { FUNNEL, SANKEY_LINKS, SANKEY_NODES } from '../../data/analytics'

const SANKEY_HEIGHT = 300
const NUMBER = new Intl.NumberFormat('en-US')

function count(value: number): string {
  return NUMBER.format(value)
}

/** Where visitors drop off, and which channel and page they came through. */
export function Conversion(): ReactNode {
  return (
    <Grid fixed columns={{ base: 1, lg: 2 }} gap="lg">
      <Card title="Checkout funnel" subtitle="December so far">
        <FunnelChart label="From visit to payment in December" stages={FUNNEL} format={count} shape="funnel" />
      </Card>
      <Card title="Visitor flow" subtitle="Channel, then landing page, then outcome">
        <SankeyChart label="Visitors from channel to outcome in December" nodes={SANKEY_NODES} links={SANKEY_LINKS} format={count} height={SANKEY_HEIGHT} />
      </Card>
    </Grid>
  )
}
