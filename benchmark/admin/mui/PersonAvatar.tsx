import { type ReactNode } from 'react'
import { Avatar } from '@mui/material'

interface Props {
  readonly name: string
}

const SIZE = 32
const FONT_SIZE = 14

function initialsOf(name: string): string {
  return name
    .split(' ')
    .map((part) => part.charAt(0))
    .join('')
}

/** A letter avatar next to a name that is already written: decorative, so it stays out of the accessible name. */
export function PersonAvatar({ name }: Props): ReactNode {
  return (
    <Avatar aria-hidden sx={{ width: SIZE, height: SIZE, fontSize: FONT_SIZE }}>
      {initialsOf(name)}
    </Avatar>
  )
}
