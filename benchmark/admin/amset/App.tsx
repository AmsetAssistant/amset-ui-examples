import { type ReactNode } from 'react'
import { LocaleProvider, NotificationProvider, useNotifications } from '@amset-ui/react'

import { useRoute, type Route } from '../shared/route.js'
import { useAdmin, type Admin } from '../shared/state.js'
import { Customers } from './Customers.js'
import { Dashboard } from './Dashboard.js'
import { Orders } from './Orders.js'
import { Settings } from './Settings.js'
import { Shell } from './Shell.js'

interface PageProps {
  readonly route: Route
  readonly admin: Admin
}

/** Since 0.46 the library speaks English by default; Spanish ships inside each component and is requested here. */
const LOCALE = 'es-ES'

function Page({ route, admin }: PageProps): ReactNode {
  if (route === 'orders') return <Orders orders={admin.orders} />
  if (route === 'customers') return <Customers customers={admin.customers} />
  if (route === 'settings') return <Settings admin={admin.settings} />
  return <Dashboard dashboard={admin.dashboard} />
}

function Panel(): ReactNode {
  const notifications = useNotifications()
  const admin = useAdmin((text) => {
    notifications.show({ title: text })
  })
  const route = useRoute()

  return (
    <Shell route={route} account={admin.account}>
      <Page route={route} admin={admin} />
    </Shell>
  )
}

export function App(): ReactNode {
  return (
    <LocaleProvider locale={LOCALE}>
      <NotificationProvider>
        <Panel />
      </NotificationProvider>
    </LocaleProvider>
  )
}
