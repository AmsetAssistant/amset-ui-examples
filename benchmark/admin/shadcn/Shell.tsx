import { type ReactNode } from 'react'
import { LayoutDashboardIcon, LogOutIcon, SettingsIcon, ShoppingCartIcon, UserIcon, UsersIcon } from 'lucide-react'

import { Avatar, AvatarFallback } from '@/components/ui/avatar'
import { Button } from '@/components/ui/button'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarInset,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarProvider,
  SidebarTrigger,
} from '@/components/ui/sidebar'

import { ROUTES, type Route } from '../shared/route.js'
import { type AccountMenu } from '../shared/state.js'
import { ADMIN_TEXT } from '../shared/text.js'
import { initialsOf } from './initials.js'

interface Props {
  readonly route: Route
  readonly account: AccountMenu
  readonly children: ReactNode
}

const ICONS: Readonly<Record<Route, ReactNode>> = {
  dashboard: <LayoutDashboardIcon />,
  orders: <ShoppingCartIcon />,
  customers: <UsersIcon />,
  settings: <SettingsIcon />,
}

/** The initials repeat the name written next to them, so they are kept out of the name of the button. */
function Account({ account }: Pick<Props, 'account'>): ReactNode {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger render={<Button variant="ghost" className="ml-auto" />}>
        <Avatar size="sm" aria-hidden="true">
          <AvatarFallback>{initialsOf(ADMIN_TEXT.accountName)}</AvatarFallback>
        </Avatar>
        {ADMIN_TEXT.accountName}
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-44">
        <DropdownMenuGroup>
          <DropdownMenuItem onClick={account.openProfile}>
            <UserIcon />
            {ADMIN_TEXT.profile}
          </DropdownMenuItem>
          <DropdownMenuItem onClick={account.signOut}>
            <LogOutIcon />
            {ADMIN_TEXT.signOut}
          </DropdownMenuItem>
        </DropdownMenuGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}

/** The sidebar of shadcn is a set of `div`: the landmark and its name are put by whoever uses it. */
function Navigation({ route }: Pick<Props, 'route'>): ReactNode {
  return (
    <nav aria-label={ADMIN_TEXT.navigation}>
      <SidebarMenu>
        {ROUTES.map((link) => (
          <SidebarMenuItem key={link.route}>
            <SidebarMenuButton
              isActive={link.route === route}
              render={<a href={link.href} aria-current={link.route === route ? 'page' : undefined} />}
            >
              {ICONS[link.route]}
              <span>{link.label}</span>
            </SidebarMenuButton>
          </SidebarMenuItem>
        ))}
      </SidebarMenu>
    </nav>
  )
}

/**
 * The layout of the `sidebar-16` block of shadcn (a sidebar under a sticky site header), which leaves the header
 * outside `<main>`. The button that folds the sidebar gets its name in Spanish: the generated one says it in English.
 */
export function Shell({ route, account, children }: Props): ReactNode {
  return (
    <div className="[--header-height:calc(--spacing(14))]">
      <SidebarProvider className="flex flex-col">
        <header className="sticky top-0 z-50 flex w-full items-center border-b bg-background">
          <div className="flex h-(--header-height) w-full items-center gap-2 px-4">
            <SidebarTrigger aria-label={ADMIN_TEXT.navigation} />
            <span className="text-base font-semibold">{ADMIN_TEXT.brand}</span>
            <Account account={account} />
          </div>
        </header>
        <div className="flex flex-1">
          <Sidebar className="top-(--header-height) h-[calc(100svh-var(--header-height))]!">
            <SidebarContent>
              <SidebarGroup>
                <SidebarGroupContent>
                  <Navigation route={route} />
                </SidebarGroupContent>
              </SidebarGroup>
            </SidebarContent>
          </Sidebar>
          <SidebarInset>
            <div className="flex-1">{children}</div>
          </SidebarInset>
        </div>
      </SidebarProvider>
    </div>
  )
}
