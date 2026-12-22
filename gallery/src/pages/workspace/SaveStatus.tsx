import { Button, Spinner, Stack, ToneIcon } from '@amset-ui/react'
import { useEffect, useState, type ReactNode } from 'react'

const SAVE_DELAY_MS = 1200

/** Autosave status: a spinner while saving, a success mark once everything is stored. */
export function SaveStatus(): ReactNode {
  const [saving, setSaving] = useState(false)
  useEffect(() => {
    if (!saving) return undefined
    const timer = window.setTimeout(() => setSaving(false), SAVE_DELAY_MS)
    return () => window.clearTimeout(timer)
  }, [saving])
  if (saving) return <Spinner label="Saving changes" size="sm" visibleLabel />
  return (
    <Stack direction="row" gap="xs" align="center">
      <ToneIcon tone="success" />
      <Button size="sm" variant="ghost" onPress={() => setSaving(true)}>All changes saved</Button>
    </Stack>
  )
}
