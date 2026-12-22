import { Button, Checkbox, PasswordField, Stack, TextButton, TextField, useNotifications } from '@amset-ui/react'
import { useEffect, useRef, useState, type FormEvent, type ReactNode } from 'react'

import { emailError, onlyErrors, passwordError } from './rules'

/** The fake round trip to a server: long enough to see the button spin. */
const SIGN_IN_DELAY_MS = 900

type SignInErrors = Partial<Record<'email' | 'password', string>>

interface SignInFormProps {
  /** Takes the visitor to the "Reset password" flow. */
  readonly onForgot: () => void
}

/** Email and password, checked on submit. Any valid pair "works": nothing leaves the browser. */
export function SignInForm({ onForgot }: SignInFormProps): ReactNode {
  const notifications = useNotifications()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [remember, setRemember] = useState(true)
  const [errors, setErrors] = useState<SignInErrors>({})
  const [busy, setBusy] = useState(false)
  const timer = useRef<number | undefined>(undefined)
  useEffect(() => () => window.clearTimeout(timer.current), [])

  const submit = (event: FormEvent<HTMLFormElement>): void => {
    event.preventDefault()
    const found = onlyErrors({ email: emailError(email), password: passwordError(password) })
    setErrors(found)
    if (Object.keys(found).length > 0) return
    setBusy(true)
    timer.current = window.setTimeout(() => {
      setBusy(false)
      const how = remember ? 'We will keep you signed in for 30 days.' : 'You will be signed out when you close the tab.'
      notifications.show({ title: `Welcome back, ${email}`, text: how, tone: 'success' })
    }, SIGN_IN_DELAY_MS)
  }

  return (
    <form onSubmit={submit} noValidate>
      <Stack gap="md">
        <TextField label="Email" type="email" autoComplete="email" required value={email} onChange={setEmail} error={errors.email} />
        <PasswordField label="Password" autoComplete="current-password" required value={password} onChange={setPassword} error={errors.password} />
        <Stack direction="row" justify="between" align="center" wrap>
          <Checkbox selected={remember} onChange={setRemember}>Remember me</Checkbox>
          <TextButton onPress={onForgot}>Forgot your password?</TextButton>
        </Stack>
        <Button type="submit" loading={busy}>Sign in</Button>
      </Stack>
    </form>
  )
}
