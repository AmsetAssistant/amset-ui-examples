import {
  Amount,
  Card,
  EMPTY_QUERY,
  filterByQuery,
  Grid,
  GridItem,
  QueryBuilder,
  QuickRange,
  RangeFilter,
  Stack,
  Text,
  type NumericRange,
  type QueryGroup,
  type QuickRangeProps,
} from '@amset-ui/react'
import { useState, type ReactNode } from 'react'

import { SEGMENT_CUSTOMERS, SEGMENT_FIELDS, SPEND_LAYOUT, SPEND_SUGGESTIONS, type SegmentCustomer } from '../../data/forms'

type DateRange = NonNullable<QuickRangeProps['value']>

const MAX_SPEND = 50000
const SPEND_STEP = 500

function isoOf(date: DateRange['start']): string {
  return `${date.year}-${String(date.month).padStart(2, '0')}-${String(date.day).padStart(2, '0')}`
}

function readField(customer: SegmentCustomer, field: string): string | number | boolean | Date | null {
  if (field === 'lastOrder') return new Date(`${customer.lastOrder}T00:00:00`)
  const value: unknown = Object.entries(customer).find(([key]) => key === field)?.[1]
  return typeof value === 'string' || typeof value === 'number' || typeof value === 'boolean' ? value : null
}

function inSegment(customers: readonly SegmentCustomer[], query: QueryGroup, spend: NumericRange, dates: DateRange | null): readonly SegmentCustomer[] {
  const byRules = filterByQuery(customers, query, SEGMENT_FIELDS, readField)
  return byRules.filter((customer) => customer.spent >= spend.from && customer.spent <= spend.to
    && (dates === null || (customer.lastOrder >= isoOf(dates.start) && customer.lastOrder <= isoOf(dates.end))))
}

/** Build a customer segment for a campaign and see who is in it as you go. */
export function SegmentBuilder(): ReactNode {
  const [query, setQuery] = useState<QueryGroup>(EMPTY_QUERY)
  const [spend, setSpend] = useState<NumericRange>({ from: 0, to: MAX_SPEND })
  const [dates, setDates] = useState<DateRange | null>(null)
  const matches = inSegment(SEGMENT_CUSTOMERS, query, spend, dates)
  return (
    <Grid fixed columns={12} gap="lg" align="start">
      <GridItem span={{ base: 12, xl: 8 }}>
        <Card title="Segment builder" subtitle="Who gets the January campaign">
          <Stack gap="lg">
            <QueryBuilder label="Rules" fields={SEGMENT_FIELDS} value={query} onChange={setQuery} summary />
            <RangeFilter label="Total spent" min={0} max={MAX_SPEND} step={SPEND_STEP} format="currency" currency="EUR" layout={SPEND_LAYOUT} suggestions={SPEND_SUGGESTIONS} value={spend} onChange={setSpend} />
            <QuickRange label="Last order between" value={dates} onChange={setDates} shortcuts={['seven', 'month']} />
          </Stack>
        </Card>
      </GridItem>
      <GridItem span={{ base: 12, xl: 4 }}>
        <SegmentMatches matches={matches} />
      </GridItem>
    </Grid>
  )
}

function SegmentMatches({ matches }: { readonly matches: readonly SegmentCustomer[] }): ReactNode {
  return (
    <Card title="In this segment" subtitle={`${matches.length} of ${SEGMENT_CUSTOMERS.length} customers`}>
      <Stack gap="md">
        {matches.length === 0 && <Text ink="secondary">Nobody matches these rules.</Text>}
        {matches.map((customer) => (
          <Stack key={customer.key} direction="row" justify="between" align="center" gap="sm">
            <Stack gap="none">
              <Text weight="medium">{customer.name}</Text>
              <Text textStyle="caption" ink="secondary">{`${customer.country} · ${customer.orders} orders${customer.newsletter ? '' : ' · no newsletter'}`}</Text>
            </Stack>
            <Text as="span" nowrap numeric><Amount quantity={customer.spent} currency="EUR" /></Text>
          </Stack>
        ))}
      </Stack>
    </Card>
  )
}
