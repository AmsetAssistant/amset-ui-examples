import { BulkEditPanel, Dialog, type BulkChange } from '@amset-ui/react'
import type { ReactNode } from 'react'

import { BULK_FIELDS } from './bulkEdit'

interface BulkEditDialogProps {
  readonly open: boolean
  readonly count: number
  readonly onOpenChange: (open: boolean) => void
  readonly onApply: (changes: readonly BulkChange[]) => void
}

/** BulkEditPanel inside a dialog: for each field, keep it, set a value or clear it. */
export function BulkEditDialog({ open, count, onOpenChange, onApply }: BulkEditDialogProps): ReactNode {
  return (
    <Dialog title="Edit selected customers" open={open} onOpenChange={onOpenChange}>
      <BulkEditPanel
        label="Edit selected customers"
        fields={BULK_FIELDS}
        count={count}
        onApply={(changes) => {
          onApply(changes)
          onOpenChange(false)
        }}
        onCancel={() => onOpenChange(false)}
      />
    </Dialog>
  )
}
