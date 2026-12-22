import { type ReactNode } from 'react'
import { MantineProvider, createTheme, type CSSVariablesResolver } from '@mantine/core'
import { DatesProvider } from '@mantine/dates'
import { Notifications, notifications } from '@mantine/notifications'
import 'dayjs/locale/es'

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

/**
 * The same two touches as on the orders screen (`apps/mantine`), and for the same reason: with the default theme
 * Mantine fails AA contrast, white text on blue 6 (3.55:1) and the red 6 of the errors on white (3.28:1), measured
 * with axe. Shade 8 puts both above 4.5:1. Nothing else of the theme is touched.
 */
const THEME = createTheme({ primaryShade: 8 })

const READABLE_ERROR: CSSVariablesResolver = () => ({
  variables: {},
  light: { '--mantine-color-error': 'var(--mantine-color-red-8)' },
  dark: {},
})

/**
 * Without the close button: Mantine draws it with no accessible name and leaves the label to the application, and the
 * notice goes away on its own.
 */
function notify(text: string): void {
  notifications.show({ message: text, withCloseButton: false })
}

function Page({ route, admin }: PageProps): ReactNode {
  if (route === 'orders') return <Orders orders={admin.orders} />
  if (route === 'customers') return <Customers customers={admin.customers} />
  if (route === 'settings') return <Settings admin={admin.settings} />
  return <Dashboard dashboard={admin.dashboard} />
}

function Panel(): ReactNode {
  const admin = useAdmin(notify)
  const route = useRoute()

  return (
    <Shell route={route} account={admin.account}>
      <Page route={route} admin={admin} />
    </Shell>
  )
}

export function App(): ReactNode {
  return (
    <MantineProvider theme={THEME} cssVariablesResolver={READABLE_ERROR} defaultColorScheme="light">
      <DatesProvider settings={{ locale: 'es' }}>
        <Notifications />
        <Panel />
      </DatesProvider>
    </MantineProvider>
  )
}
