import {
  AppShell,
  BackToTop,
  HomeIcon,
  IconButton,
  MenuIcon,
  RouterProvider,
  ShortcutsProvider,
  SideNav,
  Skeleton,
  Stack,
  ThemeButton,
  TopBar,
  useMediaQuery,
  type NavSection,
} from '@amset-ui/react'
import { Suspense, useState, type CSSProperties, type ReactNode } from 'react'

import { GROUPS, SCREENS, screenFor } from './catalog'
import { PageErrorBoundary } from './PageErrorBoundary'
import { NotFoundPage } from './pages/NotFoundPage'
import { navigate, usePathname } from './router'
import { prefetchRoute, routeFor } from './routes'
import { ScreenComponents } from './ScreenComponents'
import { GalleryShortcuts, IdleCheck, SampleDataNotice, ScreenTrail } from './ShellExtras'

const MAIN_ID = 'main'
const HOME = '/'
/** Below this width the menu leaves the side and opens from a button in the top bar (the library's own 40rem). */
const NARROW = '(max-width: 39.99rem)'
/** The width of the small side menu, so the column and the menu match. */
const SIDER_WIDTH = '13rem'

/** The menu: home on top, then one block per group of screens. Each link's key is its path. */
const SECTIONS: readonly NavSection[] = [
  {
    key: 'home',
    links: [{ key: HOME, label: 'Overview', href: HOME, icon: <HomeIcon /> }],
  },
  ...GROUPS.map((group) => ({
    key: group,
    title: group,
    links: SCREENS.filter((screen) => screen.group === group).map((screen) => ({
      key: screen.path,
      label: screen.title,
      href: screen.path,
      icon: screen.icon,
    })),
  })),
]

/** Screens that already float their own button in the bottom corner: the back-to-top button would sit on it. */
const OWN_CORNER_BUTTON: ReadonlySet<string> = new Set(['/agents'])
/** Room under the last block so the floating button never covers it once scrolled to the end. */
const CLEAR_FLOATING: CSSProperties = { paddingBlockEnd: '4.5rem' }

/** The shell: top bar, menu on the left and the screen in the middle, loaded from its own file. */
export function App(): ReactNode {
  const pathname = usePathname()
  const route = routeFor(pathname)
  const screen = screenFor(pathname)
  const narrow = useMediaQuery(NARROW)
  const [menuOpen, setMenuOpen] = useState(false)
  const menuButton = narrow ? (
    <IconButton aria-label="Open the menu" onPress={() => setMenuOpen(true)}>
      <MenuIcon />
    </IconButton>
  ) : null
  return (
    <RouterProvider navigate={navigate} prefetch={prefetchRoute}>
      <ShortcutsProvider>
        <GalleryShortcuts pathname={pathname} />
        <IdleCheck />
        <AppShell
          mainId={MAIN_ID}
          siderWidth={SIDER_WIDTH}
          header={
            <TopBar
              brand="@amset-ui/react gallery"
              skipTo={MAIN_ID}
              actions={
                <>
                  <ThemeButton />
                  {menuButton}
                </>
              }
            />
          }
          sider={
            <SideNav
              label="Screens"
              sections={SECTIONS}
              active={pathname}
              size="sm"
              mobile="drawer"
              drawerTrigger={null}
              drawerOpen={menuOpen}
              onDrawerOpenChange={setMenuOpen}
            />
          }
        >
          <Stack gap="md" style={CLEAR_FLOATING}>
            <SampleDataNotice />
            {screen !== undefined && (
              <Stack gap="xs">
                <ScreenTrail screen={screen} />
                <ScreenComponents screen={screen} />
              </Stack>
            )}
            <PageErrorBoundary key={pathname}>
              <Suspense fallback={<Skeleton shape="text" lines={4} />}>{route === undefined ? <NotFoundPage /> : <route.Page />}</Suspense>
            </PageErrorBoundary>
          </Stack>
          {OWN_CORNER_BUTTON.has(pathname) ? null : <BackToTop label="Back to the top" />}
        </AppShell>
      </ShortcutsProvider>
    </RouterProvider>
  )
}
