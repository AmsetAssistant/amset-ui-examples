import {
  Button, CommandIcon, CommandPalette, CompassIcon, FilePlusIcon, PrinterIcon, ZapIcon, Container, DataList, Dialog, DialogBody, DialogFooter, DialogHeader, EyeOffIcon, FloatingButton,
  FloatingGroup, FloatingWindow, InfoIcon, OverlayCloseButton, PencilIcon, SearchIcon, SpeedDial, Text, TextField, Tour, useNotifications,
  type CommandGroup, type DataListItem, type SpeedDialAction, type TourStep,
} from '@amset-ui/react'
import { useState, type ReactNode } from 'react'

import { WORKSPACE_FILE_DETAILS } from '../../data/workspace'
import { fileName, type Workspace } from './useWorkspace'

const PALETTE_GROUPS: readonly CommandGroup[] = [
  {
    key: 'document',
    title: 'Document',
    commands: [
      { key: 'find', label: 'Find in document', icon: <SearchIcon />, shortcut: 'Ctrl+F' },
      { key: 'rename', label: 'Rename document', icon: <PencilIcon />, aliases: ['title'] },
      { key: 'properties', label: 'Show properties', icon: <InfoIcon /> },
      { key: 'export-pdf', label: 'Export as PDF', icon: <PrinterIcon />, description: 'A4, with the board cover page' },
    ],
  },
  {
    key: 'workspace',
    title: 'Workspace',
    commands: [
      { key: 'new', label: 'New document', icon: <FilePlusIcon />, shortcut: 'Ctrl+N' },
      { key: 'quick-actions', label: 'Show or hide quick actions', icon: <ZapIcon /> },
      { key: 'tour', label: 'Take the tour', icon: <CompassIcon />, aliases: ['help', 'guide'] },
    ],
  },
]

const TOUR_STEPS: readonly TourStep[] = [
  { key: 'menus', target: '#workspace-menubar', title: 'Menus', content: 'File, Edit and View work like on the desktop. Use the arrow keys to move between them.' },
  { key: 'toolbar', target: '#workspace-toolbar', title: 'Toolbar', content: 'Undo, zoom, jump to a page and export. It stays at the top while you scroll.' },
  { key: 'files', target: '#workspace-files', title: 'Files', content: 'Pick a document here. Right-click a file to rename it, see its properties or delete it.' },
  { key: 'editor', target: '#workspace-editor', title: 'The document', content: 'Format with the bar above the text. Select words in the excerpt to quote them.' },
  { key: 'sections', target: '#workspace-sections', title: 'Sections', content: 'Drag sections to reorder the report and follow their review on the board.' },
]

/** The command palette (Ctrl/Cmd+K) and the guided tour. */
export function WorkspaceHelpers({ workspace }: { readonly workspace: Workspace }): ReactNode {
  const notifications = useNotifications()
  return (
    <>
      <CommandPalette store={workspace.palette} shortcut="k" groups={PALETTE_GROUPS} onSelect={workspace.run} title="Workspace commands" placeholder="Type a command or search…" />
      <Tour
        open={workspace.tourOpen} steps={TOUR_STEPS} onClose={() => workspace.setTourOpen(false)}
        onFinish={() => notifications.show({ title: 'Tour finished', text: 'Reopen it from View > Take the tour.', tone: 'success' })}
      />
    </>
  )
}

/** A movable window with the details of the open file. */
export function PropertiesWindow({ workspace }: { readonly workspace: Workspace }): ReactNode {
  const data: readonly DataListItem[] = [
    { label: 'Name', value: fileName(workspace.file) },
    { label: 'Folder', value: workspace.file.split('/').slice(0, -1).join('/') || 'Workspace' },
    { label: 'Size', value: WORKSPACE_FILE_DETAILS[workspace.file] ?? '—' },
    { label: 'Owner', value: 'Lucía Romero' },
    { label: 'Shared with', value: 'Board, Finance' },
  ]
  return (
    <FloatingWindow
      open={workspace.propertiesOpen} onClose={() => workspace.setPropertiesOpen(false)} title="Properties"
      initialPosition={{ x: 1000, y: 140 }} initialSize={{ width: 320, height: 400 }} resizable minimizable
    >
      <DataList data={data} size="sm" dividers />
    </FloatingWindow>
  )
}

/** Renaming the open document, in a composed dialog. */
export function RenameDialog({ workspace }: { readonly workspace: Workspace }): ReactNode {
  const notifications = useNotifications()
  const [name, setName] = useState(fileName(workspace.file))
  const close = (): void => workspace.setRenameOpen(false)
  const save = (): void => {
    notifications.show({ title: `Renamed to ${name}`, tone: 'success' })
    close()
  }
  return (
    <Dialog composed title="Rename document" open={workspace.renameOpen} onOpenChange={workspace.setRenameOpen} withCloseButton={false} size="sm">
      <DialogHeader><OverlayCloseButton label="Close the rename dialog" onPress={close} /></DialogHeader>
      <DialogBody>
        <Container width="sm">
          <TextField label="New name" value={name} onChange={setName} hint="Links to this document keep working." />
        </Container>
      </DialogBody>
      <DialogFooter start={<Text textStyle="caption" ink="secondary">Visible to the Board group</Text>}>
        <Button variant="ghost" onPress={close}>Cancel</Button>
        <Button disabled={name.trim() === ''} onPress={save}>Rename</Button>
      </DialogFooter>
    </Dialog>
  )
}

/** Floating shortcuts in the corners. Off until asked for (header switch or View > Quick actions), and they hide again from here. */
export function QuickActions({ workspace }: { readonly workspace: Workspace }): ReactNode {
  if (!workspace.quickActions) return null
  const create: readonly SpeedDialAction[] = [
    { key: 'new', label: 'New document', icon: <FilePlusIcon />, onPress: () => workspace.run('new') },
    { key: 'find', label: 'Find in document', icon: <SearchIcon />, onPress: () => workspace.run('find') },
    { key: 'rename', label: 'Rename', icon: <PencilIcon />, onPress: () => workspace.run('rename') },
  ]
  return (
    <>
      <SpeedDial label="Create" actions={create} corner="end-bottom" />
      <FloatingGroup corner="start-bottom">
        <FloatingButton icon={<CommandIcon />} label="Open the command palette" onPress={() => workspace.palette.open()} size="sm" />
        <FloatingButton icon={<EyeOffIcon />} label="Hide quick actions" onPress={() => workspace.run('quick-actions')} size="sm" tone="neutral" />
      </FloatingGroup>
    </>
  )
}
