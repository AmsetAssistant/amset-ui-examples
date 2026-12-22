import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { amsetWrapper } from '@amset-ui/react/testing'
import { afterEach, describe, expect, it } from 'vitest'

import { DEMO_ACCOUNT } from '../session/api'
import { safeReturnPath, signInHref } from '../session/returnPath'
import { useSession } from '../session/store'
import SignInPage from './SignInPage'

function renderPage(): ReturnType<typeof userEvent.setup> {
  render(<SignInPage />, { wrapper: amsetWrapper('en-US') })
  return userEvent.setup()
}

afterEach(() => {
  useSession.getState().signOut()
  window.history.replaceState(null, '', '/')
})

describe('SignInPage', () => {
  it('asks for both fields before calling the server', async () => {
    const user = renderPage()

    await user.click(screen.getByRole('button', { name: 'Sign in' }))

    expect(await screen.findAllByText('This does not look like an email address.')).not.toHaveLength(0)
    expect(useSession.getState().user).toBeNull()
  })

  it('shows the server error when the password is wrong', async () => {
    const user = renderPage()

    await user.type(screen.getByRole('textbox', { name: /email/i }), DEMO_ACCOUNT.email)
    await user.type(screen.getByLabelText(/password/i, { selector: 'input' }), 'wrong')
    await user.click(screen.getByRole('button', { name: 'Sign in' }))

    expect(await screen.findByText('The email or the password is not right.')).toBeInTheDocument()
    expect(useSession.getState().user).toBeNull()
  })

  it('signs in, stores the session and goes back where it was asked', async () => {
    window.history.replaceState(null, '', signInHref('/account'))
    const user = renderPage()

    await user.type(screen.getByRole('textbox', { name: /email/i }), DEMO_ACCOUNT.email)
    await user.type(screen.getByLabelText(/password/i, { selector: 'input' }), DEMO_ACCOUNT.password)
    await user.click(screen.getByRole('button', { name: 'Sign in' }))

    await expect.poll(() => window.location.pathname).toBe('/account')
    expect(useSession.getState().user?.email).toBe(DEMO_ACCOUNT.email)
    expect(sessionStorage.getItem('example-session')).toContain(DEMO_ACCOUNT.email)
  })
})

describe('safeReturnPath', () => {
  it('keeps a path of this site', () => {
    expect(safeReturnPath('?next=/customers')).toBe('/customers')
  })

  it('refuses addresses of other sites', () => {
    expect(safeReturnPath('?next=//evil.example')).toBe('/account')
    expect(safeReturnPath('?next=https://evil.example')).toBe('/account')
    expect(safeReturnPath('')).toBe('/account')
  })
})
