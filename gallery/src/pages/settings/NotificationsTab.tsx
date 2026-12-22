import { AutosaveIndicator, Card, CheckboxGroup, Separator, Stack, Switch, useAutosave } from '@amset-ui/react'
import { useState, type ReactNode } from 'react'

import { CHANNELS, TOPICS } from '../../data/settings'

interface NotificationPrefs {
  readonly enabled: boolean
  readonly quietHours: boolean
  readonly channels: readonly string[]
  readonly topics: readonly string[]
}

const INITIAL: NotificationPrefs = { enabled: true, quietHours: true, channels: ['email', 'push'], topics: ['orders', 'refunds', 'mentions'] }
const FAKE_SAVE_MS = 700

/** Pretends to call a server. Nothing leaves the browser. */
function fakeSave(): Promise<void> {
  return new Promise((resolve) => {
    window.setTimeout(resolve, FAKE_SAVE_MS)
  })
}

/** No save button here: useAutosave saves a moment after the last change, and the indicator says so. */
export function NotificationsTab(): ReactNode {
  const [prefs, setPrefs] = useState<NotificationPrefs>(INITIAL)
  const autosave = useAutosave({ value: prefs, onSave: fakeSave, onRestore: setPrefs })
  const update = (change: Partial<NotificationPrefs>): void => setPrefs((old) => ({ ...old, ...change }))

  return (
    <Card
      title="Notifications"
      subtitle="Choose what reaches you and where."
      extra={<AutosaveIndicator status={autosave.status} savedAt={autosave.savedAt} onRetry={autosave.saveNow} onUndo={autosave.undo} />}
    >
      <Stack gap="lg">
        <Stack gap="sm">
          <Switch selected={prefs.enabled} onChange={(enabled) => update({ enabled })} description="Turn this off to pause every notification.">
            Send me notifications
          </Switch>
          <Switch selected={prefs.quietHours} onChange={(quietHours) => update({ quietHours })} disabled={!prefs.enabled} description="Nothing between 22:00 and 07:00, except urgent alerts.">
            Quiet hours
          </Switch>
        </Stack>
        <Separator />
        <CheckboxGroup label="Channels" appearance="card" orientation="horizontal" options={CHANNELS} value={prefs.channels} onChange={(channels) => update({ channels })} disabled={!prefs.enabled} />
        <CheckboxGroup label="Topics" selectAll="All topics" options={TOPICS} value={prefs.topics} onChange={(topics) => update({ topics })} disabled={!prefs.enabled} />
      </Stack>
    </Card>
  )
}
