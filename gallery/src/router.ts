import { useSyncExternalStore } from 'react'

/*
 * The smallest router that does the job: the browser address as state. Pages are
 * loaded separately (see routes.ts) and the links in @amset-ui/react navigate with
 * `navigate` thanks to the RouterProvider in App.tsx. If the app grows into nested
 * routes or data loaders, swap it for React Router or TanStack Router: the rest of
 * the app only knows `navigate` and `usePathname`.
 */

const CHANGE_EVENT = 'popstate'

function subscribe(onChange: () => void): () => void {
  window.addEventListener(CHANGE_EVENT, onChange)
  return () => {
    window.removeEventListener(CHANGE_EVENT, onChange)
  }
}

function currentPathname(): string {
  return window.location.pathname
}

/** Goes to that address without reloading the page. */
export function navigate(href: string): void {
  window.history.pushState(null, '', href)
  window.dispatchEvent(new PopStateEvent(CHANGE_EVENT))
  window.scrollTo(0, 0)
}

/** The current path (`/customers`), which changes on navigation and with back/forward. */
export function usePathname(): string {
  return useSyncExternalStore(subscribe, currentPathname)
}
