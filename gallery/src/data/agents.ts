import type {
  DataMapping,
  ExportedMessage,
  NodeRunState,
  PlanStep,
  PromptVariable,
  RoleOption,
  RoleUser,
  SourceField,
  SubagentProps,
  TargetField,
  ThreadSummary,
  Workflow,
} from '@amset-ui/react'

import { dateFromToday, euros } from './today'

export const AGENT_NAME = 'Northwind Ops'
export const AGENT_MODEL = 'claude-sonnet-4'

export const RUN_TITLE = 'Weekly winter campaign report and late-shipment refunds'

export const THREADS: readonly ThreadSummary[] = [
  { key: 't1', title: RUN_TITLE, updatedAt: dateFromToday(0, '09:12'), preview: 'Waiting for your approval to refund 3 orders', unread: true },
  { key: 't2', title: 'Restock forecast for parkas', updatedAt: dateFromToday(0, '07:40'), preview: 'Suggested 420 units for January' },
  { key: 't3', title: 'Answer the Rotterdam warehouse email', updatedAt: dateFromToday(-1, '16:22'), preview: 'Draft sent to Lena for review' },
  { key: 't4', title: 'Find duplicate customers', updatedAt: dateFromToday(-3, '11:05'), preview: '37 pairs merged' },
  { key: 't5', title: 'Black Friday post-mortem', updatedAt: dateFromToday(-18, '10:00'), preview: 'Report shared with marketing', archived: true },
]

export const PLAN_STEPS: readonly PlanStep[] = [
  { key: 'p1', label: 'Pull last week’s orders and ad spend', status: 'done', durationMs: 4200, detail: '1,284 orders, 4 ad channels' },
  { key: 'p2', label: 'Compare against the campaign targets', status: 'done', durationMs: 9800, results: [{ key: 'r1', label: 'Targets sheet' }] },
  { key: 'p3', label: 'Find orders shipped more than 5 days late', status: 'done', durationMs: 2600, detail: '3 orders in remote regions' },
  { key: 'p4', label: 'Refund the shipping cost of late orders', status: 'active', detail: 'Needs your approval' },
  { key: 'p5', label: 'Write the report and email it to marketing', status: 'pending' },
]

export const LATE_ORDERS = [
  { id: 'NW-10377', customer: 'Sofie Jansen', days: 7, shipping: 10.9 },
  { id: 'NW-10391', customer: 'Mateo Rossi', days: 6, shipping: 10.9 },
  { id: 'NW-10402', customer: 'Ingrid Dahl', days: 9, shipping: 10.9 },
] as const

export const REFUND_TOTAL = LATE_ORDERS.reduce((sum, order) => sum + order.shipping, 0)

export const ORDERS_QUERY = { from: '2026-12-07', to: '2026-12-13', status: ['paid', 'shipped'], campaign: 'winter-2026' } as const
export const ORDERS_RESULT = { orders: 1284, revenue: 142_380, averageOrder: 110.89, returning: 0.41 } as const
export const DOCS_QUERY = { query: 'late shipment refund policy' } as const
export const DOCS_RESULT = { title: 'Customer care handbook § 4.2', excerpt: 'Orders delivered more than 5 days late get the shipping cost back.' } as const

export const ANALYST_TOOLS: NonNullable<SubagentProps['tools']> = [
  { key: 'a1', name: 'query_orders', durationMs: 1400 },
  { key: 'a2', name: 'query_ad_spend', durationMs: 900 },
  { key: 'a3', name: 'run_python', durationMs: 5100 },
]

export const ANALYST_RESULT = `Revenue ${euros(ORDERS_RESULT.revenue)}, 6% over target. Paid social brought 38% of orders at the lowest cost per order.`

export const REPORT_HTML = `<!doctype html>
<html lang="en"><head><meta charset="utf-8"><title>Winter campaign · week 50</title>
<style>
body{font:14px/1.5 system-ui,sans-serif;margin:24px;color:#1f2937}
h1{font-size:20px;margin:0 0 4px}p{margin:0 0 16px;color:#4b5563}
table{border-collapse:collapse;width:100%}th,td{text-align:left;padding:8px;border-bottom:1px solid #e5e7eb}
td:last-child,th:last-child{text-align:right}
</style></head><body>
<h1>Winter campaign · week 50</h1>
<p>Dec 7 to Dec 13, 2026 · prepared by ${AGENT_NAME}</p>
<table>
<tr><th>Channel</th><th>Orders</th><th>Revenue</th></tr>
<tr><td>Paid social</td><td>488</td><td>€52,140</td></tr>
<tr><td>Search ads</td><td>402</td><td>€45,910</td></tr>
<tr><td>Email</td><td>251</td><td>€28,330</td></tr>
<tr><td>Affiliates</td><td>143</td><td>€16,000</td></tr>
<tr><th>Total</th><th>1,284</th><th>€142,380</th></tr>
</table>
</body></html>`

export const TRANSCRIPT: readonly ExportedMessage[] = [
  { author: 'Priya Raman', text: 'Prepare the weekly winter campaign report and refund the shipping of any order that arrived more than 5 days late.', date: dateFromToday(0, '09:01') },
  { author: AGENT_NAME, text: 'Plan ready: pull orders and spend, compare with targets, find late orders, refund them with your approval, then email the report.', date: dateFromToday(0, '09:02') },
  { author: AGENT_NAME, text: 'Found 3 late orders. The refunds come to €32.70 and are waiting for your approval.', date: dateFromToday(0, '09:12') },
]

