import { useEffect, type ReactNode } from 'react'
import { hydrateRoot } from 'react-dom/client'

declare global {
  interface Window {
    /** The hydration warnings React recovers from on its own: if there are any, the server HTML did not match. */
    __hydrationErrors: string[]
  }
}

export const HYDRATION_START = 'hydration:start'
export const HYDRATION_END = 'hydration:end'
const ROOT_ID = 'root'

function HydrationProbe({ children }: { readonly children: ReactNode }): ReactNode {
  useEffect(() => {
    performance.mark(HYDRATION_END)
  }, [])
  return children
}

/**
 * Hydrates the app and marks the start and the end in `performance`. The end is the first effect of the root, which
 * React runs once it has hydrated and mounted the whole tree: from then on the page responds.
 */
export function hydrate(app: ReactNode): void {
  const container = document.getElementById(ROOT_ID)
  if (container === null) throw new Error(`Missing container #${ROOT_ID} in the page`)
  window.__hydrationErrors = []
  performance.mark(HYDRATION_START)
  hydrateRoot(container, <HydrationProbe>{app}</HydrationProbe>, {
    onRecoverableError: (error) => {
      window.__hydrationErrors.push(error instanceof Error ? error.message : String(error))
    },
  })
}
