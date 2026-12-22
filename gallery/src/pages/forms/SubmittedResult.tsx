import { Card, EmptyState, JsonViewer } from '@amset-ui/react'
import type { ReactNode } from 'react'

interface SubmittedResultProps {
  readonly title: string
  /** What the form sent, or null while nothing has been sent yet. */
  readonly value: unknown
}

/** What the last submit sent, as the server would receive it. */
export function SubmittedResult({ title, value }: SubmittedResultProps): ReactNode {
  return (
    <Card title="Last submission" subtitle="What the server would receive">
      {value === null
        ? <EmptyState title="Nothing sent yet" description="Fill in the form and submit it to see the payload here." />
        : <JsonViewer label={title} value={value} defaultOpenDepth={2} />}
    </Card>
  )
}
