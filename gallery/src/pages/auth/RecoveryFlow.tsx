import { Button, CodeField, PasswordField, Result, Stack, Text, TextButton, TextField, useNotifications } from '@amset-ui/react'
import { useState, type FormEvent, type ReactNode } from 'react'

import { CODE_LENGTH, SAMPLE_EMAIL } from '../../data/auth'
import { emailError, passwordError } from './rules'

type Stage = 'email' | 'code' | 'password' | 'done'

interface RecoveryFlowProps {
  /** Back to the sign-in form. */
  readonly onDone: () => void
}

/** Forgot password: email, then the 6-digit code, then a new password. Any complete code is accepted. */
export function RecoveryFlow({ onDone }: RecoveryFlowProps): ReactNode {
  const [stage, setStage] = useState<Stage>('email')
  const [email, setEmail] = useState(SAMPLE_EMAIL)
  if (stage === 'email') return <EmailStage email={email} onEmail={setEmail} onSent={() => setStage('code')} />
  if (stage === 'code') return <CodeStage email={email} onBack={() => setStage('email')} onValid={() => setStage('password')} />
  if (stage === 'password') return <PasswordStage onSaved={() => setStage('done')} />
  return (
    <Result
      tone="success"
      title="Password changed"
      description="Use your new password the next time you sign in. We signed you out on your other devices."
      action={<Button onPress={onDone}>Back to sign in</Button>}
    />
  )
}

interface EmailStageProps {
  readonly email: string
  readonly onEmail: (email: string) => void
  readonly onSent: () => void
}

function EmailStage({ email, onEmail, onSent }: EmailStageProps): ReactNode {
  const [error, setError] = useState<string | undefined>(undefined)
  const submit = (event: FormEvent<HTMLFormElement>): void => {
    event.preventDefault()
    const found = emailError(email)
    setError(found)
    if (found === undefined) onSent()
  }
  return (
    <form onSubmit={submit} noValidate>
      <Stack gap="md">
        <Text ink="secondary">Enter the email you sign in with and we will send you a {CODE_LENGTH}-digit code.</Text>
        <TextField label="Email" type="email" autoComplete="email" required value={email} onChange={onEmail} error={error} />
        <Button type="submit">Send code</Button>
      </Stack>
    </form>
  )
}

interface CodeStageProps {
  readonly email: string
  readonly onBack: () => void
  readonly onValid: () => void
}

function CodeStage({ email, onBack, onValid }: CodeStageProps): ReactNode {
  const notifications = useNotifications()
  const [code, setCode] = useState('')
  const [error, setError] = useState<string | undefined>(undefined)
  const submit = (event: FormEvent<HTMLFormElement>): void => {
    event.preventDefault()
    if (code.length === CODE_LENGTH) onValid()
    else setError(`Enter all ${CODE_LENGTH} digits.`)
  }
  const resend = (): void => {
    notifications.show({ title: 'New code sent', text: `Check ${email}.`, tone: 'info' })
  }
  return (
    <form onSubmit={submit} noValidate>
      <Stack gap="md">
        <Text ink="secondary">We sent a code to {email}. For this demo, any {CODE_LENGTH} digits work.</Text>
        <CodeField label="Verification code" long={CODE_LENGTH} kind="numeric" groups={[3, 3]} value={code} onChange={setCode} onComplete={onValid} error={error} autoFocus />
        <Stack direction="row" justify="between" align="center" wrap>
          <TextButton onPress={onBack}>Use another email</TextButton>
          <TextButton onPress={resend}>Send a new code</TextButton>
        </Stack>
        <Button type="submit">Verify</Button>
      </Stack>
    </form>
  )
}

function PasswordStage({ onSaved }: { readonly onSaved: () => void }): ReactNode {
  const [password, setPassword] = useState('')
  const [repeat, setRepeat] = useState('')
  const [errors, setErrors] = useState<Partial<Record<'password' | 'repeat', string>>>({})
  const submit = (event: FormEvent<HTMLFormElement>): void => {
    event.preventDefault()
    const found = { password: passwordError(password), repeat: repeat === password ? undefined : 'The passwords do not match.' }
    setErrors(found)
    if (found.password === undefined && found.repeat === undefined) onSaved()
  }
  return (
    <form onSubmit={submit} noValidate>
      <Stack gap="md">
        <PasswordField label="New password" newPassword showStrength rules="common" required value={password} onChange={setPassword} error={errors.password} />
        <PasswordField label="Repeat the new password" newPassword required value={repeat} onChange={setRepeat} error={errors.repeat} />
        <Button type="submit">Change password</Button>
      </Stack>
    </form>
  )
}
