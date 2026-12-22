import { Button, Center, ContextMenu, FileTree, LoadingDots, ScrollArea, Stack, Text, Tree, VisuallyHidden, useNotifications, type TreeNode } from '@amset-ui/react'
import { useState, type ReactNode } from 'react'

import { FILE_CONTEXT_ACTIONS, OUTLINE, WORKSPACE_FILE_DETAILS, WORKSPACE_PATHS } from '../../data/workspace'
import { FilesFilter } from './FilesFilter'
import { fileName, type Workspace } from './useWorkspace'

/** The files whose name contains `query`, with the folders that hold them. */
function matchingPaths(query: string): readonly string[] {
  const needle = query.trim().toLowerCase()
  if (needle === '') return WORKSPACE_PATHS
  const files = WORKSPACE_PATHS.filter((path) => !path.endsWith('/') && fileName(path).toLowerCase().includes(needle))
  return WORKSPACE_PATHS.filter((path) => files.includes(path) || files.some((file) => path.endsWith('/') && file.startsWith(path)))
}

/** The files of the workspace. Right-click (or Shift+F10) a file for its actions. */
export function FilesPanel({ workspace }: { readonly workspace: Workspace }): ReactNode {
  const [query, setQuery] = useState('')
  const paths = matchingPaths(query)
  return (
    <Stack gap="xs" id="workspace-files">
      <FilesFilter value={query} onChange={setQuery} />
      <Text textStyle="caption" ink="secondary">{paths.length === 0 ? 'No file matches that name' : 'Right-click a file for more actions'}</Text>
      <ContextMenu label={`Actions for ${fileName(workspace.file)}`} actions={FILE_CONTEXT_ACTIONS} onSelect={workspace.run}>
        <ScrollArea maxHeight="20rem" fade label="Workspace files">
          <FileTree
            label="Northwind docs" paths={paths} details={WORKSPACE_FILE_DETAILS} size="sm" defaultOpenDepth={2}
            value={workspace.file} onSelect={(path, kind) => { if (kind === 'file') workspace.openFile(path) }}
          />
        </ScrollArea>
      </ContextMenu>
    </Stack>
  )
}

/** The label of a node anywhere in the outline. */
function outlineLabel(nodes: readonly TreeNode[], key: string): string | undefined {
  for (const node of nodes) {
    if (node.key === key) return node.label
    const inner = outlineLabel(node.children ?? [], key)
    if (inner !== undefined) return inner
  }
  return undefined
}

/** The headings of the open document, to jump between sections. */
export function OutlinePanel(): ReactNode {
  const notifications = useNotifications()
  const onChange = (key: string | null): void => {
    if (key !== null) notifications.show({ title: 'Jumped to section', text: outlineLabel(OUTLINE, key) ?? key, tone: 'info' })
  }
  return <Tree label="Document outline" branches={OUTLINE} size="sm" lines initialOpenKeys={['summary', 'financials']} selection="single" onChange={onChange} />
}

/** Comments arrive from the reviewers; there are none yet, so the panel waits with an empty state. */
export function CommentsPanel(): ReactNode {
  const [asked, setAsked] = useState(false)
  return (
    <Center minHeight="12rem" vertical>
      <Stack gap="sm" align="center">
        <VisuallyHidden as="h3">Comments</VisuallyHidden>
        <Text ink="secondary">No comments on this document yet.</Text>
        {asked
          ? <LoadingDots label="Waiting for Lucía Romero to review" visibleLabel />
          : <Button size="sm" variant="soft" onPress={() => setAsked(true)}>Ask Lucía for a review</Button>}
      </Stack>
    </Center>
  )
}
