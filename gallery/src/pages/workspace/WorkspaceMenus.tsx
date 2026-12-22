import { Menubar, MenuPath, NavigationMenu, Stack, Text } from '@amset-ui/react'
import type { ReactNode } from 'react'

import { MENUS, NAVIGATION } from '../../data/workspace'

/** The top of the workspace: where you are (Docs, Templates, Shared) and the desktop-style menubar. */
export function WorkspaceMenus({ onCommand }: { readonly onCommand: (key: string) => void }): ReactNode {
  return (
    <Stack gap="sm">
      <NavigationMenu label="Workspace sections" items={NAVIGATION} indicator />
      <Stack direction={{ base: 'column', md: 'row' }} justify="between" align="start" gap="sm">
        <Menubar label="Workspace menu" menus={MENUS} onSelect={onCommand} size="sm" id="workspace-menubar" />
        <Text textStyle="caption" ink="secondary">
          {'Tip: a PDF for the board is at '}
          <MenuPath items={['File', 'Export as PDF']} size="sm" />
        </Text>
      </Stack>
    </Stack>
  )
}
