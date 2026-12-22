import { useState, type ReactNode } from 'react'
import {
  Button,
  Card,
  DataImportWizard,
  DownloadIcon,
  PageHeader,
  Stack,
  Table,
  Tag,
  useNotifications,
  type ImportOutcome,
  type ImportRecord,
  type ImportValue,
  type TableColumn,
} from '@amset-ui/react'
import { CONTACT_FIELDS, SAMPLE_CSV, SAMPLE_FILE_NAME } from '../data/import'

const BATCH_SIZE = 3

function text(value: ImportValue | undefined): string {
  return value === null || value === undefined ? '' : String(value)
}

const COLUMNS: readonly TableColumn<ImportRecord>[] = [
  { key: 'name', title: 'Name', value: (row) => text(row.values.name), sortable: true },
  { key: 'email', title: 'Email', value: (row) => text(row.values.email) },
  { key: 'company', title: 'Company', value: (row) => text(row.values.company), hideBelow: 'md' },
  { key: 'plan', title: 'Plan', render: (row) => <Tag variant="soft">{text(row.values.plan)}</Tag> },
  { key: 'seats', title: 'Seats', value: (row) => text(row.values.seats), numeric: true, align: 'end' },
  { key: 'line', title: 'File row', value: (row) => row.line, numeric: true, align: 'end', hideBelow: 'lg' },
]

/** Offers the sample file as a real download, built in the browser. */
function downloadSample(): void {
  const url = URL.createObjectURL(new Blob([SAMPLE_CSV], { type: 'text/csv' }))
  const link = document.createElement('a')
  link.href = url
  link.download = SAMPLE_FILE_NAME
  link.click()
  URL.revokeObjectURL(url)
}

export default function ImportPage(): ReactNode {
  const [contacts, setContacts] = useState<readonly ImportRecord[]>([])
  const notifications = useNotifications()

  // The wizard sends rows in batches; a real app would POST each batch and return what the server rejected.
  const save = (records: readonly ImportRecord[]): ImportOutcome => {
    setContacts((all) => [...all, ...records])
    return { imported: records.length }
  }
  const finished = (outcome: ImportOutcome): void => {
    notifications.show({ title: `${outcome.imported ?? 0} contacts imported`, tone: 'success' })
  }

  return (
    <>
      <PageHeader
        title="Import"
        description="Bring contacts from a CSV or Excel file: match columns, fix wrong cells in place and import in batches."
        actions={
          <Button variant="outline" startIcon={<DownloadIcon />} onPress={downloadSample}>
            Sample file
          </Button>
        }
      />
      <Stack gap="lg">
        <Card title="Import contacts">
          <DataImportWizard label="Import contacts" fields={CONTACT_FIELDS} onImport={save} onDone={finished} batchSize={BATCH_SIZE} decimal="." />
        </Card>
        <Table
          label="Imported contacts"
          columns={COLUMNS}
          rows={contacts}
          rowKey={(row) => `${row.line}-${text(row.values.email)}`}
          emptyMessage="Nothing imported yet. Download the sample file and drop it on the wizard."
        />
      </Stack>
    </>
  )
}
