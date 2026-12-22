import {
  ActionMenu, BarGroup, BarSeparator, Button, ButtonGroup, ButtonGroupSeparator, ButtonGroupText, Dropdown,
  HelpCircleIcon, IconButton, IconButtonLink, MenuItem, Redo2Icon, Spacer, SplitButton, Stack, Toolbar, Undo2Icon,
  ZoomInIcon, ZoomOutIcon, type MenuAction,
} from '@amset-ui/react'
import { useState, type ReactNode } from 'react'

import { EXPORT_ACTIONS, MORE_ACTIONS } from '../../data/workspace'
import { SaveStatus } from './SaveStatus'

const ZOOM_STEP = 10
const ZOOM_MIN = 50
const ZOOM_MAX = 200
const ZOOM_DEFAULT = 100

const HELP_LINKS: readonly MenuAction[] = [
  { key: 'story', label: 'How Northwind cut invoicing time', description: 'The story behind this workspace', href: '/article' },
  { key: 'files', label: 'Shared files', description: 'Everything your team uploaded', href: '/files' },
]

function ZoomGroup(): ReactNode {
  const [zoom, setZoom] = useState(ZOOM_DEFAULT)
  return (
    <ButtonGroup label="Zoom" size="sm" variant="outline">
      <IconButton aria-label="Zoom out" disabled={zoom <= ZOOM_MIN} onPress={() => setZoom(zoom - ZOOM_STEP)}><ZoomOutIcon /></IconButton>
      <ButtonGroupText>{`${String(zoom)}%`}</ButtonGroupText>
      <IconButton aria-label="Zoom in" disabled={zoom >= ZOOM_MAX} onPress={() => setZoom(zoom + ZOOM_STEP)}><ZoomInIcon /></IconButton>
      <ButtonGroupSeparator />
      <Button onPress={() => setZoom(ZOOM_DEFAULT)}>Fit</Button>
    </ButtonGroup>
  )
}

/** The editor's toolbar: history, zoom, save state, help, export and more. */
export function WorkspaceToolbar({ onCommand }: { readonly onCommand: (key: string) => void }): ReactNode {
  return (
    <Toolbar label="Document tools" variant="outline" id="workspace-toolbar">
      <BarGroup label="History">
        <ButtonGroup label="Undo and redo" size="sm" variant="ghost">
          <IconButton aria-label="Undo" onPress={() => onCommand('undo')}><Undo2Icon /></IconButton>
          <IconButton aria-label="Redo" onPress={() => onCommand('redo')}><Redo2Icon /></IconButton>
        </ButtonGroup>
      </BarGroup>
      <BarSeparator />
      <BarGroup label="Zoom"><ZoomGroup /></BarGroup>
      <Spacer min="sm" />
      <Stack direction="row" gap="sm" align="center" wrap>
        <SaveStatus />
        <Dropdown title="Help" trigger={<Button size="sm" variant="ghost">Help</Button>} width="18rem">
          {HELP_LINKS.map((action) => <MenuItem key={action.key} action={action} />)}
        </Dropdown>
        <IconButtonLink href="/article" aria-label="Read the help article" size="sm"><HelpCircleIcon /></IconButtonLink>
        <SplitButton actions={EXPORT_ACTIONS} onSelect={onCommand} onPress={() => onCommand('export-pdf')} size="sm" menuLabel="More export formats">Export PDF</SplitButton>
        <ActionMenu label="More document actions" actions={MORE_ACTIONS} onSelect={onCommand} size="sm" />
      </Stack>
    </Toolbar>
  )
}
