import type {
  CascaderOption,
  ListOption,
  NpsSurveyProps,
  QueryField,
  Question,
  RangeSuggestion,
  TransferItem,
  TreeNode,
} from '@amset-ui/react'

/** A deliverable of a project request, edited with RepeatableField. */
export interface Deliverable {
  readonly name: string
  readonly owner: string
}

export const CLIENTS: readonly ListOption[] = [
  { key: 'alfreds', label: 'Alfreds Futterkiste', detail: 'Berlin' },
  { key: 'blauer', label: 'Blauer See Delikatessen', detail: 'Mannheim' },
  { key: 'bolido', label: 'Bólido Comidas preparadas', detail: 'Madrid' },
  { key: 'ernst', label: 'Ernst Handel', detail: 'Graz' },
  { key: 'frankenversand', label: 'Frankenversand', detail: 'Munich' },
  { key: 'lehmanns', label: 'Lehmanns Marktstand', detail: 'Frankfurt' },
  { key: 'romero', label: 'Romero y tomillo', detail: 'Madrid' },
]

export const TEAMMATES: readonly ListOption[] = [
  { key: 'nancy', label: 'Nancy Davolio', detail: 'Sales' },
  { key: 'andrew', label: 'Andrew Fuller', detail: 'VP Sales' },
  { key: 'janet', label: 'Janet Leverling', detail: 'Design' },
  { key: 'margaret', label: 'Margaret Peacock', detail: 'Engineering' },
  { key: 'steven', label: 'Steven Buchanan', detail: 'Operations' },
  { key: 'laura', label: 'Laura Callahan', detail: 'Finance' },
]

export const TAG_SUGGESTIONS: readonly string[] = ['website', 'mobile', 'analytics', 'migration', 'branding', 'integration']

export const MENTION_PEOPLE: readonly ListOption[] = TEAMMATES

export const OFFICES: readonly CascaderOption[] = [
  {
    key: 'es', label: 'Spain', children: [
      { key: 'mad', label: 'Madrid', children: [{ key: 'mad-hq', label: 'Headquarters, Castellana 81' }, { key: 'mad-lab', label: 'Design lab, Malasaña' }] },
      { key: 'bcn', label: 'Barcelona', children: [{ key: 'bcn-22', label: '22@ office' }] },
    ],
  },
  {
    key: 'de', label: 'Germany', children: [
      { key: 'ber', label: 'Berlin', children: [{ key: 'ber-mitte', label: 'Mitte office' }] },
      { key: 'muc', label: 'Munich', children: [{ key: 'muc-warehouse', label: 'Warehouse' }] },
    ],
  },
]

export const DEPARTMENTS: readonly TreeNode[] = [
  {
    key: 'product', label: 'Product', children: [
      { key: 'design', label: 'Design' },
      { key: 'engineering', label: 'Engineering', children: [{ key: 'web', label: 'Web' }, { key: 'mobile', label: 'Mobile' }, { key: 'data', label: 'Data' }] },
    ],
  },
  { key: 'commercial', label: 'Commercial', children: [{ key: 'sales', label: 'Sales' }, { key: 'marketing', label: 'Marketing' }] },
  { key: 'finance', label: 'Finance' },
]

export const MODULES: readonly TransferItem[] = [
  { key: 'catalog', label: 'Product catalog', description: 'Products, variants and prices' },
  { key: 'checkout', label: 'Checkout', description: 'Cart, payment and shipping' },
  { key: 'crm', label: 'CRM', description: 'Customers and deals' },
  { key: 'invoicing', label: 'Invoicing', description: 'Invoices and credit notes' },
  { key: 'inventory', label: 'Inventory', description: 'Stock across warehouses' },
  { key: 'reports', label: 'Reports', description: 'Dashboards and exports' },
  { key: 'sso', label: 'Single sign-on', description: 'Enterprise plan only', disabled: true },
]

export const INITIAL_DELIVERABLES: readonly Deliverable[] = [
  { name: 'Discovery workshop', owner: 'Janet Leverling' },
  { name: 'Clickable prototype', owner: 'Margaret Peacock' },
]

