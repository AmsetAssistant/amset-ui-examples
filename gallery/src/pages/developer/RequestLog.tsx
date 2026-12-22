import { Card, SegmentedGroup, Stack, Text, useMediaQuery, VirtualList, type VirtualRow } from '@amset-ui/react'
import { useMemo, useState, type ReactNode } from 'react'

import { REQUEST_LOG } from '../../data/developer'

const LEVELS = [
  { key: 'all', label: 'Everything' },
  { key: 'WARN', label: 'Warnings' },
  { key: 'ERROR', label: 'Errors' },
] as const

type LevelKey = (typeof LEVELS)[number]['key']

/** On a phone a line can wrap to two rows of text, so each row gets the room for it. */
const NARROW = '(max-width: 39.99rem)'
const ROW_HEIGHT = 48
const NARROW_ROW_HEIGHT = 68

function isLevel(key: string): key is LevelKey {
  return LEVELS.some((level) => level.key === key)
}

function linesFor(level: LevelKey): readonly VirtualRow[] {
  return level === 'all' ? REQUEST_LOG : REQUEST_LOG.filter((row) => row.detail === level)
}

/** Today's request log, thousands of lines that scroll without lag; picking one shows it in full. */
export function RequestLog(): ReactNode {
  const [level, setLevel] = useState<LevelKey>('all')
  const [selected, setSelected] = useState<string | null>(null)
  const narrow = useMediaQuery(NARROW)
  const rows = useMemo(() => linesFor(level), [level])
  const picked = rows.find((row) => row.key === selected)
  return (
    <Card title="Request log" subtitle={`API v2, today since 06:00 UTC · ${rows.length.toLocaleString('en-US')} lines`}>
      <Stack gap="md">
        <SegmentedGroup label="Log level" options={LEVELS} value={level} onChange={(key) => isLevel(key) && setLevel(key)} />
        <VirtualList label="Request log lines" rows={rows} height="22rem" rowHeight={narrow ? NARROW_ROW_HEIGHT : ROW_HEIGHT} value={selected} onChange={setSelected} empty="No lines at this level today" />
        <Text size="sm" ink="secondary">
          {picked === undefined ? 'Pick a line to see its level and request id.' : `${picked.detail ?? ''} ${picked.label} · ${picked.description ?? ''} · request ${picked.key}`}
        </Text>
      </Stack>
    </Card>
  )
}
