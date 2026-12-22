import {
  AppShell,
  HomeIcon,
  RouterProvider,
  SideNav,
  Skeleton,
  ThemeButton,
  TopBar,
  UserIcon,
  UsersIcon,
  type NavSection,
} from '@amset-ui/react'
import { Suspense, useEffect, type ReactNode } from 'react'

import { AccountButton } from './AccountButton'
import { PageErrorBoundary } from './PageErrorBoundary'
import { NotFoundPage } from './pages/NotFoundPage'
import { navigate, redirect, usePathname } from './router'
import { prefetchRoute, routeFor, type Route } from './routes'
import { signInHref } from './session/returnPath'
import { useUser } from './session/store'

const MAIN_ID = 'main'
const HOME = '/'

/** The app menu. Each link's key is its path, which is how the active one is found. */
const SECTIONS: readonly NavSection[] = [
  {
    key: 'main',
    links: [
      { key: HOME, label: 'Home', href: HOME, icon: <HomeIcon /> },
      { key: '/customers', label: 'Customers', href: '/customers', icon: <UsersIcon /> },
      { key: '/account', label: 'Account', href: '/account', icon: <UserIcon /> },
    ],
  },
]

/** The shell: top bar, menu on the left and the page in the middle, loaded from its own file. */
export function App(): ReactNode {
  const pathname = usePathname()
  const route = routeFor(pathname)
  return (
    <RouterProvider navigate={navigate} prefetch={prefetchRoute}>
      <AppShell
        mainId={MAIN_ID}
        header={<TopBar brand="@amset-ui/react example" skipTo={MAIN_ID} actions={<><AccountButton /><ThemeButton /></>} />}
        sider={<SideNav label="Main menu" sections={SECTIONS} active={pathname} />}
      >
        <PageErrorBoundary key={pathname}>
          <Suspense fallback={<Skeleton shape="text" lines={4} />}>
            {route === undefined ? <NotFoundPage /> : <RoutePage route={route} pathname={pathname} />}
          </Suspense>
        </PageErrorBoundary>
      </AppShell>
    </RouterProvider>
  )
}

interface RoutePageProps {
  readonly route: Route
  readonly pathname: string
}

/** Renders the page, or sends a visitor without a session to sign in and back. */
function RoutePage({ route, pathname }: RoutePageProps): ReactNode {
  const user = useUser()
  const blocked = route.private && user === null
  useEffect(() => {
    if (blocked) redirect(signInHref(pathname))
  }, [blocked, pathname])
  if (blocked) return <Skeleton shape="text" lines={4} />
  return <route.Page />
}
