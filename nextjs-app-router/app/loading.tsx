import { Skeleton } from '@amset-ui/react'
import type { ReactNode } from 'react'

/** What you see while a page arrives: Next adds it as a Suspense boundary. */
export default function Loading(): ReactNode {
  return <Skeleton shape="text" lines={4} />
}
