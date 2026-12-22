import { Button, Result } from '@amset-ui/react'
import { Component, type ErrorInfo, type ReactNode } from 'react'

interface Props {
  readonly children: ReactNode
}

interface State {
  readonly failed: boolean
}

/**
 * If a page fails to render (or its file never arrives because the network dropped),
 * a message with a retry button is shown instead of a blank screen. React can only
 * catch those errors with a class component.
 */
export class PageErrorBoundary extends Component<Props, State> {
  override state: State = { failed: false }

  static getDerivedStateFromError(): State {
    return { failed: true }
  }

  override componentDidCatch(error: Error, info: ErrorInfo): void {
    console.error('The page failed to render', error, info.componentStack)
  }

  override render(): ReactNode {
    if (!this.state.failed) return this.props.children
    return (
      <Result
        tone="error"
        title="This page could not be loaded"
        description="Try again. If it keeps failing, tell whoever maintains the app."
        action={<Button onPress={() => { window.location.reload() }}>Retry</Button>}
      />
    )
  }
}
