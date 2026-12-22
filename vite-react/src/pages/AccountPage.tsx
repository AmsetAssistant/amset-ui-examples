import { Avatar, Button, Card, PageHeader, Stack, Tag, Text } from '@amset-ui/react'
import type { ReactNode } from 'react'

import { navigate } from '../router'
import { useSession, useUser } from '../session/store'

/** A private page: App.tsx only renders it with someone signed in. */
export default function AccountPage(): ReactNode {
  const user = useUser()
  const signOut = useSession((state) => state.signOut)
  if (user === null) return null

  function leave(): void {
    signOut()
    navigate('/')
  }

  return (
    <Stack gap="lg">
      <PageHeader
        title="Your account"
        description="Read from the zustand store: reload the page and you are still signed in; close the tab and you are not."
        actions={<Button onPress={leave}>Sign out</Button>}
      />
      <Card>
        <Stack direction="row" gap="md" align="center">
          <Avatar name={user.name} size="lg" />
          <Stack gap="xs">
            <Text weight={600}>{user.name}</Text>
            <Text ink="secondary">{user.email}</Text>
          </Stack>
          <Tag tone={user.role === 'admin' ? 'accent' : 'neutral'}>{user.role}</Tag>
        </Stack>
      </Card>
    </Stack>
  )
}
