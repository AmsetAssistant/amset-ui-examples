/**
 * The four pages of the panel, routed by the hash of the address. No router library: none of the five ships one, and
 * a real `<a href="#/orders">` is all a sidebar needs. Each app renders these links with its own navigation pieces.
 */
import { useSyncExternalStore } from 'react'

import { ADMIN_TEXT } from './text.js'

export type Route = 'dashboard' | 'orders' | 'customers' | 'settings'

export interface RouteLink {
  readonly route: Route
  readonly label: string
  readonly href: string
}

export const ROUTES: readonly RouteLink[] = [
  { route: 'dashboard', label: ADMIN_TEXT.dashboard, href: '#/' },
  { route: 'orders', label: ADMIN_TEXT.orders, href: '#/orders' },
  { route: 'customers', label: ADMIN_TEXT.customers, href: '#/customers' },
  { route: 'settings', label: ADMIN_TEXT.settings, href: '#/settings' },
]

const DEFAULT_ROUTE: Route = 'dashboard'
const HASH_CHANGE = 'hashchange'

function routeOf(hash: string): Route {
  return ROUTES.find((link) => link.href === hash)?.route ?? DEFAULT_ROUTE
}

function subscribe(onChange: () => void): () => void {
  window.addEventListener(HASH_CHANGE, onChange)
  return () => {
    window.removeEventListener(HASH_CHANGE, onChange)
  }
}

/** The page the address points to. On the server, and while hydrating, it is always the dashboard. */
export function useRoute(): Route {
  return useSyncExternalStore(
    subscribe,
    () => routeOf(window.location.hash),
    () => DEFAULT_ROUTE,
  )
}

export function hrefOf(route: Route): string {
  return ROUTES.find((link) => link.route === route)?.href ?? '#/'
}

/** For what is not a link: the "Mi perfil" action of the account menu. */
export function navigate(route: Route): void {
  window.location.hash = hrefOf(route).slice(1)
}
