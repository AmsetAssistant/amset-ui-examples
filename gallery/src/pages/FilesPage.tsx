import { useState, type ReactNode } from 'react'
import {
  FileManager,
  FolderIcon,
  PageHeader,
  useNotifications,
  type Crumb,
  type FileEntry,
  type TreeNode,
} from '@amset-ui/react'
import { INITIAL_FILES, ROOT_FOLDER, ROOT_LABEL, type StoredFile } from '../data/files'

const MAX_UPLOAD_BYTES = 50 * 1024 * 1024

/** Turns the special root key into the `parent` value used by the stored files. */
function parentOf(folder: string): string | null {
  return folder === ROOT_FOLDER ? null : folder
}

function buildTree(files: readonly StoredFile[], parent: string | null): readonly TreeNode[] {
  return files
    .filter((file) => file.kind === 'folder' && file.parent === parent)
    .map((folder) => ({
      key: folder.id,
      label: folder.name,
      icon: <FolderIcon />,
      children: buildTree(files, folder.id),
    }))
}

function buildPath(files: readonly StoredFile[], folder: string): readonly Crumb[] {
  const crumbs: Crumb[] = []
  let current = files.find((file) => file.id === folder)
  while (current) {
    crumbs.unshift({ key: current.id, label: current.name })
    const parent = current.parent
    current = files.find((file) => file.id === parent)
  }
  return [{ key: ROOT_FOLDER, label: ROOT_LABEL }, ...crumbs]
}

function newId(prefix: string): string {
  return `${prefix}-${crypto.randomUUID()}`
}

/** Everything the file manager can do, applied to a list kept in React state. */
function useFileStore() {
  const [files, setFiles] = useState<readonly StoredFile[]>(INITIAL_FILES)
  const [folder, setFolder] = useState(ROOT_FOLDER)

  const createFolder = (name: string): void => {
    const entry: StoredFile = { id: newId('folder'), name, kind: 'folder', parent: parentOf(folder), modified: new Date() }
    setFiles((all) => [...all, entry])
  }
  const rename = (id: string, name: string): void => {
    setFiles((all) => all.map((file) => (file.id === id ? { ...file, name, modified: new Date() } : file)))
  }
  const remove = (ids: readonly string[]): void => {
    setFiles((all) => all.filter((file) => !ids.includes(file.id)))
  }
  const move = (ids: readonly string[], target: string): void => {
    setFiles((all) => all.map((file) => (ids.includes(file.id) ? { ...file, parent: parentOf(target) } : file)))
  }
  const upload = (incoming: readonly File[]): void => {
    const added = incoming.map((file): StoredFile => ({
      id: newId('file'),
      name: file.name,
      kind: 'file',
      parent: parentOf(folder),
      size: file.size,
      mime: file.type,
      modified: new Date(),
    }))
    setFiles((all) => [...all, ...added])
  }

  return { files, folder, setFolder, createFolder, rename, remove, move, upload }
}

export default function FilesPage(): ReactNode {
  const store = useFileStore()
  const notifications = useNotifications()
  const entries: readonly FileEntry[] = store.files.filter((file) => file.parent === parentOf(store.folder))

  const openEntry = (entry: FileEntry): void => {
    if (entry.kind === 'folder') {
      store.setFolder(entry.id)
      return
    }
    notifications.show({ title: `Opening ${entry.name}`, text: 'In a real app this would show a preview or start a download.', tone: 'info' })
  }

  return (
    <>
      <PageHeader
        title="Files"
        description="A shared drive: folders on the left, upload by dropping files, rename, move by dragging and delete with confirmation."
      />
      <FileManager
        label="Team files"
        entries={entries}
        path={buildPath(store.files, store.folder)}
        tree={buildTree(store.files, null)}
        onNavigate={store.setFolder}
        onOpen={openEntry}
        onCreateFolder={store.createFolder}
        onRename={store.rename}
        onDelete={store.remove}
        onMove={store.move}
        onUpload={store.upload}
        onDownload={(entry) => notifications.show({ title: `Downloading ${entry.name}`, tone: 'success' })}
        maxSize={MAX_UPLOAD_BYTES}
        rejectDuplicates
        details
      />
    </>
  )
}
