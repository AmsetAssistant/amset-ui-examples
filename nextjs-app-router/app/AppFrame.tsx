'use client'

import {
  AppShell,
  CircleHelpIcon,
  HomeIcon,
  NewspaperIcon,
  ShoppingBagIcon,
  SideNav,
  ThemeButton,
  TopBar,
  UsersIcon,
  type NavSection,
} from '@amset-ui/react'
import { usePathname } from 'next/navigation'
import type { ReactNode } from 'react'

interface Props {
  readonly children: ReactNode
}

const MAIN_ID = 'main'
const HOME = '/'

/** The app menu. Each link's key is its path, which is how the active one is found. */
const SECTIONS: readonly NavSection[] = [
  {
    key: 'main',
    links: [
      { key: HOME, label: 'Home', href: HOME, icon: <HomeIcon /> },
      { key: '/products', label: 'Products', href: '/products', icon: <ShoppingBagIcon /> },
      { key: '/blog', label: 'Blog', href: '/blog', icon: <NewspaperIcon /> },
      { key: '/faq', label: 'FAQ', href: '/faq', icon: <CircleHelpIcon /> },
    ],
  },
  {
    key: 'back-office',
    title: 'Back office',
    links: [{ key: '/customers', label: 'Customers', href: '/customers', icon: <UsersIcon /> }],
  },
]

const ROUTES: readonly string[] = SECTIONS.flatMap((section) => section.links.map((link) => link.key))

/** The menu route that contains the current page: `/customers/42` highlights "Customers". */
function activeRoute(pathname: string): string {
  const matches = ROUTES.filter((route) => route === pathname || (route !== HOME && pathname.startsWith(`${route}/`)))
  return matches.sort((a, b) => b.length - a.length)[0] ?? HOME
}

/**
 * The shell: top bar, menu on the left and the page in the middle. It is the only
 * client component of the layout; pages are Server Components and send no
 * JavaScript to the browser unless they need it.
 */
export function AppFrame({ children }: Props): ReactNode {
  const pathname = usePathname()
  return (
    <AppShell
      mainId={MAIN_ID}
      header={<TopBar brand="@amset-ui/react example" skipTo={MAIN_ID} actions={<ThemeButton />} />}
      sider={<SideNav label="Main menu" sections={SECTIONS} active={activeRoute(pathname)} />}
    >
      {children}
    </AppShell>
  )
}
