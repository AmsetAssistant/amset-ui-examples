import { ArtifactPanel, Prose, useNotifications } from '@amset-ui/react'
import { useState, type ReactNode } from 'react'

import { EMAIL_DRAFT } from '../../data/chat'

const VERSIONS = [
  { key: 'v1', label: 'Version 1', detail: 'First draft' },
  { key: 'v2', label: 'Version 2', detail: 'Warmer tone' },
] as const

const PRICES = [
  { blend: 'House Espresso', now: '€21.40/kg', next: '€22.60/kg' },
  { blend: 'Single Origin', now: '€26.90/kg', next: '€28.50/kg' },
  { blend: 'Decaf', now: '€23.10/kg', next: '€24.50/kg' },
] as const

/** How the email will look. The panel switches between this and the Markdown source. */
function EmailPreview(): ReactNode {
  return (
    <Prose size="sm" className="email-preview">
      <h2>New wholesale prices from 1 January</h2>
      <p>Hi Sam,</p>
      <p>Green coffee prices rose 18% this quarter, so from <strong>1 January</strong> our wholesale prices go up by 6% on average:</p>
      <table>
        <thead><tr><th>Blend</th><th>Now</th><th>From 1 January</th></tr></thead>
        <tbody>
          {PRICES.map((row) => <tr key={row.blend}><td>{row.blend}</td><td>{row.now}</td><td>{row.next}</td></tr>)}
        </tbody>
      </table>
      <p>Orders placed before 31 December keep today’s prices.</p>
      <p>Warm regards,<br />Lena from Ember &amp; Oak</p>
    </Prose>
  )
}

interface EmailArtifactProps {
  readonly onClose: () => void
}

/** The artifact the assistant wrote, editable in place. Downloading only shows a notification. */
export function EmailArtifact({ onClose }: EmailArtifactProps): ReactNode {
  const notifications = useNotifications()
  const [code, setCode] = useState(EMAIL_DRAFT)
  const [version, setVersion] = useState('v2')
  return (
    <ArtifactPanel
      title="price-update-email.md"
      language="markdown"
      code={code}
      onCodeChange={setCode}
      preview={<EmailPreview />}
      defaultView="preview"
      versions={VERSIONS}
      version={version}
      onVersionChange={setVersion}
      onClose={onClose}
      onDownload={() => notifications.show({ title: 'Download ready', text: 'price-update-email.md', tone: 'success' })}
    />
  )
}