export const SURVEY_QUESTIONS: readonly Question[] = [
  {
    key: 'role', prompt: 'What best describes your role?', required: true, options: [
      { value: 'owner', label: 'Business owner' },
      { value: 'ops', label: 'Operations' },
      { value: 'finance', label: 'Finance' },
    ],
    allowOther: true,
  },
  {
    key: 'features', prompt: 'Which features do you use every week?', multiple: true, options: [
      { value: 'orders', label: 'Orders' },
      { value: 'invoices', label: 'Invoices' },
      { value: 'reports', label: 'Reports' },
      { value: 'inventory', label: 'Inventory' },
    ],
  },
  { key: 'wish', prompt: 'What should we build next?', kind: 'text', placeholder: 'One feature you would pay for' },
]

export const NPS_QUESTIONS: NonNullable<NpsSurveyProps['questions']> = [
  {
    key: 'reason', label: 'What is the main reason for your score?', kind: 'choice', options: [
      { key: 'price', label: 'Price' },
      { key: 'support', label: 'Support' },
      { key: 'features', label: 'Features' },
      { key: 'speed', label: 'Speed' },
    ],
  },
]

export const SEGMENT_FIELDS: readonly QueryField[] = [
  { key: 'country', label: 'Country', type: 'text', options: [{ key: 'Spain', label: 'Spain' }, { key: 'Germany', label: 'Germany' }, { key: 'Austria', label: 'Austria' }] },
  { key: 'orders', label: 'Orders', type: 'number' },
  { key: 'spent', label: 'Total spent (EUR)', type: 'number' },
  { key: 'lastOrder', label: 'Last order', type: 'date' },
  { key: 'newsletter', label: 'Newsletter', type: 'boolean' },
]

export const SPEND_SUGGESTIONS: readonly RangeSuggestion[] = [
  { key: 'small', label: 'Under €1,000', from: 0, to: 1000 },
  { key: 'mid', label: '€1,000 – €10,000', from: 1000, to: 10000 },
  { key: 'big', label: 'Over €10,000', from: 10000, to: 50000 },
]

/** How many customers spend in each €5,000 band, to draw the histogram behind the slider. */
export const SPEND_LAYOUT: readonly number[] = [42, 31, 18, 12, 9, 6, 4, 3, 2, 1]

export const VALID_COUPONS: Readonly<Record<string, string>> = {
  WELCOME10: '10% off the first year',
  NORTHWIND25: '25% off for partners',
}

/** A customer the segment builder filters. */
export interface SegmentCustomer {
  readonly key: string
  readonly name: string
  readonly country: string
  readonly orders: number
  readonly spent: number
  readonly lastOrder: string
  readonly newsletter: boolean
}

export const SEGMENT_CUSTOMERS: readonly SegmentCustomer[] = [
  { key: 'c1', name: 'Alfreds Futterkiste', country: 'Germany', orders: 14, spent: 8240, lastOrder: '2026-12-11', newsletter: true },
  { key: 'c2', name: 'Bólido Comidas preparadas', country: 'Spain', orders: 3, spent: 640, lastOrder: '2026-10-02', newsletter: false },
  { key: 'c3', name: 'Ernst Handel', country: 'Austria', orders: 41, spent: 38900, lastOrder: '2026-12-14', newsletter: true },
  { key: 'c4', name: 'Frankenversand', country: 'Germany', orders: 22, spent: 15120, lastOrder: '2026-11-28', newsletter: true },
  { key: 'c5', name: 'Romero y tomillo', country: 'Spain', orders: 6, spent: 1980, lastOrder: '2026-12-03', newsletter: true },
  { key: 'c6', name: 'Lehmanns Marktstand', country: 'Germany', orders: 9, spent: 4310, lastOrder: '2026-09-19', newsletter: false },
  { key: 'c7', name: 'Galería del gastrónomo', country: 'Spain', orders: 18, spent: 12750, lastOrder: '2026-12-09', newsletter: true },
  { key: 'c8', name: 'Piccolo und mehr', country: 'Austria', orders: 2, spent: 310, lastOrder: '2026-07-21', newsletter: false },
]
