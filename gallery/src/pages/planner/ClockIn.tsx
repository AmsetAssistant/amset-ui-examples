import {
  Button,
  Card,
  FormattedDateTimeRange,
  FormattedDisplayName,
  FormattedList,
  FormattedMessage,
  FormattedTime,
  Grid,
  GridItem,
  RelativeTime,
  Stack,
  Text,
  TimeClock,
  useNotifications,
} from '@amset-ui/react'
import { useState, type ReactNode } from 'react'

import { ON_SHIFT } from '../../data/planner'
import { TODAY } from '../../data/today'

interface PlainTime { readonly hour: number; readonly minute: number; readonly second: number }

const CONTRACT_HOURS = 40
const HOURS_SO_FAR = 31
const LAST_SHIFT = { from: '2026-12-14T08:55:00', to: '2026-12-14T17:32:00' } as const
const BOLD = { b: (chunks: ReactNode[]): ReactNode => <Text as="strong" weight="bold">{chunks}</Text> }

function atToday(time: PlainTime): Date {
  return new Date(`${TODAY}T${String(time.hour).padStart(2, '0')}:${String(time.minute).padStart(2, '0')}:00`)
}

/** Clock in for today: pick the time on the clock face, then confirm. */
export function ClockIn(): ReactNode {
  const notifications = useNotifications()
  const [time, setTime] = useState<PlainTime | null>({ hour: 9, minute: 0, second: 0 })
  const [clockedIn, setClockedIn] = useState<Date | null>(null)
  const confirm = (): void => {
    if (time === null) return
    setClockedIn(atToday(time))
    notifications.show({ title: 'Clocked in', text: 'Have a good day, Nancy.', tone: 'success' })
  }
  return (
    <Grid fixed columns={12} gap="lg" align="start">
      <GridItem span={{ base: 12, lg: 5 }}>
        <Card title="Clock in" subtitle="Nancy Davolio · Sales" footer={<Button disabled={time === null} onPress={confirm}>Clock in</Button>}>
          <TimeClock label="Start time" minuteStep={5} value={time} onChange={setTime} />
        </Card>
      </GridItem>
      <GridItem span={{ base: 12, lg: 7 }}>
        <ShiftSummary clockedIn={clockedIn} />
      </GridItem>
    </Grid>
  )
}

function ShiftSummary({ clockedIn }: { readonly clockedIn: Date | null }): ReactNode {
  return (
    <Card title="Your time" subtitle={<FormattedDisplayName type="region" value="ES" />}>
      <Stack gap="md">
        <Text>
          {clockedIn === null ? 'Not clocked in yet today.' : <>Clocked in at <FormattedTime value={clockedIn} /> (<RelativeTime date={clockedIn} />)</>}
        </Text>
        <Text>Last shift: <FormattedDateTimeRange from={LAST_SHIFT.from} to={LAST_SHIFT.to} options={{ dateStyle: 'medium', timeStyle: 'short' }} /></Text>
        <Text>
          <FormattedMessage message="You have <b>{left, plural, one {# hour} other {# hours}}</b> left of your {total}-hour week." values={{ left: CONTRACT_HOURS - HOURS_SO_FAR, total: CONTRACT_HOURS }} tags={BOLD} />
        </Text>
        <Text>On shift today: <FormattedList value={ON_SHIFT} options={{ type: 'conjunction' }} /></Text>
        <Text textStyle="caption" ink="secondary">Overtime is paid in <FormattedDisplayName type="currency" value="EUR" />.</Text>
      </Stack>
    </Card>
  )
}
