import { Code, Text } from '@amset-ui/react'
import type { CSSProperties, ReactNode } from 'react'

import type { Screen } from './catalog'

/** Each name keeps its separator after it, so a wrapped line never starts with a dot. */
const KEEP_TOGETHER: CSSProperties = { whiteSpace: 'nowrap' }

/** A quiet line above each screen naming the @amset-ui/react components it is built with. */
export function ScreenComponents({ screen }: { readonly screen: Screen }): ReactNode {
  return (
    <Text as="p" textStyle="caption" ink="secondary">
      Built with{' '}
      {screen.components.map((name, index) => (
        <span key={name}>
          <span style={KEEP_TOGETHER}>
            <Code>{name}</Code>
            {index < screen.components.length - 1 && ' ·'}
          </span>{' '}
        </span>
      ))}
    </Text>
  )
}
