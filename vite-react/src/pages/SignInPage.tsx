import { Alert, Card, Center, Code, PageHeader, Stack } from '@amset-ui/react'
import { Form, FormPasswordField, FormTextField, SubmitButton, type SubmitResponse } from '@amset-ui/react/form'
import type { ReactNode } from 'react'
import { z } from 'zod'

import { navigate } from '../router'
import { DEMO_ACCOUNT, InvalidCredentialsError } from '../session/api'
import { useSession } from '../session/store'
import { safeReturnPath } from '../session/returnPath'

/** The same schema would validate the request on the server. */
const SIGN_IN_SCHEMA = z.object({
  email: z.email('This does not look like an email address.'),
  password: z.string('Enter your password.').min(1, 'Enter your password.'),
})

type SignInValues = z.infer<typeof SIGN_IN_SCHEMA>

/**
 * `Form` (from `@amset-ui/react/form`, on top of react-hook-form) validates with the
 * schema, moves the focus to the first wrong field and blocks double submits;
 * `SubmitButton` spins on its own while `onSubmit` runs.
 */
export default function SignInPage(): ReactNode {
  const signIn = useSession((state) => state.signIn)

  async function submit(values: SignInValues): Promise<SubmitResponse | undefined> {
    try {
      await signIn(values.email, values.password)
    } catch (error: unknown) {
      if (error instanceof InvalidCredentialsError) return { error: error.message }
      throw error
    }
    navigate(safeReturnPath(window.location.search))
    return undefined
  }

  return (
    <Center>
      <Stack gap="lg">
        <PageHeader title="Sign in" description="The account page is private: sign in to open it." />
        <Alert tone="info" title="Demo account">
          Email <Code>{DEMO_ACCOUNT.email}</Code> and password <Code>{DEMO_ACCOUNT.password}</Code>.
        </Alert>
        <Card>
          <Form<SignInValues> schema={SIGN_IN_SCHEMA} onSubmit={submit} summary>
            <Stack gap="md">
              <FormTextField<SignInValues> name="email" label="Email" type="email" autoComplete="email" required />
              <FormPasswordField<SignInValues> name="password" label="Password" autoComplete="current-password" required />
              <SubmitButton>Sign in</SubmitButton>
            </Stack>
          </Form>
        </Card>
      </Stack>
    </Center>
  )
}
