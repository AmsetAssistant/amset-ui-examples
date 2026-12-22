import { Button, CookieBanner, CookieIcon, Stack, Text, useNotifications, type CookieDecision } from '@amset-ui/react'
import { useState, type ReactNode } from 'react'

import { COOKIE_CATEGORIES } from '../../data/article'

const DECISION_TEXT: Readonly<Record<CookieDecision, string>> = {
  accepted: 'You accepted all cookies',
  rejected: 'You rejected the optional cookies',
  custom: 'You chose your cookies one by one',
}

/**
 * The cookie notice. The choice lives only in React state, for this visit: answer it and it goes away;
 * "Cookie settings" brings it back.
 */
export function ArticleCookies(): ReactNode {
  const notifications = useNotifications()
  const [decision, setDecision] = useState<CookieDecision | null>(null)
  const [open, setOpen] = useState(true)
  const decide = (choice: CookieDecision): void => {
    setDecision(choice)
    setOpen(false)
    notifications.show({ title: 'Cookie preferences saved', text: `${DECISION_TEXT[choice]}. We will remember it until you close the tab.`, tone: 'success' })
  }
  return (
    <Stack direction="row" gap="sm" align="center" wrap>
      <Text textStyle="caption" ink="secondary">{decision === null ? 'You have not chosen your cookies yet.' : `${DECISION_TEXT[decision]}.`}</Text>
      <Button size="xs" variant="ghost" startIcon={<CookieIcon />} onPress={() => setOpen(true)}>Cookie settings</Button>
      <CookieBanner
        visible={open}
        position="bottom-end"
        layout="box"
        locale="en-US"
        title="Cookies on the Northwind help center"
        text="We use cookies to keep you signed in and, if you agree, to learn which articles help most."
        categories={COOKIE_CATEGORIES}
        link={{ text: 'Cookie policy', href: '#cookies' }}
        onDecide={decide}
      />
    </Stack>
  )
}