const COLUMN = 230
const ROW = 120

export const AGENT_WORKFLOW: Workflow = {
  nodes: [
    { id: 'in', type: 'input', label: 'Request', x: 0, y: ROW },
    { id: 'plan', type: 'model', label: 'Plan the work', x: COLUMN, y: ROW },
    { id: 'orders', type: 'tool', label: 'Query orders', x: COLUMN * 2, y: 0 },
    { id: 'late', type: 'condition', label: 'Any late orders?', x: COLUMN * 2, y: ROW * 2 },
    { id: 'approve', type: 'approval', label: 'Approve refunds', x: COLUMN * 3, y: ROW * 2 },
    { id: 'write', type: 'model', label: 'Write report', x: COLUMN * 3, y: 0 },
    { id: 'out', type: 'output', label: 'Email marketing', x: COLUMN * 4, y: ROW },
  ],
  edges: [
    { id: 'e1', from: { node: 'in', port: 'out' }, to: { node: 'plan', port: 'in' } },
    { id: 'e2', from: { node: 'plan', port: 'out' }, to: { node: 'orders', port: 'in' } },
    { id: 'e3', from: { node: 'plan', port: 'out' }, to: { node: 'late', port: 'in' } },
    { id: 'e4', from: { node: 'late', port: 'yes' }, to: { node: 'approve', port: 'in' } },
    { id: 'e5', from: { node: 'orders', port: 'out' }, to: { node: 'write', port: 'in' } },
    { id: 'e6', from: { node: 'write', port: 'out' }, to: { node: 'out', port: 'in' } },
    { id: 'e7', from: { node: 'approve', port: 'approved' }, to: { node: 'write', port: 'in' } },
  ],
}

export const WORKFLOW_RUN: Readonly<Record<string, NodeRunState>> = {
  in: 'done',
  plan: 'done',
  orders: 'done',
  late: 'done',
  approve: 'running',
}

export const PROMPT_TEMPLATE = `You are {{agent}}, the operations agent of Northwind, an outdoor clothing store.
Every Monday, write the report of the {{campaign}} campaign for the week of {{week}}.
Refund the shipping of orders that arrived more than {{late_days}} days late, but always ask {{approver}} first.
Keep the report under 300 words and amounts in EUR.`

export const PROMPT_VARIABLES: readonly PromptVariable[] = [
  { name: 'agent', description: 'Name the agent signs with', sample: AGENT_NAME },
  { name: 'campaign', description: 'Campaign being reported', sample: 'winter 2026' },
  { name: 'week', description: 'Monday of the reported week', sample: 'Dec 7, 2026' },
  { name: 'late_days', description: 'Days late before a refund', sample: '5' },
  { name: 'approver', description: 'Who approves refunds', sample: 'Priya Raman' },
]

export const PROMPT_VALUES: Readonly<Record<string, string>> = {
  agent: AGENT_NAME,
  campaign: 'winter 2026',
  week: 'Dec 7, 2026',
  late_days: '5',
  approver: 'Priya Raman',
}

export const EXPORT_COLUMNS: readonly SourceField[] = [
  { key: 'Name', label: 'Name', sample: '#NW-10377' },
  { key: 'Created at', label: 'Created at', type: 'date', sample: '2026-12-08 14:02' },
  { key: 'Total', label: 'Total', type: 'number', sample: '129.90' },
  { key: 'Shipping', label: 'Shipping', type: 'number', sample: '10.90' },
  { key: 'Billing Name', label: 'Billing Name', sample: 'Sofie Jansen' },
  { key: 'Shipping Country', label: 'Shipping Country', sample: 'nl' },
  { key: 'Tags', label: 'Tags', sample: 'winter-2026, returning' },
]

export const REPORT_FIELDS: readonly TargetField[] = [
  { key: 'order', label: 'Order', required: true },
  { key: 'date', label: 'Order date', type: 'date', required: true },
  { key: 'amount', label: 'Amount (EUR)', type: 'number', required: true },
  { key: 'shipping', label: 'Shipping (EUR)', type: 'number' },
  { key: 'customer', label: 'Customer' },
  { key: 'country', label: 'Country' },
]

export const INITIAL_MAPPING: DataMapping = {
  order: { source: 'Name', transform: 'trim' },
  date: { source: 'Created at' },
  amount: { source: 'Total', transform: 'number' },
  shipping: { source: null },
  customer: { source: 'Billing Name' },
  country: { source: 'Shipping Country', transform: 'uppercase' },
}

export const AGENT_ROLES: readonly RoleOption[] = [
  { key: 'owner', label: 'Owner', description: 'Edits the agent and approves anything' },
  { key: 'approver', label: 'Approver', description: 'Approves refunds and emails' },
  { key: 'viewer', label: 'Viewer', description: 'Reads runs and reports' },
]

export const AGENT_PEOPLE: readonly RoleUser[] = [
  { id: 'u1', name: 'Priya Raman', email: 'priya@northwind.example', role: 'owner', locked: true },
  { id: 'u2', name: 'Tomás Ortega', email: 'tomas@northwind.example', role: 'approver' },
  { id: 'u3', name: 'Lena Fischer', email: 'lena@northwind.example', role: 'approver' },
  { id: 'u4', name: 'Marco Bianchi', email: 'marco@northwind.example', role: 'viewer' },
  { id: 'u5', name: 'Hannah Becker', email: 'hannah@northwind.example', role: 'viewer' },
]
