import { DockLayout, createDockLayout, useNotifications, type DockPanel } from '@amset-ui/react'
import type { ReactNode } from 'react'

import { WorkspaceEditor } from './WorkspaceEditor'
import { CommentsPanel, FilesPanel, OutlinePanel } from './WorkspaceSidePanels'
import type { Workspace } from './useWorkspace'

const INITIAL_LAYOUT = createDockLayout({ left: ['files', 'outline'], center: ['document'], right: ['comments'] })

/** The docked workspace: files and outline on the left, the document in the middle, comments on the right. */
export function WorkspaceDock({ workspace }: { readonly workspace: Workspace }): ReactNode {
  const notifications = useNotifications()
  const panels: readonly DockPanel[] = [
    { key: 'files', title: 'Files', content: <FilesPanel workspace={workspace} />, home: 'left' },
    { key: 'outline', title: 'Outline', content: <OutlinePanel />, home: 'left', closable: true },
    { key: 'document', title: 'Q4 board report', content: <WorkspaceEditor workspace={workspace} />, home: 'center' },
    { key: 'comments', title: 'Comments', content: <CommentsPanel />, home: 'right', closable: true },
  ]
  return (
    <DockLayout
      label="Board report workspace" panels={panels} defaultLayout={INITIAL_LAYOUT}
      onClose={(key) => notifications.show({ title: `Closed the ${key} panel`, text: 'Reopen it from the panel menu.', tone: 'info' })}
    />
  )
}
