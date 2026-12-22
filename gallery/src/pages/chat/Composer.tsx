import { Attachment, ModelSelector, PromptInput, Stack, type ModelSelection } from '@amset-ui/react'
import { useState, type ReactNode } from 'react'

import { MODEL_PROVIDERS } from '../../data/chat'

const MAX_FILES = 4
const MAX_FILE_BYTES = 10_000_000

interface PickedFile {
  readonly name: string
  readonly size: number
  readonly type: string
}

interface ComposerProps {
  readonly busy: boolean
  readonly onSend: (text: string, files: readonly string[]) => void
  readonly onStop: () => void
}

/** The prompt box: text, attached files (kept only in memory) and the model picker. */
export function Composer({ busy, onSend, onStop }: ComposerProps): ReactNode {
  const [text, setText] = useState('')
  const [files, setFiles] = useState<readonly PickedFile[]>([])
  const [model, setModel] = useState<ModelSelection>({ provider: 'northwind', model: 'nw-pro' })

  const addFiles = (picked: readonly File[]): void => {
    setFiles((old) => [...old, ...picked.map((file) => ({ name: file.name, size: file.size, type: file.type }))])
  }
  const submit = (value: string): void => {
    onSend(value, files.map((file) => file.name))
    setText('')
    setFiles([])
  }

  return (
    <PromptInput
      label="Message Atlas"
      placeholder="Ask about sales, stock or customers…"
      value={text}
      onChange={setText}
      onSubmit={submit}
      busy={busy}
      onStop={onStop}
      onFiles={addFiles}
      maxFiles={MAX_FILES}
      fileCount={files.length}
      maxFileSize={MAX_FILE_BYTES}
      attachments={files.length === 0 ? undefined : (
        <Stack direction="row" gap="sm" wrap>
          {files.map((file) => (
            <Attachment
              key={file.name}
              name={file.name}
              size={file.size}
              mimeType={file.type}
              layout="inline"
              onRemove={() => setFiles((old) => old.filter((other) => other.name !== file.name))}
            />
          ))}
        </Stack>
      )}
      toolbar={<ModelSelector providers={MODEL_PROVIDERS} value={model} onChange={setModel} searchable />}
    />
  )
}
