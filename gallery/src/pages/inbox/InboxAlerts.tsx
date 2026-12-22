import { Button, Drawer, NotificationCenter, NotificationTray, type CenterNotification } from '@amset-ui/react'
import { useState, type ReactNode } from 'react'

import { MAIL_ALERTS } from '../../data/mail'

type Alerts = readonly CenterNotification[]

const markRead = (items: Alerts, key: string, read: boolean): Alerts =>
  items.map((item) => (item.key === key ? { ...item, read } : item))

/**
 * The bell in the header shows the latest alerts; "See all" opens the full
 * NotificationCenter in a drawer. Both read the same list.
 */
export function InboxAlerts(): ReactNode {
  const [items, setItems] = useState<Alerts>(MAIL_ALERTS)
  const [archived, setArchived] = useState<Alerts>([])
  const [trayOpen, setTrayOpen] = useState(false)
  const [centerOpen, setCenterOpen] = useState(false)

  const openCenter = (): void => {
    setTrayOpen(false)
    setCenterOpen(true)
  }
  const archiveRead = (): void => {
    setArchived((old) => [...old, ...items.filter((item) => item.read === true)])
    setItems((old) => old.filter((item) => item.read !== true))
  }
  const restore = (key: string): void => {
    setItems((old) => [...old, ...archived.filter((item) => item.key === key)])
    setArchived((old) => old.filter((item) => item.key !== key))
  }

  return (
    <>
      <NotificationTray
        alerts={items}
        open={trayOpen}
        onOpenChange={setTrayOpen}
        onAlertOpen={(key) => setItems((old) => markRead(old, key, true))}
        onMarkAllRead={() => setItems((old) => old.map((item) => ({ ...item, read: true })))}
        footer={<Button variant="ghost" fullWidth onPress={openCenter}>See all notifications</Button>}
      />
      <Drawer title="Notifications" open={centerOpen} onOpenChange={setCenterOpen} side="end" size="md">
        <NotificationCenter
          label="All notifications"
          items={items}
          archived={archived}
          groupBy="type"
          onReadChange={(key, read) => setItems((old) => markRead(old, key, read))}
          onMarkAllRead={() => setItems((old) => old.map((item) => ({ ...item, read: true })))}
          onArchiveRead={archiveRead}
          onRestore={restore}
          onRemove={(key) => setItems((old) => old.filter((item) => item.key !== key))}
          onAction={(key) => setItems((old) => markRead(old, key, true))}
        />
      </Drawer>
    </>
  )
}
