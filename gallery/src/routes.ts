import { lazy, type ComponentType, type LazyExoticComponent } from 'react'

interface PageModule {
  readonly default: ComponentType
}

export interface Route {
  readonly path: string
  readonly load: () => Promise<PageModule>
  readonly Page: LazyExoticComponent<ComponentType>
}

/**
 * Every screen is its own file and is downloaded the first time you open it, or
 * earlier: when the pointer rests on its link or the link gets focus (`prefetchRoute`).
 */
function route(path: string, load: () => Promise<PageModule>): Route {
  return { path, load, Page: lazy(load) }
}

export const ROUTES: readonly Route[] = [
  route('/', () => import('./pages/HomePage')),
  route('/dashboard', () => import('./pages/DashboardPage')),
  route('/customers', () => import('./pages/CustomersPage')),
  route('/invoices', () => import('./pages/InvoicesPage')),
  route('/board', () => import('./pages/BoardPage')),
  route('/calendar', () => import('./pages/CalendarPage')),
  route('/team', () => import('./pages/TeamPage')),
  route('/inbox', () => import('./pages/InboxPage')),
  route('/ai-chat', () => import('./pages/AiChatPage')),
  route('/settings', () => import('./pages/SettingsPage')),
  route('/auth', () => import('./pages/AuthPage')),
  route('/checkout', () => import('./pages/CheckoutPage')),
  route('/product', () => import('./pages/ProductPage')),
  route('/files', () => import('./pages/FilesPage')),
  route('/workflow', () => import('./pages/WorkflowPage')),
  route('/import', () => import('./pages/ImportPage')),
  route('/analytics', () => import('./pages/AnalyticsPage')),
  route('/planner', () => import('./pages/PlannerPage')),
  route('/agents', () => import('./pages/AgentsPage')),
  route('/media', () => import('./pages/MediaPage')),
  route('/article', () => import('./pages/ArticlePage')),
  route('/forms', () => import('./pages/FormsPage')),
  route('/workspace', () => import('./pages/WorkspacePage')),
  route('/developer', () => import('./pages/DeveloperPage')),
  route('/theming', () => import('./pages/ThemingPage')),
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
