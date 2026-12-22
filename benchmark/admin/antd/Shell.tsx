import { type ReactNode } from 'react'
import { Button, Dropdown, Flex, Layout, Typography, theme, type MenuProps } from 'antd'
import { DashboardOutlined, SettingOutlined, ShoppingCartOutlined, TeamOutlined } from '@ant-design/icons'

import { ROUTES, type Route } from '../shared/route.js'
import { type AccountMenu } from '../shared/state.js'
import { ADMIN_TEXT } from '../shared/text.js'
import { PersonAvatar } from './PersonAvatar.js'

interface Props {
  readonly route: Route
  readonly account: AccountMenu
  readonly children: ReactNode
}

type MenuItems = NonNullable<MenuProps['items']>

const FULL_HEIGHT = { minHeight: '100vh' }
const BRAND_SIZE = 18
const LINK_STYLE = { justifyContent: 'flex-start' }
const PROFILE_KEY = 'profile'

const ICONS: Readonly<Record<Route, ReactNode>> = {
  dashboard: <DashboardOutlined aria-hidden />,
  orders: <ShoppingCartOutlined aria-hidden />,
  customers: <TeamOutlined aria-hidden />,
  settings: <SettingOutlined aria-hidden />,
}

const ACCOUNT_ITEMS: MenuItems = [
  { key: PROFILE_KEY, label: ADMIN_TEXT.profile },
  { key: 'signOut', label: ADMIN_TEXT.signOut },
]

/**
 * The side navigation is a list of links, not the `Menu` of the Layout documentation: `Menu` is a `role="menu"`, and
 * the page would then carry two menus, the navigation and the one of the account. Each entry is a `Button` with
 * `href`, which the library renders as a real link.
 */
function Navigation({ route }: Pick<Props, 'route'>): ReactNode {
  const { token } = theme.useToken()
  return (
    <nav aria-label={ADMIN_TEXT.navigation}>
      <Flex vertical gap="small" style={{ padding: token.paddingSM }}>
        {ROUTES.map((link) => {
          const current = link.route === route
          return (
            <Button key={link.route} href={link.href} icon={ICONS[link.route]} block style={LINK_STYLE}
              color="default" variant={current ? 'filled' : 'text'}
              aria-current={current ? 'page' : undefined}>
              {link.label}
            </Button>
          )
        })}
      </Flex>
    </nav>
  )
}

function Account({ account }: Pick<Props, 'account'>): ReactNode {
  function choose(key: string): void {
    if (key === PROFILE_KEY) account.openProfile()
    else account.signOut()
  }

  return (
    <Dropdown trigger={['click']} menu={{ items: ACCOUNT_ITEMS, onClick: ({ key }) => { choose(key) } }}>
      <Button type="text" size="large">
        <PersonAvatar name={ADMIN_TEXT.accountName} size="small" />
        {ADMIN_TEXT.accountName}
      </Button>
    </Dropdown>
  )
}

/** The layout of the Layout documentation with a sider: the sider on the left, and the header over the content. */
export function Shell({ route, account, children }: Props): ReactNode {
  const { token } = theme.useToken()
  const headerStyle = {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingInline: token.paddingLG,
    background: token.colorBgContainer,
  }

  return (
    <Layout hasSider style={FULL_HEIGHT}>
      <Layout.Sider theme="light">
        <Navigation route={route} />
      </Layout.Sider>
      <Layout>
        <Layout.Header style={headerStyle}>
          <Typography.Text strong style={{ fontSize: BRAND_SIZE }}>{ADMIN_TEXT.brand}</Typography.Text>
          <Account account={account} />
        </Layout.Header>
        <Layout.Content>{children}</Layout.Content>
      </Layout>
    </Layout>
  )
}
