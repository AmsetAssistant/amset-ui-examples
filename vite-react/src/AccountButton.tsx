import { ActionMenu, Avatar, ButtonLink, IconButton, LogOutIcon, UserIcon, type MenuAction } from '@amset-ui/react'
import type { ReactNode } from 'react'

import { navigate } from './router'
import { SIGN_IN_PATH } from './session/returnPath'
import { useSession, useUser } from './session/store'

const ACTIONS: readonly MenuAction[] = [
  { key: 'account', label: 'Your account', icon: <UserIcon /> },
  { key: 'sign-out', label: 'Sign out', icon: <LogOutIcon />, separatedBefore: true },
]

/** Top-bar entry: "Sign in" for visitors, the person's menu once signed in. */
export function AccountButton(): ReactNode {
  const user = useUser()
  const signOut = useSession((state) => state.signOut)
  if (user === null) return <ButtonLink href={SIGN_IN_PATH} variant="ghost">Sign in</ButtonLink>

  function select(key: string): void {
    if (key === 'account') {
      navigate('/account')
      return
    }
    signOut()
    navigate('/')
  }

  return (
    <ActionMenu
      label={`${user.name}'s menu`}
      actions={ACTIONS}
      onSelect={select}
      trigger={
        <IconButton aria-label={`${user.name}'s menu`} variant="ghost">
          <Avatar name={user.name} size="sm" decorative />
        </IconButton>
      }
    />
  )
}
