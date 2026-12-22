import type { ApprovalStep, Workflow, WorkflowNodeType } from '@amset-ui/react'

/** The building blocks a user can drop on the canvas, with their inputs and outputs. */
export const NODE_TYPES: readonly WorkflowNodeType[] = [
  { type: 'trigger', label: 'New lead', description: 'Starts when a form is submitted', inputs: [], outputs: [{ key: 'lead', label: 'Lead' }] },
  {
    type: 'enrich',
    label: 'Enrich company',
    description: 'Looks up size and industry',
    inputs: [{ key: 'lead', label: 'Lead', required: true }],
    outputs: [{ key: 'lead', label: 'Lead' }],
  },
  {
    type: 'score',
    label: 'Score with AI',
    description: 'Rates the lead from 0 to 100',
    inputs: [{ key: 'lead', label: 'Lead', required: true }],
    outputs: [
      { key: 'hot', label: 'Hot' },
      { key: 'cold', label: 'Cold' },
    ],
  },
  { type: 'crm', label: 'Create deal', description: 'Adds a deal to the pipeline', inputs: [{ key: 'lead', label: 'Lead', required: true }], outputs: [] },
  { type: 'email', label: 'Send email', description: 'Sends a nurturing sequence', inputs: [{ key: 'lead', label: 'Lead', required: true }], outputs: [] },
]

const COLUMN = 260
const ROW = 140

export const INITIAL_WORKFLOW: Workflow = {
  nodes: [
    { id: 'n1', type: 'trigger', label: 'Website form', x: 0, y: ROW },
    { id: 'n2', type: 'enrich', label: 'Enrich company', x: COLUMN, y: ROW },
    { id: 'n3', type: 'score', label: 'Score with AI', x: COLUMN * 2, y: ROW },
    { id: 'n4', type: 'crm', label: 'Create deal', x: COLUMN * 3, y: 0 },
    { id: 'n5', type: 'email', label: 'Nurture email', x: COLUMN * 3, y: ROW * 2 },
  ],
  edges: [
    { id: 'e1', from: { node: 'n1', port: 'lead' }, to: { node: 'n2', port: 'lead' } },
    { id: 'e2', from: { node: 'n2', port: 'lead' }, to: { node: 'n3', port: 'lead' } },
    { id: 'e3', from: { node: 'n3', port: 'hot' }, to: { node: 'n4', port: 'lead' } },
    { id: 'e4', from: { node: 'n3', port: 'cold' }, to: { node: 'n5', port: 'lead' } },
  ],
}

/** The person looking at the screen: it is their turn in the second step. */
export const CURRENT_USER_ID = 'u-maya'

export const INITIAL_APPROVAL: readonly ApprovalStep[] = [
  {
    id: 'draft',
    title: 'Workflow reviewed',
    description: 'Someone from sales operations checks the steps.',
    approvers: [{ id: 'u-leo', name: 'Leo Martins', decision: 'approved', decidedAt: '2026-12-14T10:20:00', comment: 'Looks good.' }],
  },
  {
    id: 'security',
    title: 'Data protection',
    description: 'Any one of them can approve sending lead data to the AI model.',
    mode: 'any',
    approvers: [
      { id: 'u-maya', name: 'Maya Chen', decision: 'pending' },
      { id: 'u-omar', name: 'Omar Haddad', decision: 'pending' },
    ],
  },
  {
    id: 'launch',
    title: 'Go live',
    description: 'The head of sales switches it on.',
    approvers: [{ id: 'u-ines', name: 'Ines Duarte', decision: 'pending' }],
  },
]
