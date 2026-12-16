import { emailError, onlyErrors, passwordError, requiredError } from './rules'

export interface SignUpData {
  readonly name: string
  readonly email: string
  readonly password: string
  readonly company: string
  readonly size: string
  readonly kind: string
  readonly plan: string
  readonly interval: string
}

export type SignUpErrors = Partial<Record<keyof SignUpData, string>>

export const INITIAL_SIGN_UP: SignUpData = {
  name: '',
  email: '',
  password: '',
  company: '',
  size: '2-10',
  kind: 'shop',
  plan: 'team',
  interval: 'monthly',
}

export const SIGN_UP_STEPS = [
  { key: 'account', title: 'Account', description: 'Who you are' },
  { key: 'company', title: 'Company', description: 'What you do' },
  { key: 'plan', title: 'Plan', description: 'Pick one, change it later' },
  { key: 'done', title: 'Done' },
] as const

/** Index of the last step: the "done" screen, with no form of its own. */
export const DONE_STEP = SIGN_UP_STEPS.length - 1

const ACCOUNT_STEP = 0
const COMPANY_STEP = 1

/** The errors of ONE step, so "Next" only checks what is on screen. */
export function stepErrors(step: number, data: SignUpData): SignUpErrors {
  if (step === ACCOUNT_STEP) {
    return onlyErrors({
      name: requiredError(data.name, 'Enter your name.'),
      email: emailError(data.email),
      password: passwordError(data.password),
    })
  }
  if (step === COMPANY_STEP) return onlyErrors({ company: requiredError(data.company, 'Enter the name of your company.') })
  return {}
}
