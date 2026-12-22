import { BoardInner, Card, Grid, SortableList, SortableListInner, Stack, Text, Title, useNotifications, type SortableItem } from '@amset-ui/react'
import { useState, type ReactNode } from 'react'

import { APPENDICES, INITIAL_SECTIONS, REVIEW_BOARD } from '../../data/workspace'

/** Puts the sections in the order of `keys`. */
function inOrder(items: readonly SortableItem[], keys: readonly string[]): readonly SortableItem[] {
  return keys.flatMap((key) => items.filter((item) => item.key === key))
}

function SectionOrder(): ReactNode {
  const notifications = useNotifications()
  const [sections, setSections] = useState(INITIAL_SECTIONS)
  const onSort = (keys: readonly string[]): void => {
    const next = inOrder(sections, keys)
    setSections(next)
    notifications.show({ title: 'Sections reordered', text: next.map((item) => item.label).join(' → '), tone: 'success' })
  }
  return (
    <Stack gap="xs">
      <Title level={3}>Section order</Title>
      <Text textStyle="caption" ink="secondary">{`The report opens with ${sections[0]?.label ?? 'nothing'}.`}</Text>
      <SortableList label="Sections of the board report" items={sections} onSort={onSort} size="sm" />
    </Stack>
  )
}

/** Ordering the report: its sections and its appendices. */
export function WorkspaceSections(): ReactNode {
  return (
    <Grid columns={{ base: 1, md: 2 }} gap="md" id="workspace-sections">
      <Card><SectionOrder /></Card>
      <Card>
        <Stack gap="xs">
          <Title level={3}>Appendices</Title>
          <Text textStyle="caption" ink="secondary">Printed after the last section.</Text>
          <SortableListInner label="Appendices" initial={APPENDICES} />
        </Stack>
      </Card>
    </Grid>
  )
}

/** Where each section is in the review, as a small board that keeps its own state. */
export function ReviewBoard(): ReactNode {
  return (
    <Stack gap="xs">
      <Title level={3}>Review status</Title>
      <BoardInner label="Review status of the sections" initial={REVIEW_BOARD} />
    </Stack>
  )
}
