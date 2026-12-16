import { lazy, type ComponentType, type LazyExoticComponent } from 'react'

interface PageModule {
  readonly default: ComponentType
}

export interface Route {
  readonly path: string
  readonly load: () => Promise<PageModule>
  readonly Page: LazyExoticComponent<ComponentType>
  /** Only for someone signed in: the others are sent to the sign-in page. */
  readonly private: boolean
}

/**
 * Every page is its own file and is downloaded the first time you open it, or
 * earlier: when the pointer rests on its link or the link gets focus (`prefetchRoute`).
 */
function route(path: string, load: () => Promise<PageModule>, access: 'public' | 'private' = 'public'): Route {
  return { path, load, Page: lazy(load), private: access === 'private' }
}

export const ROUTES: readonly Route[] = [
  route('/', () => import('./pages/HomePage')),
  route('/customers', () => import('./pages/CustomersPage')),
  route('/sign-in', () => import('./pages/SignInPage')),
  route('/account', () => import('./pages/AccountPage'), 'private'),
]

export function routeFor(pathname: string): Route | undefined {
  return ROUTES.find((candidate) => candidate.path === pathname)
}

/** Fetches a page's file ahead of time. If it fails, the page asks for it again when opened. */
export function prefetchRoute(href: string): void {
  const target = routeFor(new URL(href, window.location.origin).pathname)
  target?.load().catch((error: unknown) => {
    console.warn(`Could not prefetch ${href}`, error)
  })
}
