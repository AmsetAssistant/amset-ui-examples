import type { ToolCallStatus } from '@amset-ui/react'

/** Where the refund the agent asked for stands: it drives the tool call, the plan and the workflow at once. */
export type RefundState = Extract<ToolCallStatus, 'approval-requested' | 'success' | 'denied'>
