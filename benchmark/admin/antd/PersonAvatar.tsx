import { type ReactNode } from 'react'
import { Avatar } from 'antd'

interface Props {
  readonly name: string
  readonly size?: 'small' | 'default'
}

function initialsOf(name: string): string {
  return name
    .split(' ')
    .map((part) => part.charAt(0))
    .join('')
}

/** A letter avatar next to a name that is already written: decorative, so it stays out of the accessible name. */
export function PersonAvatar({ name, size = 'default' }: Props): ReactNode {
  return <Avatar size={size} aria-hidden>{initialsOf(name)}</Avatar>
}
