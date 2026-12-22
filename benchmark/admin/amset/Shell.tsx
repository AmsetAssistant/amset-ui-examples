import { type ReactNode } from 'react'
import {
  ActionMenu,
  AppShell,
  Avatar,
  Button,
  CartIcon,
  CogIcon,
  LayoutDashboardIcon,
  SideNav,
  TopBar,
  UserIcon,
  type MenuAction,
  type NavSection,
} from '@amset-ui/react'

import { ROUTES, type Route } from '../shared/route.js'
import { type AccountMenu } from '../shared/state.js'
import { ADMIN_TEXT } from '../shared/text.js'

interface Props {
  readonly route: Route
  readonly account: AccountMenu
  readonly children: ReactNode
}

const MAIN_ID = 'content'
const PROFILE = 'profile'
const SIGN_OUT = 'sign-out'

const ICONS: Readonly<Record<Route, ReactNode>> = {
  dashboard: <LayoutDashboardIcon />,
  orders: <CartIcon />,
  customers: <UserIcon />,
  settings: <CogIcon />,
}

const SECTIONS: readonly NavSection[] = [
  {
    key: 'main',
    links: ROUTES.map((link) => ({ key: link.route, label: link.label, href: link.href, icon: ICONS[link.route] })),
  },
]

const ACCOUNT_ACTIONS: readonly MenuAction[] = [
  { key: PROFILE, label: ADMIN_TEXT.profile },
  { key: SIGN_OUT, label: ADMIN_TEXT.signOut },
]

function Account({ account }: Pick<Props, 'account'>): ReactNode {
  function handleSelect(key: string): void {
    if (key === PROFILE) account.openProfile()
    if (key === SIGN_OUT) account.signOut()
  }

  return (
    <ActionMenu
      label={ADMIN_TEXT.account}
      actions={ACCOUNT_ACTIONS}
      onSelect={handleSelect}
      trigger={
        <Button variant="ghost">
          <Avatar name={ADMIN_TEXT.accountName} size="sm" decorative />
          {ADMIN_TEXT.accountName}
        </Button>
      }
    />
  )
}

export function Shell({ route, account, children }: Props): ReactNode {
  return (
    <AppShell
      mainId={MAIN_ID}
      header={<TopBar brand={ADMIN_TEXT.brand} skipTo={MAIN_ID} actions={<Account account={account} />} />}
      sider={<SideNav label={ADMIN_TEXT.navigation} sections={SECTIONS} active={route} />}
    >
      {children}
    </AppShell>
  )
}
