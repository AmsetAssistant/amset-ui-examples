import { Avatar, Card, FormattedDate, Grid, GridItem, Rating, RatingSummary, Stack, Text, TextButton, Title } from '@amset-ui/react'
import { useState, type ReactNode } from 'react'

import { BREAKDOWN, REVIEWS, type Review } from '../../data/products'

const SHORT_DATE: Intl.DateTimeFormatOptions = { month: 'short', day: 'numeric', year: 'numeric' }

/** The breakdown filters the list: press a bar to see only those stars, press it again to see all. */
export function Reviews(): ReactNode {
  const [stars, setStars] = useState<number | null>(null)
  const shown = stars === null ? REVIEWS : REVIEWS.filter((review) => review.stars === stars)
  const filter = (value: number): void => setStars((old) => (old === value ? null : value))

  return (
    <Grid columns={{ base: 1, lg: 12 }} fixed equalHeight={false} gap="lg">
      <GridItem span={{ base: 1, lg: 4 }}>
        <Card title="Customer reviews">
          <RatingSummary label="Rating breakdown" breakdown={BREAKDOWN} onFilter={filter} filtered={stars} />
        </Card>
      </GridItem>
      <GridItem span={{ base: 1, lg: 8 }}>
        <Stack gap="md">
          <Stack direction="row" justify="between" align="center">
            <Title level={3}>{stars === null ? 'Most recent' : `${stars}-star reviews`}</Title>
            {stars !== null && <TextButton onPress={() => setStars(null)}>Show all</TextButton>}
          </Stack>
          {shown.map((review) => <ReviewCard key={review.key} review={review} />)}
        </Stack>
      </GridItem>
    </Grid>
  )
}

function ReviewCard({ review }: { readonly review: Review }): ReactNode {
  return (
    <Card>
      <Stack gap="sm">
        <Stack direction="row" gap="sm" align="center">
          <Avatar name={review.author} size="sm" decorative />
          <Stack gap="none">
            <Text weight={600}>{review.author}</Text>
            <Text textStyle="caption" ink="secondary">
              <FormattedDate value={review.date} options={SHORT_DATE} /> · {review.variant} · Verified purchase
            </Text>
          </Stack>
        </Stack>
        <Rating label={`${review.author} rated it`} hiddenLabel value={review.stars} readOnly size="sm" />
        <Text weight={600}>{review.title}</Text>
        <Text>{review.text}</Text>
        <Text textStyle="caption" ink="secondary">{review.helpful} people found this helpful</Text>
      </Stack>
    </Card>
  )
}
