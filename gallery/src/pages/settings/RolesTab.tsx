import {
  Alert,
  Button,
  Card,
  PermissionGate,
  PermissionMatrix,
  PermissionProvider,
  Select,
  Stack,
  useNotifications,
  type PermissionGrants,
} from '@amset-ui/react'
import { useState, type ReactNode } from 'react'

import { LOCKED_GRANTS, MY_PERMISSIONS, PERMISSION_ACTIONS, PERMISSION_MODULES, ROLE_GRANTS, ROLES } from '../../data/settings'

const DEFAULT_ROLE = 'manager'

/** Pick a role, tick what it may do, save. The save button only works for people with `roles:edit`. */
export function RolesTab(): ReactNode {
  const notifications = useNotifications()
  const [role, setRole] = useState(DEFAULT_ROLE)
  const [grants, setGrants] = useState<Readonly<Record<string, PermissionGrants>>>(ROLE_GRANTS)
  const roleName = ROLES.find((option) => option.key === role)?.label ?? role

  return (
    // In a real app the provider sits near the root, fed by the signed-in user.
    <PermissionProvider granted={MY_PERMISSIONS}>
      <Card
        title="Roles and permissions"
        subtitle="What each role can see and change across the shop."
        footer={
          <Stack direction="row" justify="end">
            <PermissionGate permission="roles:edit" mode="disable" reason="Only administrators can change roles.">
              <Button onPress={() => notifications.show({ title: `${roleName} updated`, text: 'The team sees the change on their next page load.', tone: 'success' })}>
                Save permissions
              </Button>
            </PermissionGate>
          </Stack>
        }
      >
        <Stack gap="md">
          <Select label="Role" options={ROLES} value={role} onChange={(key) => setRole(key ?? DEFAULT_ROLE)} />
          {role === 'admin' && <Alert tone="info" announcement="none">Administrators always keep “View” on Team and roles, so nobody locks themselves out.</Alert>}
          <PermissionMatrix
            label={`Permissions for ${roleName}`}
            modules={PERMISSION_MODULES}
            actions={PERMISSION_ACTIONS}
            value={grants[role] ?? {}}
            onChange={(next) => setGrants((old) => ({ ...old, [role]: next }))}
            locked={role === 'admin' ? LOCKED_GRANTS : undefined}
            showCounts
            defaultExpandedKeys={['shop', 'finance']}
          />
        </Stack>
      </Card>
    </PermissionProvider>
  )
}
