import { type ReactNode } from 'react'
import { App as AppContext, ConfigProvider } from 'antd'
import esES from 'antd/locale/es_ES'
import dayjs from 'dayjs'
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

dayjs.locale('es')

/**
 * With the default theme, antd fails AA contrast in the placeholder text (#bfbfbf, 1.83:1), the primary button
 * and the danger text (measured with axe). It is fixed with its own tokens: blue 7 and red 7 from its palette and a
 * readable placeholder gray. It is listed in the benchmark's caveats.
 *
 * The panel uses more of the library and axe measured four more: the link button and the "processing" tag
 * (#1677ff, 4.1:1), the "success" text and tag (#52c41a, 2.2:1), the "warning" tag (#faad14, 1.82:1) and the
 * description text of the figures (#8c8c8c, 3.36:1). Same recipe: blue 7, green 8 and gold 9 from its palette and
 * the gray of the placeholder. The soft backgrounds of the tags are derived from the darker text colours and come out
 * muddy (3.81:1), so they are set to the light ones of the same palette.
 */
const THEME = {
  token: {
    colorPrimary: '#0958d9',
    colorInfo: '#0958d9',
    colorLink: '#0958d9',
    colorSuccess: '#237804',
    colorWarning: '#874d00',
    colorError: '#cf1322',
    colorTextPlaceholder: 'rgba(0, 0, 0, 0.6)',
    colorTextDescription: 'rgba(0, 0, 0, 0.6)',
    colorPrimaryHover: '#003eb3',
    colorPrimaryActive: '#003eb3',
    colorWarningBg: '#fffbe6',
    colorSuccessBg: '#f6ffed',
    colorInfoBg: '#e6f4ff',
  },
}

function Page({ route, admin }: PageProps): ReactNode {
  if (route === 'orders') return <Orders orders={admin.orders} />
  if (route === 'customers') return <Customers customers={admin.customers} />
  if (route === 'settings') return <Settings admin={admin.settings} />
  return <Dashboard dashboard={admin.dashboard} />
}

/** The notices go through the notification of the library, which it hands out through its `App` context. */
function Panel(): ReactNode {
  const { notification } = AppContext.useApp()
  const admin = useAdmin((text) => {
    notification.success({ title: text, placement: 'bottomRight' })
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
    <ConfigProvider locale={esES} theme={THEME}>
      <AppContext>
        <Panel />
      </AppContext>
    </ConfigProvider>
  )
}
