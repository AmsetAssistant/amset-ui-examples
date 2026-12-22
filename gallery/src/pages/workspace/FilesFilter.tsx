import { Button, CompactGroup, TextField } from '@amset-ui/react'
import type { ReactNode } from 'react'

/** Filters the file tree by name; the button clears the filter. */
export function FilesFilter({ value, onChange }: { readonly value: string; readonly onChange: (value: string) => void }): ReactNode {
  return (
    <CompactGroup label="Filter files">
      <TextField label="Filter files by name" hiddenLabel size="sm" placeholder="Filter by name" value={value} onChange={onChange} />
      <Button size="sm" variant="outline" disabled={value === ''} onPress={() => onChange('')}>Clear</Button>
    </CompactGroup>
  )
}
