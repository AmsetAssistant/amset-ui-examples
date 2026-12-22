import { Card, DataMappingEditor, Stack, Text, unmappedRequired, type DataMapping } from '@amset-ui/react'
import { useState, type ReactNode } from 'react'

import { EXPORT_COLUMNS, INITIAL_MAPPING, REPORT_FIELDS } from '../../data/agents'

/** How the columns of the store's order export feed the report. Required fields left out are called out. */
export function OrderMapping(): ReactNode {
  const [mapping, setMapping] = useState<DataMapping>(INITIAL_MAPPING)
  const missing = unmappedRequired(mapping, REPORT_FIELDS)
  return (
    <Card title="Order data" subtitle="Columns of the store export the agent reads">
      <Stack gap="md">
        <DataMappingEditor label="Order export to report fields" sources={EXPORT_COLUMNS} targets={REPORT_FIELDS} value={mapping} onChange={setMapping} joinable />
        <Text size="sm" ink="secondary">
          {missing.length === 0 ? 'Every required field has a column.' : `Still missing: ${missing.map((field) => field.label).join(', ')}.`}
        </Text>
      </Stack>
    </Card>
  )
}
