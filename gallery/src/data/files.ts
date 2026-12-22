import type { FileEntry } from '@amset-ui/react'

/** A stored item: a FileEntry plus the folder it lives in (`null` for the root). */
export interface StoredFile extends FileEntry {
  readonly parent: string | null
}

export const ROOT_FOLDER = 'root'
export const ROOT_LABEL = 'Northwind Studio'

const KB = 1024
const MB = KB * KB

export const INITIAL_FILES: readonly StoredFile[] = [
  { id: 'clients', name: 'Clients', kind: 'folder', parent: null, modified: '2026-12-11T09:12:00' },
  { id: 'finance', name: 'Finance', kind: 'folder', parent: null, modified: '2026-12-14T17:40:00' },
  { id: 'brand', name: 'Brand assets', kind: 'folder', parent: null, modified: '2026-11-28T12:05:00' },
  { id: 'contracts', name: 'Contracts', kind: 'folder', parent: 'clients', modified: '2026-12-02T10:30:00' },
  { id: 'proposal', name: 'Proposal - Harbor Foods.pdf', kind: 'file', parent: 'clients', size: 2.4 * MB, mime: 'application/pdf', modified: '2026-12-10T16:20:00' },
  { id: 'kickoff', name: 'Kickoff notes.docx', kind: 'file', parent: 'clients', size: 86 * KB, mime: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document', modified: '2026-12-09T11:02:00' },
  { id: 'nda', name: 'NDA - Lumen Labs.pdf', kind: 'file', parent: 'contracts', size: 412 * KB, mime: 'application/pdf', modified: '2026-11-30T08:45:00' },
  { id: 'budget', name: 'Budget 2027.xlsx', kind: 'file', parent: 'finance', size: 158 * KB, mime: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet', modified: '2026-12-14T17:40:00' },
  { id: 'q4', name: 'Q4 report.pdf', kind: 'file', parent: 'finance', size: 1.1 * MB, mime: 'application/pdf', modified: '2026-12-12T09:00:00' },
  { id: 'logo', name: 'Logo.svg', kind: 'file', parent: 'brand', size: 12 * KB, mime: 'image/svg+xml', modified: '2026-11-28T12:05:00' },
  { id: 'palette', name: 'Palette.png', kind: 'file', parent: 'brand', size: 340 * KB, mime: 'image/png', modified: '2026-11-27T15:44:00' },
  { id: 'signed', name: 'Signed', kind: 'folder', parent: 'contracts', modified: '2026-12-05T13:10:00' },
  { id: 'msa', name: 'Master agreement - Harbor Foods.pdf', kind: 'file', parent: 'signed', size: 640 * KB, mime: 'application/pdf', modified: '2026-12-05T13:10:00' },
  { id: 'invoices-2026', name: 'Invoices 2026', kind: 'folder', parent: 'finance', modified: '2026-12-13T10:00:00' },
  { id: 'inv-1042', name: 'INV-1042.pdf', kind: 'file', parent: 'invoices-2026', size: 96 * KB, mime: 'application/pdf', modified: '2026-12-13T10:00:00' },
  { id: 'inv-1041', name: 'INV-1041.pdf', kind: 'file', parent: 'invoices-2026', size: 94 * KB, mime: 'application/pdf', modified: '2026-12-01T09:30:00' },
  { id: 'photos', name: 'Photography', kind: 'folder', parent: 'brand', modified: '2026-11-25T16:00:00' },
  { id: 'store-front', name: 'Store front.jpg', kind: 'file', parent: 'photos', size: 4.2 * MB, mime: 'image/jpeg', modified: '2026-11-25T16:00:00' },
  { id: 'roadmap', name: 'Roadmap.md', kind: 'file', parent: null, size: 6 * KB, mime: 'text/markdown', modified: '2026-12-15T08:10:00' },
  { id: 'demo', name: 'Product demo.mp4', kind: 'file', parent: null, size: 48 * MB, mime: 'video/mp4', modified: '2026-12-08T18:30:00' },
  { id: 'pricing', name: 'Pricing 2027.xlsx', kind: 'file', parent: null, size: 184 * KB, mime: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet', modified: '2026-12-12T11:20:00' },
  { id: 'deck', name: 'Sales deck.pdf', kind: 'file', parent: null, size: 7 * MB, mime: 'application/pdf', modified: '2026-12-10T16:45:00' },
  { id: 'offsite', name: 'Team offsite.jpg', kind: 'file', parent: null, size: 3 * MB, mime: 'image/jpeg', modified: '2026-12-02T10:05:00' },
  { id: 'contract', name: 'Contract template.docx', kind: 'file', parent: null, size: 96 * KB, mime: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document', modified: '2026-11-30T09:40:00' },
  { id: 'export', name: 'Customers export.csv', kind: 'file', parent: null, size: 412 * KB, mime: 'text/csv', modified: '2026-12-14T19:15:00' },
]
