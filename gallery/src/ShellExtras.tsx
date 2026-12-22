import { Breadcrumbs, GlobalAlert, IdleWarning, RouteLink, useIdle, useShortcut, type Crumb } from '@amset-ui/react'
import { useState, type ReactNode } from 'react'

import { SCREENS, type Screen } from './catalog'
import { navigate } from './router'

const HOME = '/'
const MINUTE = 60_000
/** After ten quiet minutes the gallery asks whether you are still there, with one minute to answer. */
const IDLE_AFTER = 10 * MINUTE
const IDLE_WARNING = MINUTE
const SECOND = 1000
const NAVIGATION = 'Navigation'

/** Overview › group › screen, above every screen. The group has no page of its own, so it is not a link. */
export function ScreenTrail({ screen }: { readonly screen: Screen }): ReactNode {
  const crumbs: readonly Crumb[] = [
    { key: HOME, label: 'Overview', href: HOME },
    { key: screen.group, label: screen.group },
    { key: screen.path, label: screen.title, href: screen.path },
  ]
  return <Breadcrumbs label="You are here" crumbs={crumbs} size="sm" />
}

/** Says once, at the top, that nothing here is real; closing it hides it until the next visit. */
export function SampleDataNotice(): ReactNode {
  const [open, setOpen] = useState(true)
  if (!open) return null
  return (
    <GlobalAlert
      tone="info"
      size="sm"
      closeLabel="Hide this notice"
      onClose={() => setOpen(false)}
      action={<RouteLink href="/theming">Try your own theme</RouteLink>}
    >
      Every screen runs on sample data in your browser. Nothing you type is sent anywhere.
    </GlobalAlert>
  )
}

function screenAfter(pathname: string, step: number): string {
  const index = SCREENS.findIndex((screen) => screen.path === pathname)
  const next = (index + step + SCREENS.length) % SCREENS.length
  return SCREENS[index === -1 ? 0 : next]?.path ?? HOME
}

/** Keyboard shortcuts for the whole gallery. Shift + ? lists them. */
export function GalleryShortcuts({ pathname }: { readonly pathname: string }): ReactNode {
  useShortcut({ id: 'home', keys: 'g h', label: 'Go to the overview', group: NAVIGATION }, () => navigate(HOME))
  useShortcut({ id: 'theming', keys: 'g t', label: 'Go to Theming', group: NAVIGATION }, () => navigate('/theming'))
  useShortcut({ id: 'next', keys: 'j', label: 'Next screen', group: NAVIGATION }, () => navigate(screenAfter(pathname, 1)))
  useShortcut({ id: 'previous', keys: 'k', label: 'Previous screen', group: NAVIGATION }, () => navigate(screenAfter(pathname, -1)))
  return null
}

/** The warning a signed-in app shows before closing a session nobody is using. */
export function IdleCheck(): ReactNode {
  const idle = useIdle({
    timeout: IDLE_AFTER,
    warningTime: IDLE_WARNING,
    onIdle: () => leave(),
  })
  function leave(): void {
    idle.reset()
    navigate(HOME)
  }
  return (
    <IdleWarning
      visible={idle.warning}
      seconds={IDLE_WARNING / SECOND}
      title="Are you still there?"
      continueText="I am still here"
      exitText="Back to the overview"
      onContinue={idle.reset}
      onExit={leave}
    />
  )
}
