import type { AnchorSection, CookieCategory, FooterLink, FooterSection } from '@amset-ui/react'

/** The help-center article: "How Northwind cut its invoicing time in half". */
export const ARTICLE = {
  title: 'How Northwind cut its invoicing time in half',
  summary: 'A case study from the finance team: what slowed month-end billing down, what we changed and what it saved.',
  url: 'https://help.northwind.example/stories/invoicing-time-in-half',
  published: '2026-12-15',
  readingMinutes: 8,
} as const

export const ARTICLE_SECTIONS: readonly AnchorSection[] = [
  { key: 'the-problem', label: 'The problem' },
  { key: 'what-we-changed', label: 'What we changed' },
  { key: 'templates', label: 'One template per customer', level: 2 },
  { key: 'reconciliation', label: 'Automatic reconciliation', level: 2 },
  { key: 'shortcuts', label: 'Keyboard shortcuts' },
  { key: 'results', label: 'The results' },
  { key: 'offices', label: 'Rolling it out to every office' },
  { key: 'faq', label: 'Frequently asked questions' },
]

export interface Author {
  readonly key: string
  readonly name: string
  readonly role: string
  readonly office: string
  readonly bio: string
  readonly articles: number
}

export const AUTHORS: readonly Author[] = [
  {
    key: 'lucia',
    name: 'Lucía Romero',
    role: 'Head of Finance Operations',
    office: 'Madrid',
    bio: 'Runs billing and collections for Northwind across four countries. Previously at a Big Four audit firm.',
    articles: 12,
  },
  {
    key: 'tom',
    name: 'Tom Becker',
    role: 'Product Engineer, Billing',
    office: 'Berlin',
    bio: 'Builds the invoicing tools the finance team uses every day, including the reconciliation engine.',
    articles: 5,
  },
]

/** The words the article highlights wherever they appear in a paragraph. */
export const GLOSSARY_TERMS: readonly string[] = ['month-end close', 'reconciliation', 'credit note']

export interface Shortcut {
  readonly keys: string
  readonly action: string
}

export const SHORTCUTS: readonly Shortcut[] = [
  { keys: 'mod+k', action: 'Open the command palette and jump to any customer' },
  { keys: 'mod+shift+i', action: 'Create an invoice from the open customer\'s template' },
  { keys: 'mod+enter', action: 'Approve the invoice and send it' },
  { keys: 'g r', action: 'Go to the reconciliation queue' },
  { keys: 'alt+arrowdown', action: 'Next unmatched bank payment' },
]

export interface Office {
  readonly code: string
  readonly city: string
  readonly country: string
  readonly team: string
  readonly liveSince: string
}

export const OFFICES: readonly Office[] = [
  { code: 'ES', city: 'Madrid', country: 'Spain', team: '9 people in finance', liveSince: 'Live since September' },
  { code: 'PT', city: 'Lisbon', country: 'Portugal', team: '4 people in finance', liveSince: 'Live since October' },
  { code: 'DE', city: 'Berlin', country: 'Germany', team: '6 people in finance', liveSince: 'Live since November' },
  { code: 'GB', city: 'London', country: 'United Kingdom', team: '5 people in finance', liveSince: 'Going live in January' },
]

export interface Faq {
  readonly key: string
  readonly question: string
  readonly answer: string
}

export const FAQS: readonly Faq[] = [
  {
    key: 'existing',
    question: 'Do we have to rebuild our existing invoice templates?',
    answer: 'No. Every template you already have is imported as is. You only add the customer-specific fields (purchase order, cost center) the first time you bill that customer.',
  },
  {
    key: 'vat',
    question: 'How is VAT handled for customers in other EU countries?',
    answer: 'The template reads the customer\'s VAT ID. A valid ID from another EU country switches the line to the reverse-charge rate and adds the legal note automatically.',
  },
  {
    key: 'mistakes',
    question: 'What happens if an invoice goes out with a mistake?',
    answer: 'You issue a credit note from the invoice itself. It keeps the numbering intact and links both documents, so auditors see the full history.',
  },
  {
    key: 'bank',
    question: 'Which banks does automatic reconciliation support?',
    answer: 'Any bank that exports CAMT.053 or a CSV statement. Northwind uses BBVA, Millennium BCP, Deutsche Bank and Barclays today.',
  },
]

const legal = (key: string, label: string): FooterLink => ({ key, label, href: `#${key}` })

export const FOOTER_SECTIONS: readonly FooterSection[] = [
  {
    key: 'product',
    title: 'Product',
    links: [
      { key: 'invoicing', label: 'Invoicing', href: '/invoices' },
      { key: 'customers', label: 'Customers', href: '/customers' },
      { key: 'analytics', label: 'Analytics', href: '/analytics' },
    ],
  },
  {
    key: 'help',
    title: 'Help center',
    links: [
      { key: 'guides', label: 'Guides', href: '/article' },
      { key: 'status', label: 'System status', href: 'https://status.northwind.example' },
      { key: 'contact', label: 'Contact support', href: 'mailto:support@northwind.example' },
    ],
  },
  {
    key: 'company',
    title: 'Company',
    links: [
      { key: 'about', label: 'About Northwind', href: '/team' },
      { key: 'careers', label: 'Careers', href: 'https://northwind.example/careers' },
    ],
  },
]

export const FOOTER_LEGAL: readonly FooterLink[] = [
  legal('legal-notice', 'Legal notice'),
  legal('privacy', 'Privacy'),
  legal('cookies', 'Cookies'),
]

export const COOKIE_CATEGORIES: readonly CookieCategory[] = [
  { key: 'necessary', label: 'Strictly necessary', description: 'Keep you signed in and remember this choice.', required: true },
  { key: 'analytics', label: 'Analytics', description: 'Tell us which help articles are read, so we can improve them.' },
  { key: 'marketing', label: 'Marketing', description: 'Show Northwind events and webinars on other sites.' },
]
