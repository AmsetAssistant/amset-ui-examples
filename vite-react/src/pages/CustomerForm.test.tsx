import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { amsetWrapper } from '@amset-ui/react/testing'
import { describe, expect, it } from 'vitest'

import { CustomerForm } from './CustomerForm'

/** Renders the form inside the same provider the app uses, in English. */
function renderForm(): ReturnType<typeof userEvent.setup> {
  render(<CustomerForm />, { wrapper: amsetWrapper('en-US') })
  return userEvent.setup()
}

describe('CustomerForm', () => {
  it('shows the errors when the form is sent empty', async () => {
    const user = renderForm()

    await user.click(screen.getByRole('button', { name: 'Add customer' }))

    expect(screen.getByText('Enter a name.')).toBeInTheDocument()
    expect(screen.getByText('Enter an email address.')).toBeInTheDocument()
  })

  it('rejects an email address without a domain', async () => {
    const user = renderForm()

    await user.type(screen.getByRole('textbox', { name: /name/i }), 'Amelia Ward')
    await user.type(screen.getByRole('textbox', { name: /email/i }), 'amelia@')
    await user.click(screen.getByRole('button', { name: 'Add customer' }))

    expect(screen.getByText('This does not look like an email address.')).toBeInTheDocument()
    expect(screen.getByText('No customers yet')).toBeInTheDocument()
  })

  it('adds the customer to the list and clears the form', async () => {
    const user = renderForm()
    const name = screen.getByRole('textbox', { name: /name/i })

    await user.type(name, 'Amelia Ward')
    await user.type(screen.getByRole('textbox', { name: /email/i }), 'amelia@harborfoods.com')
    await user.click(screen.getByRole('checkbox', { name: 'Send them the newsletter' }))
    await user.click(screen.getByRole('button', { name: 'Add customer' }))

    expect(screen.getByText('Amelia Ward · amelia@harborfoods.com · newsletter')).toBeInTheDocument()
    expect(name).toHaveValue('')
  })
})
