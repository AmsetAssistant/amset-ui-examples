import { Grid, GridItem } from '@amset-ui/react'
import type { ReactNode } from 'react'

import { SubmittedResult } from './SubmittedResult'

interface FormWithResultProps {
  readonly children: ReactNode
  readonly resultTitle: string
  readonly result: unknown
}

/** A form on the left and, beside it, what its last submit sent. */
export function FormWithResult({ children, resultTitle, result }: FormWithResultProps): ReactNode {
  return (
    <Grid fixed columns={12} gap="lg" align="start">
      <GridItem span={{ base: 12, xl: 8 }}>{children}</GridItem>
      <GridItem span={{ base: 12, xl: 4 }}>
        <SubmittedResult title={resultTitle} value={result} />
      </GridItem>
    </Grid>
  )
}
