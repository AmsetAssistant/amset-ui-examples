import { BellIcon, PageHeader, SlidersHorizontalIcon, Stack, Tabs, UserIcon, UsersIcon } from '@amset-ui/react'
import type { ReactNode } from 'react'

import { NotificationsTab } from './settings/NotificationsTab'
import { PreferencesTab } from './settings/PreferencesTab'
import { ProfileTab } from './settings/ProfileTab'
import { RolesTab } from './settings/RolesTab'

/** Account settings in four tabs. Every form keeps its data in memory and only pretends to save. */
export default function SettingsPage(): ReactNode {
  return (
    <Stack gap="lg">
      <PageHeader title="Settings" description="Your profile, what we notify you about, who can do what, and how the app looks." />
      <Tabs
        label="Settings sections"
        keepMounted
        tabs={[
          { key: 'profile', label: 'Profile', icon: <UserIcon />, content: <ProfileTab /> },
          { key: 'notifications', label: 'Notifications', icon: <BellIcon />, content: <NotificationsTab /> },
          { key: 'roles', label: 'Roles & permissions', icon: <UsersIcon />, content: <RolesTab /> },
          { key: 'preferences', label: 'Preferences', icon: <SlidersHorizontalIcon />, content: <PreferencesTab /> },
        ]}
      />
    </Stack>
  )
}
