import { ButtonLink, Result } from '@amset-ui/react'
import type { ReactNode } from 'react'

export default function NotFound(): ReactNode {
  return (
    <Result
      tone="info"
      title="This page does not exist"
      description="The link may be wrong, or the page may have moved."
      action={<ButtonLink href="/">Back to home</ButtonLink>}
    />
  )
}
