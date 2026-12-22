import type { ImportField, ImportValue } from '@amset-ui/react'

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

function validEmail(value: ImportValue): string | null {
  return typeof value === 'string' && EMAIL_PATTERN.test(value) ? null : 'This is not a valid email address'
}

/** What the app expects from the file. Column names in the file may differ: aliases help matching. */
export const CONTACT_FIELDS: readonly ImportField[] = [
  { key: 'name', label: 'Full name', required: true, aliases: ['Name', 'Contact'] },
  { key: 'email', label: 'Email', required: true, unique: true, aliases: ['E-mail', 'Mail'], validate: validEmail },
  { key: 'company', label: 'Company', aliases: ['Organization', 'Account'] },
  {
    key: 'plan',
    label: 'Plan',
    type: 'list',
    options: [
      { value: 'free', label: 'Free' },
      { value: 'pro', label: 'Pro', aliases: ['Professional'] },
      { value: 'enterprise', label: 'Enterprise', aliases: ['Business'] },
    ],
  },
  { key: 'seats', label: 'Seats', type: 'number' },
  { key: 'since', label: 'Customer since', type: 'date', aliases: ['Signup date', 'Created'] },
  { key: 'active', label: 'Active', type: 'boolean' },
]

/** A sample file with a couple of mistakes on purpose, so the review step has something to show. */
export const SAMPLE_CSV = [
  'Name,E-mail,Organization,Plan,Seats,Signup date,Active',
  'Amelia Ward,amelia@harborfoods.com,Harbor Foods,Pro,12,2025-03-14,yes',
  'Noah Patel,noah@lumenlabs.io,Lumen Labs,Enterprise,80,2024-11-02,yes',
  'Chloe Martin,chloe@brightpath.org,Brightpath,Free,1,2026-06-21,no',
  'Ethan Brooks,ethan.brooks,Copperline,Professional,5,2025-09-30,yes',
  'Sofia Rossi,sofia@vela.design,Vela Design,Business,24,2023-01-17,yes',
  'Liam Novak,liam@northwind.dev,Northwind,Platinum,3,2026-02-08,yes',
  'Amelia Ward,amelia@harborfoods.com,Harbor Foods,Pro,12,2025-03-14,yes',
].join('\n')

export const SAMPLE_FILE_NAME = 'contacts-sample.csv'
