import { type ReactNode } from 'react'
import { toast } from 'sonner'

import { Toaster } from '@/components/ui/sonner'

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
 * The panel with shadcn/ui exactly as its installer leaves it today (`shadcn init` and `shadcn add`, see ORIGIN.md):
 * the components in `components/ui` and the `index.css` stylesheet are the ones it generates, untouched. Here they are
 * only used, following the examples and blocks of its documentation. The notices are `sonner`, as it recommends.
 */
function notify(text: string): void {
  toast(text)
}

function Page({ route, admin }: PageProps): ReactNode {
  if (route === 'orders') return <Orders orders={admin.orders} />
  if (route === 'customers') return <Customers customers={admin.customers} />
  if (route === 'settings') return <Settings admin={admin.settings} />
  return <Dashboard dashboard={admin.dashboard} />
}

export function App(): ReactNode {
  const admin = useAdmin(notify)
  const route = useRoute()

  return (
    <>
      <Shell route={route} account={admin.account}>
        <Page route={route} admin={admin} />
      </Shell>
      <Toaster />
    </>
  )
}
