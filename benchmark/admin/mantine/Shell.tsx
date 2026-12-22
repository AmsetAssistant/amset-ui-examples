import { type ReactNode } from 'react'
import { AppShell, Avatar, Burger, Button, Group, Menu, NavLink, Text } from '@mantine/core'
import { useDisclosure } from '@mantine/hooks'
import {
  IconLayoutDashboard,
  IconLogout,
  IconSettings,
  IconShoppingCart,
  IconUser,
  IconUsers,
} from '@tabler/icons-react'

import { ROUTES, type Route } from '../shared/route.js'
import { type AccountMenu } from '../shared/state.js'
import { ADMIN_TEXT } from '../shared/text.js'

interface Props {
  readonly route: Route
  readonly account: AccountMenu
  readonly children: ReactNode
}

const HEADER_HEIGHT = 60
const NAVBAR_WIDTH = 240
const ICON_SIZE = 18
const ICON_STROKE = 1.5

const ICONS: Readonly<Record<Route, ReactNode>> = {
  dashboard: <IconLayoutDashboard size={ICON_SIZE} stroke={ICON_STROKE} />,
  orders: <IconShoppingCart size={ICON_SIZE} stroke={ICON_STROKE} />,
  customers: <IconUsers size={ICON_SIZE} stroke={ICON_STROKE} />,
  settings: <IconSettings size={ICON_SIZE} stroke={ICON_STROKE} />,
}

/**
 * The initials repeat the name written next to them, so they are kept out of the name of the button.
 *
 * `withInitialFocusPlaceholder` is off because that placeholder is a focusable `role="presentation"` inside the
 * `role="menu"`, which axe reports as `aria-required-children` (critical). Without it the focus goes to the first item.
 */
function Account({ account }: Pick<Props, 'account'>): ReactNode {
  return (
    <Menu position="bottom-end" withInitialFocusPlaceholder={false}>
      <Menu.Target>
        <Button
          variant="default"
          leftSection={<Avatar name={ADMIN_TEXT.accountName} size="sm" aria-hidden="true" />}
        >
          {ADMIN_TEXT.accountName}
        </Button>
      </Menu.Target>
      <Menu.Dropdown>
        <Menu.Item leftSection={<IconUser size={ICON_SIZE} stroke={ICON_STROKE} />} onClick={account.openProfile}>
          {ADMIN_TEXT.profile}
        </Menu.Item>
        <Menu.Item leftSection={<IconLogout size={ICON_SIZE} stroke={ICON_STROKE} />} onClick={account.signOut}>
          {ADMIN_TEXT.signOut}
        </Menu.Item>
      </Menu.Dropdown>
    </Menu>
  )
}

/**
 * The current link is `filled`, a stock variant: with the default `light` one, hovering it leaves blue 9 on blue 2,
 * 4.01:1 (measured with axe; AA asks for 4.5:1).
 */
export function Shell({ route, account, children }: Props): ReactNode {
  const [opened, { toggle, close }] = useDisclosure(false)

  return (
    <AppShell
      header={{ height: HEADER_HEIGHT }}
      navbar={{ width: NAVBAR_WIDTH, breakpoint: 'sm', collapsed: { mobile: !opened } }}
    >
      <AppShell.Header>
        <Group h="100%" px="md" justify="space-between">
          <Group>
            <Burger opened={opened} onClick={toggle} hiddenFrom="sm" size="sm" aria-label={ADMIN_TEXT.navigation} />
            <Text fw={700} size="lg">{ADMIN_TEXT.brand}</Text>
          </Group>
          <Account account={account} />
        </Group>
      </AppShell.Header>
      <AppShell.Navbar p="md" aria-label={ADMIN_TEXT.navigation}>
        {ROUTES.map((link) => (
          <NavLink
            key={link.route}
            component="a"
            href={link.href}
            label={link.label}
            leftSection={ICONS[link.route]}
            active={link.route === route}
            variant="filled"
            aria-current={link.route === route ? 'page' : undefined}
            onClick={close}
          />
        ))}
      </AppShell.Navbar>
      <AppShell.Main>{children}</AppShell.Main>
    </AppShell>
  )
}
