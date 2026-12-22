import { Button, Result, Stack, Steps } from '@amset-ui/react'
import { useState, type FormEvent, type ReactNode } from 'react'

import { PLANS } from '../../data/auth'
import { AccountStep, CompanyStep, PlanStep, type StepProps } from './SignUpSteps'
import { DONE_STEP, INITIAL_SIGN_UP, SIGN_UP_STEPS, stepErrors, type SignUpData, type SignUpErrors } from './signUpData'

const STEP_BODIES = [AccountStep, CompanyStep, PlanStep] as const

/** Sign-up in four steps. "Next" checks only the step on screen; going back keeps everything typed. */
export function SignUpWizard(): ReactNode {
  const [step, setStep] = useState(0)
  const [data, setData] = useState<SignUpData>(INITIAL_SIGN_UP)
  const [errors, setErrors] = useState<SignUpErrors>({})

  const set: StepProps['set'] = (key) => (value) => setData((old) => ({ ...old, [key]: value }))
  const next = (event: FormEvent<HTMLFormElement>): void => {
    event.preventDefault()
    const found = stepErrors(step, data)
    setErrors(found)
    if (Object.keys(found).length === 0) setStep(step + 1)
  }
  const restart = (): void => {
    setData(INITIAL_SIGN_UP)
    setStep(0)
  }

  return (
    <Stack gap="lg">
      <Steps label="Create your account" steps={SIGN_UP_STEPS} current={step} numbered onPress={(_key, index) => index < step && setStep(index)} />
      {step === DONE_STEP ? (
        <Welcome data={data} onRestart={restart} />
      ) : (
        <form onSubmit={next} noValidate>
          <Stack gap="lg">
            <CurrentBody step={step} data={data} errors={errors} set={set} />
            <Stack direction="row" justify="between">
              <Button variant="outline" onPress={() => setStep(step - 1)} disabled={step === 0}>Back</Button>
              <Button type="submit">{step === DONE_STEP - 1 ? 'Create account' : 'Next'}</Button>
            </Stack>
          </Stack>
        </form>
      )}
    </Stack>
  )
}

function CurrentBody({ step, ...props }: StepProps & { readonly step: number }): ReactNode {
  const Body = STEP_BODIES[step]
  return Body === undefined ? null : <Body {...props} />
}

interface WelcomeProps {
  readonly data: SignUpData
  readonly onRestart: () => void
}

function Welcome({ data, onRestart }: WelcomeProps): ReactNode {
  const plan = PLANS.find((one) => one.key === data.plan)
  const trial = plan?.trialDays === undefined ? '' : ` Your ${plan.trialDays}-day trial starts today.`
  return (
    <Result
      tone="success"
      title={`Welcome to Northwind, ${data.name}`}
      description={`${data.company} is on the ${plan?.name ?? ''} plan.${trial} We sent a confirmation link to ${data.email}.`}
      action={<Button onPress={onRestart}>Start over</Button>}
    />
  )
}
