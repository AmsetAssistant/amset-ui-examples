import { type ReactNode } from 'react'
import { Box, Typography } from '@mui/material'

interface Props {
  readonly title: string
  readonly action?: ReactNode
}

export function PageTitle({ title, action }: Props): ReactNode {
  return (
    <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 2 }}>
      <Typography variant="h4" component="h1">{title}</Typography>
      {action}
    </Box>
  )
}
