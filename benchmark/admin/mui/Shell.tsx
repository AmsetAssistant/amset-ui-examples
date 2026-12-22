import { useState, type ReactNode } from 'react'
import {
  AppBar,
  Box,
  Button,
  Divider,
  Drawer,
  List,
  ListItem,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Menu,
  MenuItem,
  Toolbar,
  Typography,
} from '@mui/material'
import DashboardIcon from '@mui/icons-material/Dashboard'
import PeopleIcon from '@mui/icons-material/People'
import SettingsIcon from '@mui/icons-material/Settings'
import ShoppingCartIcon from '@mui/icons-material/ShoppingCart'

import { ROUTES, type Route } from '../shared/route.js'
import { type AccountMenu } from '../shared/state.js'
import { ADMIN_TEXT } from '../shared/text.js'
import { PersonAvatar } from './PersonAvatar.js'

interface Props {
  readonly route: Route
  readonly account: AccountMenu
  readonly children: ReactNode
}

const DRAWER_WIDTH = 240
const ACCOUNT_BUTTON_ID = 'account-button'
const ACCOUNT_MENU_ID = 'account-menu'

const ICONS: Readonly<Record<Route, ReactNode>> = {
  dashboard: <DashboardIcon />,
  orders: <ShoppingCartIcon />,
  customers: <PeopleIcon />,
  settings: <SettingsIcon />,
}

function Account({ account }: Pick<Props, 'account'>): ReactNode {
  const [anchor, setAnchor] = useState<HTMLElement | null>(null)
  const open = anchor !== null

  function close(): void {
    setAnchor(null)
  }

  return (
    <>
      <Button id={ACCOUNT_BUTTON_ID} color="inherit" sx={{ gap: 1 }} aria-haspopup="menu"
        aria-controls={open ? ACCOUNT_MENU_ID : undefined} aria-expanded={open ? 'true' : undefined}
        onClick={(event) => { setAnchor(event.currentTarget) }}>
        <PersonAvatar name={ADMIN_TEXT.accountName} />
        {ADMIN_TEXT.accountName}
      </Button>
      <Menu id={ACCOUNT_MENU_ID} anchorEl={anchor} open={open} onClose={close}
        slotProps={{ list: { 'aria-labelledby': ACCOUNT_BUTTON_ID } }}>
        <MenuItem onClick={() => { close(); account.openProfile() }}>{ADMIN_TEXT.profile}</MenuItem>
        <MenuItem onClick={() => { close(); account.signOut() }}>{ADMIN_TEXT.signOut}</MenuItem>
      </Menu>
    </>
  )
}

function Sidebar({ route }: Pick<Props, 'route'>): ReactNode {
  return (
    <Box component="nav" aria-label={ADMIN_TEXT.navigation} sx={{ width: DRAWER_WIDTH, flexShrink: 0 }}>
      <Drawer variant="permanent" sx={{ '& .MuiDrawer-paper': { width: DRAWER_WIDTH, boxSizing: 'border-box' } }}>
        <Toolbar />
        <Divider />
        <List>
          {ROUTES.map((link) => (
            <ListItem key={link.route} disablePadding>
              <ListItemButton component="a" href={link.href} selected={link.route === route}
                aria-current={link.route === route ? 'page' : undefined}>
                <ListItemIcon>{ICONS[link.route]}</ListItemIcon>
                <ListItemText primary={link.label} />
              </ListItemButton>
            </ListItem>
          ))}
        </List>
      </Drawer>
    </Box>
  )
}

/**
 * The "permanent drawer, full-height navigation" layout of the Drawer documentation: the bar starts where the drawer
 * ends, so nothing has to be lifted over the drawers and the side panel of a page still opens above the bar.
 */
export function Shell({ route, account, children }: Props): ReactNode {
  return (
    <Box sx={{ display: 'flex' }}>
      <AppBar position="fixed" sx={{ width: `calc(100% - ${DRAWER_WIDTH}px)`, ml: `${DRAWER_WIDTH}px` }}>
        <Toolbar>
          <Typography variant="h6" component="div" noWrap sx={{ flexGrow: 1 }}>{ADMIN_TEXT.brand}</Typography>
          <Account account={account} />
        </Toolbar>
      </AppBar>
      <Sidebar route={route} />
      <Box component="main" sx={{ flexGrow: 1, minWidth: 0 }}>
        <Toolbar />
        {children}
      </Box>
    </Box>
  )
}
