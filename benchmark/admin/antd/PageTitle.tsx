import { type ReactNode } from 'react'
import { Flex, Typography } from 'antd'

interface Props {
  readonly title: string
  readonly action?: ReactNode
}

const NO_MARGIN = { margin: 0 }

export function PageTitle({ title, action }: Props): ReactNode {
  return (
    <Flex align="center" justify="space-between" gap="middle">
      <Typography.Title level={1} style={NO_MARGIN}>{title}</Typography.Title>
      {action}
    </Flex>
  )
}
