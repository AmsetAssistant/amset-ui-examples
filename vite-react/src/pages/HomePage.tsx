import { Card, Code, List, PageHeader, Stack } from '@amset-ui/react'
import type { ReactNode } from 'react'

const NEXT_STEPS = [
  {
    key: 'theme',
    content: (
      <>
        Set your brand colour in <Code>amset-ui.config.js</Code> and generate the theme with <Code>npm run theme</Code>.
      </>
    ),
  },
  {
    key: 'customers',
    content: (
      <>
        Open <Code>Customers</Code> in the menu: a small form built with <Code>TextField</Code>, <Code>Checkbox</Code> and{' '}
        <Code>Button</Code>.
      </>
    ),
  },
  {
    key: 'session',
    content: (
      <>
        Open <Code>Account</Code>: a private page. Sign in with the demo account; the session lives in a{' '}
        <Code>zustand</Code> store and the form uses <Code>@amset-ui/react/form</Code> with a <Code>zod</Code> schema.
      </>
    ),
  },
  {
    key: 'doctor',
    content: (
      <>
        Check that everything is still in place with <Code>npx amset-ui doctor</Code>.
      </>
    ),
  },
]

/** The home page. It arrives in its own file, like every page (see routes.ts). */
export default function HomePage(): ReactNode {
  return (
    <Stack gap="lg">
      <PageHeader title="Home" description="Your app already has the library, the theme and the app shell in place." />
      <Card title="Next steps">
        <List items={NEXT_STEPS} marker="number" label="Next steps" />
      </Card>
    </Stack>
  )
}
