import type { CenterNotification, Comment, Message } from '@amset-ui/react'

/**
 * A date `daysAgo` days before today, at `time` (HH:MM). Relative to the real today, because
 * the list shows "3 hours ago" against the real clock: fixed dates would age with the demo.
 */
function at(daysAgo: number, time: string): Date {
  const [hours = 0, minutes = 0] = time.split(':').map(Number)
  const date = new Date()
  date.setDate(date.getDate() - daysAgo)
  date.setHours(hours, minutes, 0, 0)
  return date
}

export const ME = 'Maya Lindqvist'

export type MailLabel = 'Customers' | 'Billing' | 'Team' | 'Vendors'

export interface MailThread {
  readonly key: string
  readonly subject: string
  readonly from: string
  readonly label: MailLabel
  readonly date: Date
  readonly unread: boolean
  readonly starred: boolean
  readonly messages: readonly Message[]
  readonly notes: readonly Comment[]
}

export const MAIL_THREADS: readonly MailThread[] = [
  {
    key: 't-1042',
    subject: 'Wrong size on order #1042',
    from: 'Priya Natarajan',
    label: 'Customers',
    date: at(1, '21:12'),
    unread: true,
    starred: true,
    messages: [
      { key: 'm1', author: 'Priya Natarajan', side: 'other', date: at(1, '20:47'), text: 'Hi! The trail jacket arrived today but it is a size L, and I ordered an M.' },
      { key: 'm2', author: ME, side: 'custom', date: at(1, '20:58'), text: 'Sorry about that, Priya. I can send an M today and a prepaid label for the L.' },
      { key: 'm3', author: 'Priya Natarajan', side: 'other', date: at(1, '21:12'), text: 'That would be great. Can it arrive before Friday? It is a gift.' },
    ],
    notes: [
      { key: 'n1', author: 'Tomás Herrera', date: at(1, '21:20'), text: 'Warehouse confirms we have M in stock. Express shipping is fine.', answers: [
        { key: 'n2', author: ME, custom: true, date: at(1, '21:24'), text: 'Thanks, I will upgrade it to express.' },
      ] },
    ],
  },
  {
    key: 't-1039',
    subject: 'Invoice INV-2026-0418 is overdue',
    from: 'Northwind Accounting',
    label: 'Billing',
    date: at(1, '18:30'),
    unread: true,
    starred: false,
    messages: [
      { key: 'm1', author: 'Northwind Accounting', side: 'other', date: at(1, '18:30'), text: 'Friendly reminder: invoice INV-2026-0418 for €2,480.00 was due on 10 December.' },
    ],
    notes: [],
  },
  {
    key: 't-1035',
    subject: 'Design review moved to Thursday',
    from: 'Jonas Becker',
    label: 'Team',
    date: at(1, '16:05'),
    unread: false,
    starred: false,
    messages: [
      { key: 'm1', author: 'Jonas Becker', side: 'other', date: at(1, '15:40'), text: 'Heads up: the checkout design review is now on Thursday at 11:00.' },
      { key: 'm2', author: ME, side: 'custom', date: at(1, '16:05'), text: 'Works for me. I will bring the new shipping step.' },
    ],
    notes: [],
  },
  {
    key: 't-1031',
    subject: 'Packaging quote for Q1',
    from: 'Helena Costa',
    label: 'Vendors',
    date: at(2, '11:18'),
    unread: false,
    starred: true,
    messages: [
      { key: 'm1', author: 'Helena Costa', side: 'other', date: at(2, '10:02'), text: 'Attached is our quote for 20,000 recycled mailer boxes, delivered in January.' },
      { key: 'm2', author: ME, side: 'custom', date: at(2, '11:18'), text: 'Thanks Helena. Could you add a price for 30,000 as well?' },
      { key: 'm3', author: 'Helena Costa', side: 'other', date: at(2, '11:40'), text: 'Of course, I will send it tomorrow morning.' },
    ],
    notes: [],
  },
  {
    key: 't-1027',
    subject: 'Can I change my delivery address?',
    from: 'Oliver Grant',
    label: 'Customers',
    date: at(4, '18:22'),
    unread: false,
    starred: false,
    messages: [
      { key: 'm1', author: 'Oliver Grant', side: 'other', date: at(4, '18:22'), text: 'I am moving next week. Can order #1027 go to my new flat instead?' },
      { key: 'm2', author: 'System', side: 'system', date: at(4, '18:30'), text: 'Address updated by Maya Lindqvist' },
    ],
    notes: [],
  },
  {
    key: 't-1020',
    subject: 'Welcome Aiko to the support team',
    from: 'Rachel Owens',
    label: 'Team',
    date: at(7, '09:00'),
    unread: false,
    starred: false,
    messages: [
      { key: 'm1', author: 'Rachel Owens', side: 'other', date: at(7, '09:00'), text: 'Please welcome Aiko, who joins support on Monday. Say hi in the team channel!' },
    ],
    notes: [],
  },
]

export const MAIL_ALERTS: readonly CenterNotification[] = [
  { key: 'a1', title: 'New message from Priya Natarajan', detail: 'Wrong size on order #1042', date: at(1, '21:12'), type: 'Mail', tone: 'accent', avatar: { name: 'Priya Natarajan' } },
  { key: 'a2', title: 'Invoice INV-2026-0418 is overdue', detail: '€2,480.00, due 10 December', date: at(1, '18:30'), type: 'Billing', tone: 'warning', actions: [{ key: 'pay', label: 'Pay now' }] },
  { key: 'a3', title: 'Jonas Becker mentioned you', detail: 'Design review moved to Thursday', date: at(1, '15:40'), type: 'Mentions', read: true, avatar: { name: 'Jonas Becker' } },
  { key: 'a4', title: 'Weekly export is ready', detail: '312 conversations, CSV', date: at(2, '06:00'), type: 'System', tone: 'success', read: true },
]

/** What people searched for before. */
export const RECENT_SEARCHES: readonly string[] = ['order #1042', 'from:Helena', 'invoice']
