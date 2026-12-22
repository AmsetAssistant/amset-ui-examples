import { useEffect, useRef, useState, type ReactNode } from 'react'
import {
  ApprovalFlow,
  Button,
  Card,
  PageHeader,
  PlayIcon,
  Stack,
  Tag,
  TextField,
  WorkflowBuilder,
  validateWorkflow,
  type ApprovalDecision,
  type ApprovalStep,
  type NodeRunState,
  type Workflow,
  type WorkflowNode,
} from '@amset-ui/react'
import { CURRENT_USER_ID, INITIAL_APPROVAL, INITIAL_WORKFLOW, NODE_TYPES } from '../data/workflow'

const STEP_DURATION_MS = 700
const CANVAS_HEIGHT = '35rem'

type RunState = Readonly<Record<string, NodeRunState>>

/** Plays a fake run: each node goes from running to done, one after the other. */
function useFakeRun(workflow: Workflow) {
  const [runState, setRunState] = useState<RunState>({})
  const timers = useRef<number[]>([])

  useEffect(() => () => timers.current.forEach((timer) => window.clearTimeout(timer)), [])

  const run = (): void => {
    timers.current.forEach((timer) => window.clearTimeout(timer))
    setRunState({})
    timers.current = workflow.nodes.flatMap((node, index) => [
      window.setTimeout(() => setRunState((state) => ({ ...state, [node.id]: 'running' })), index * STEP_DURATION_MS),
      window.setTimeout(() => setRunState((state) => ({ ...state, [node.id]: 'done' })), (index + 1) * STEP_DURATION_MS),
    ])
  }
  const running = Object.values(runState).includes('running')
  return { runState, run, running }
}

/** The settings form under the canvas: here every step just has a note. */
function renderSettings(node: WorkflowNode, update: (data: Readonly<Record<string, unknown>>) => void): ReactNode {
  const note = typeof node.data?.note === 'string' ? node.data.note : ''
  return <TextField label={`Note for “${node.label}”`} value={note} onChange={(value) => update({ note: value })} />
}

function decide(steps: readonly ApprovalStep[], stepId: string, decision: ApprovalDecision, comment: string): readonly ApprovalStep[] {
  return steps.map((step) =>
    step.id !== stepId
      ? step
      : {
          ...step,
          approvers: step.approvers.map((approver) =>
            approver.id === CURRENT_USER_ID ? { ...approver, decision, comment, decidedAt: new Date() } : approver,
          ),
        },
  )
}

export default function WorkflowPage(): ReactNode {
  const [workflow, setWorkflow] = useState<Workflow>(INITIAL_WORKFLOW)
  const [approval, setApproval] = useState<readonly ApprovalStep[]>(INITIAL_APPROVAL)
  const { runState, run, running } = useFakeRun(workflow)
  const issues = validateWorkflow(workflow, NODE_TYPES).length

  return (
    <>
      <PageHeader
        title="Workflow"
        description="Lead routing automation: connect steps on the canvas, test a run and send it for approval."
        actions={
          <Button startIcon={<PlayIcon />} onPress={run} loading={running} disabled={issues > 0}>
            Test run
          </Button>
        }
      />
      <Stack gap="lg">
        <WorkflowBuilder
          label="Lead routing"
          types={NODE_TYPES}
          value={workflow}
          onChange={setWorkflow}
          runState={runState}
          renderSettings={renderSettings}
          height={CANVAS_HEIGHT}
          fitViewOnMount
          history
        />
        <Card title="Approval before going live" extra={<Tag tone={issues > 0 ? 'warning' : 'success'}>{issues > 0 ? `${issues} issues` : 'Valid'}</Tag>}>
          <ApprovalFlow
            label="Approval of the lead routing workflow"
            steps={approval}
            currentUserId={CURRENT_USER_ID}
            onDecide={(stepId, decision, comment) => setApproval((steps) => decide(steps, stepId, decision, comment))}
            orientation="auto"
          />
        </Card>
      </Stack>
    </>
  )
}
