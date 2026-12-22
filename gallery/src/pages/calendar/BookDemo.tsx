import { Button, Card, SlotPicker, Stack, Text, type AgendaDay, type SelectedSlot } from '@amset-ui/react'
import { useState, type ReactNode } from 'react'

import { shortDate } from '../../data/today'

const DURATIONS: readonly number[] = [30, 60]

interface BookDemoProps {
  readonly days: readonly AgendaDay[]
  readonly onBook: (slot: SelectedSlot) => void
}

/** Pick a free slot for a product demo; booking it puts it on the calendar. */
export function BookDemo({ days, onBook }: BookDemoProps): ReactNode {
  const [slot, setSlot] = useState<SelectedSlot | null>(null)
  const book = (): void => {
    if (slot === null) return
    onBook(slot)
    setSlot(null)
  }
  return (
    <Card
      title="Book a product demo"
      subtitle="Free slots for the next seven days"
      footer={
        <Stack direction="row" justify="between" align="center" gap="md">
          <Text textStyle="caption" ink="secondary">
            {slot === null ? 'No slot chosen yet.' : `${shortDate(slot.date)} at ${slot.time}`}
          </Text>
          <Button disabled={slot === null} onPress={book}>Book demo</Button>
        </Stack>
      }
    >
      <SlotPicker label="Demo slot" days={days} value={slot} onChange={setSlot} durations={DURATIONS} timeZone="Europe/Madrid" />
    </Card>
  )
}
