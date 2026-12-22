import {
  Alert,
  Card,
  EmojiPanel,
  Grid,
  GridItem,
  SignatureField,
  signatureDone,
  Stack,
  Text,
  TextField,
  useNotifications,
  Wizard,
  type Signature,
  type WizardStep,
} from '@amset-ui/react'
import { useState, type ReactNode } from 'react'

import { SubmittedResult } from './SubmittedResult'

interface Onboarding {
  readonly workspace: string
  readonly emoji: string
  readonly signature: Signature | null
}

const START: Onboarding = { workspace: 'Northwind Traders', emoji: '🚚', signature: null }

const TERMS = 'By signing you accept the Northwind Business terms of service and the data processing agreement (GDPR art. 28).'

/** Set up a new workspace in three steps; the last one is signing the terms. */
export function OnboardingWizard(): ReactNode {
  const notifications = useNotifications()
  const [data, setData] = useState<Onboarding>(START)
  const [problem, setProblem] = useState<string | null>(null)
  const [sent, setSent] = useState<unknown>(null)
  const set = <K extends keyof Onboarding>(key: K) => (value: Onboarding[K]): void => setData((old) => ({ ...old, [key]: value }))
  const check = (ok: boolean, message: string): boolean => {
    setProblem(ok ? null : message)
    return ok
  }
  const steps: readonly WizardStep[] = [
    { key: 'workspace', title: 'Workspace', content: <TextField label="Workspace name" required value={data.workspace} onChange={set('workspace')} />, onExit: () => check(data.workspace.trim() !== '', 'Give the workspace a name.') },
    { key: 'emoji', title: 'Team emoji', skippable: true, content: <EmojiStep emoji={data.emoji} onSelect={set('emoji')} /> },
    { key: 'terms', title: 'Accept terms', content: <TermsStep signature={data.signature} onChange={set('signature')} />, onExit: () => check(signatureDone(data.signature), 'Sign to accept the terms.') },
  ]
  const finish = (): void => {
    setSent({ workspace: data.workspace, emoji: data.emoji, signedAs: data.signature?.name ?? 'drawn signature', signed: signatureDone(data.signature) })
    notifications.show({ title: 'Workspace ready', text: `${data.emoji} ${data.workspace}`, tone: 'success' })
  }
  return (
    <Grid fixed columns={12} gap="lg" align="start">
      <GridItem span={{ base: 12, xl: 8 }}>
        <Card title="Workspace onboarding" subtitle="What a new customer sees after paying">
          <Stack gap="md">
            {problem !== null && <Alert tone="error">{problem}</Alert>}
            <Wizard label="Workspace onboarding" steps={steps} onFinish={finish} completedTitle="All set" completedContent={<Text>{`${data.emoji} ${data.workspace} is ready. We emailed you a copy of the signed terms.`}</Text>} />
          </Stack>
        </Card>
      </GridItem>
      <GridItem span={{ base: 12, xl: 4 }}>
        <SubmittedResult title="Onboarding" value={sent} />
      </GridItem>
    </Grid>
  )
}

function EmojiStep({ emoji, onSelect }: { readonly emoji: string; readonly onSelect: (emoji: string) => void }): ReactNode {
  return (
    <Stack gap="sm">
      <Text>{`It shows next to your workspace name. Current: ${emoji}`}</Text>
      <EmojiPanel label="Team emoji" onSelect={(chosen) => onSelect(chosen)} />
    </Stack>
  )
}

function TermsStep({ signature, onChange }: { readonly signature: Signature | null; readonly onChange: (signature: Signature | null) => void }): ReactNode {
  return (
    <Stack gap="sm">
      <Text>{TERMS}</Text>
      <SignatureField label="Signature" value={signature} onChange={onChange} height={160} />
    </Stack>
  )
}
