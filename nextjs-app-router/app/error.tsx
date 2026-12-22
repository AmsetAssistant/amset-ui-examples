'use client'

import { Button, Result } from '@amset-ui/react'
import { useEffect, type ReactNode } from 'react'

interface Props {
  readonly error: Error & { readonly digest?: string }
  readonly reset: () => void
}

/** What you see if a page fails to render. The real error stays in the console, not on screen. */
export default function PageError({ error, reset }: Props): ReactNode {
  useEffect(() => {
    console.error('The page failed to render', error)
  }, [error])

  return (
    <Result
      tone="error"
      title="This page could not be loaded"
      description="Try again. If it keeps failing, tell whoever maintains the app."
      action={<Button onPress={reset}>Retry</Button>}
    />
  )
}
