import { Card, PageHeader, SegmentedGroup, Stack } from '@amset-ui/react'
import { useState, type CSSProperties, type ReactNode } from 'react'

import { RecoveryFlow } from './auth/RecoveryFlow'
import { SignInForm } from './auth/SignInForm'
import { SignUpWizard } from './auth/SignUpWizard'

type Mode = 'sign-in' | 'sign-up' | 'recover'

const MODES = [
  { key: 'sign-in', label: 'Sign in' },
  { key: 'sign-up', label: 'Sign up' },
  { key: 'recover', label: 'Forgot password' },
] as const satisfies readonly { readonly key: Mode; readonly label: string }[]

const CARD_TEXT: Readonly<Record<Mode, { readonly title: string; readonly subtitle: string }>> = {
  'sign-in': { title: 'Welcome back', subtitle: 'Sign in to manage orders, customers and invoices.' },
  'sign-up': { title: 'Create your Northwind account', subtitle: 'Three short steps. No card needed for the trial.' },
  recover: { title: 'Reset your password', subtitle: 'We will email you a one-time code.' },
}

/** Wide enough for the plan comparison, narrow enough to read like a sign-in screen. */
/** A centred column; on a tall screen the card sits in the middle instead of leaving the bottom half empty. */
const COLUMN: CSSProperties = { width: '100%', maxWidth: '52rem', marginInline: 'auto', minBlockSize: 'calc(100dvh - 22rem)' }

function isMode(key: string): key is Mode {
  return MODES.some((mode) => mode.key === key)
}

/** Sign in, sign up and password recovery: three flows, validated in the browser, sent nowhere. */
export default function AuthPage(): ReactNode {
  const [mode, setMode] = useState<Mode>('sign-in')
  const text = CARD_TEXT[mode]
  return (
    <Stack gap="lg">
      <PageHeader title="Sign in" description="Sign in, a four-step sign-up with plan choice, and password reset with a one-time code." />
      <Stack gap="md" justify="center" style={COLUMN}>
        <SegmentedGroup label="Choose a flow" options={MODES} value={mode} onChange={(key) => isMode(key) && setMode(key)} fullWidth />
        <Card title={text.title} subtitle={text.subtitle}>
          {mode === 'sign-in' && <SignInForm onForgot={() => setMode('recover')} />}
          {mode === 'sign-up' && <SignUpWizard />}
          {mode === 'recover' && <RecoveryFlow onDone={() => setMode('sign-in')} />}
        </Card>
      </Stack>
    </Stack>
  )
}
