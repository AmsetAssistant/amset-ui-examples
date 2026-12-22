import { createCommandPaletteStore, useNotifications, type CommandPaletteStore } from '@amset-ui/react'
import { useState } from 'react'

import { DEFAULT_FILE } from '../../data/workspace'

export interface Workspace {
  readonly file: string
  readonly openFile: (path: string) => void
  readonly findOpen: boolean
  readonly setFindOpen: (open: boolean) => void
  readonly propertiesOpen: boolean
  readonly setPropertiesOpen: (open: boolean) => void
  readonly renameOpen: boolean
  readonly setRenameOpen: (open: boolean) => void
  readonly tourOpen: boolean
  readonly setTourOpen: (open: boolean) => void
  readonly quickActions: boolean
  readonly palette: CommandPaletteStore
  /** Runs a command by its key, wherever it came from: the menubar, the palette, a context menu, the speed dial. */
  readonly run: (key: string) => void
}

/** The name of a file without its folders: `Board/Q4 board report.md` gives `Q4 board report.md`. */
export function fileName(path: string): string {
  return path.split('/').filter(Boolean).at(-1) ?? path
}

const SIMPLE_MESSAGES: Readonly<Record<string, string>> = {
  new: 'New document "Untitled" created in Board',
  undo: 'Undid the last change',
  redo: 'Redid the change',
  'export-pdf': 'Exporting as PDF…',
  'export-docx': 'Exporting as Word…',
  'export-md': 'Exporting as Markdown…',
  duplicate: 'Document duplicated',
  history: 'Version history: 14 versions since Nov 2',
  delete: 'Moved to the trash. You can restore it for 30 days.',
}

/** The workspace state shared by every panel, and the one place where commands are carried out. */
export function useWorkspace(): Workspace {
  const notifications = useNotifications()
  const [file, setFile] = useState(DEFAULT_FILE)
  const [findOpen, setFindOpen] = useState(false)
  const [propertiesOpen, setPropertiesOpen] = useState(false)
  const [renameOpen, setRenameOpen] = useState(false)
  const [tourOpen, setTourOpen] = useState(false)
  const [quickActions, setQuickActions] = useState(false)
  const [palette] = useState(createCommandPaletteStore)

  const toggles: Readonly<Record<string, () => void>> = {
    find: () => setFindOpen(true),
    properties: () => setPropertiesOpen(true),
    rename: () => setRenameOpen(true),
    tour: () => setTourOpen(true),
    palette: () => palette.open(),
    'quick-actions': () => setQuickActions(!quickActions),
  }
  const run = (key: string): void => {
    const toggle = toggles[key]
    if (toggle !== undefined) {
      toggle()
      return
    }
    notifications.show({ title: SIMPLE_MESSAGES[key] ?? `Opened ${fileName(file)}`, tone: key === 'delete' ? 'warning' : 'info' })
  }
  return { file, openFile: setFile, findOpen, setFindOpen, propertiesOpen, setPropertiesOpen, renameOpen, setRenameOpen, tourOpen, setTourOpen, quickActions, palette, run }
}
