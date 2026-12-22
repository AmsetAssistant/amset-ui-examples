import {
  BookmarkIcon, Card, FindBar, RichTextToolbar, SelectionToolbar, Stack, Text, TextArea, useNotifications,
  type RichTextCommand, type RichTextFormat, type SelectionAction,
} from '@amset-ui/react'
import { useState, type ReactNode } from 'react'

import { DOCUMENT_QUOTE, DOCUMENT_TEXT } from '../../data/workspace'
import type { Workspace } from './useWorkspace'

/** Every place where `needle` appears in `text`, ignoring case. */
function countMatches(text: string, needle: string): number {
  const query = needle.trim().toLowerCase()
  if (query === '') return 0
  return text.toLowerCase().split(query).length - 1
}

function toggled(active: readonly RichTextFormat[], format: RichTextFormat): readonly RichTextFormat[] {
  return active.includes(format) ? active.filter((item) => item !== format) : [...active, format]
}

function useFormatting(onCommand: (key: string) => void): { readonly active: readonly RichTextFormat[]; readonly apply: (command: RichTextCommand) => void } {
  const [active, setActive] = useState<readonly RichTextFormat[]>(['heading2'])
  const apply = (command: RichTextCommand): void => {
    if (command === 'undo' || command === 'redo') onCommand(command)
    else if (command === 'clearFormatting') setActive([])
    else setActive(toggled(active, command))
  }
  return { active, apply }
}

function DocumentFind({ text, onClose }: { readonly text: string; readonly onClose: () => void }): ReactNode {
  const [query, setQuery] = useState('Iberia')
  const [current, setCurrent] = useState(1)
  const count = countMatches(text, query)
  const step = (delta: number): void => setCurrent(count === 0 ? 0 : ((current - 1 + delta + count) % count) + 1)
  return (
    <FindBar
      label="Find in the document" value={query} autoFocus count={count} current={Math.min(current, count)}
      onChange={(value) => { setQuery(value); setCurrent(1) }} onNext={() => step(1)} onPrevious={() => step(-1)} onClose={onClose}
    />
  )
}

function QuoteCard(): ReactNode {
  const notifications = useNotifications()
  const actions: readonly SelectionAction[] = [
    { key: 'highlight', label: 'Add to highlights', icon: <BookmarkIcon />, onSelect: (text) => notifications.show({ title: 'Added to highlights', text, tone: 'success' }) },
  ]
  return (
    <Card variant="outline">
      <Text textStyle="caption" ink="secondary">Select any words of this excerpt to quote or highlight them</Text>
      <SelectionToolbar actions={actions} onQuote={(text) => notifications.show({ title: 'Quoted in a comment', text, tone: 'info' })}>
        <Text>{DOCUMENT_QUOTE}</Text>
      </SelectionToolbar>
    </Card>
  )
}

/** The document itself: formatting bar, find bar, the text, and an excerpt with selection actions. */
export function WorkspaceEditor({ workspace }: { readonly workspace: Workspace }): ReactNode {
  const [text, setText] = useState(DOCUMENT_TEXT)
  const formatting = useFormatting(workspace.run)
  return (
    <Stack gap="sm" id="workspace-editor">
      <RichTextToolbar label="Format the board report" size="sm" variant="outline" state={{ active: formatting.active }} onCommand={formatting.apply} />
      {workspace.findOpen && <DocumentFind text={text} onClose={() => workspace.setFindOpen(false)} />}
      <TextArea label="Q4 board report" hiddenLabel value={text} onChange={setText} rows={8} resize="none" />
      <QuoteCard />
    </Stack>
  )
}
