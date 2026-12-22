import { Card, PivotTable, type PivotField, type PivotLayout } from '@amset-ui/react'
import { useState, type ReactNode } from 'react'

import { SALES, type SaleRow } from '../../data/analytics'
import { euros } from '../../data/today'

const FIELDS: readonly PivotField<SaleRow>[] = [
  { key: 'rep', title: 'Sales rep' },
  { key: 'region', title: 'Region' },
  { key: 'product', title: 'Product' },
  { key: 'month', title: 'Month' },
  { key: 'amount', title: 'Amount' },
]

const REP_FIELD: PivotField<SaleRow> = { key: 'rep', title: 'Sales rep' }
const REGION_FIELD: PivotField<SaleRow> = { key: 'region', title: 'Region' }
const AMOUNT_FIELD: PivotField<SaleRow> = { key: 'amount', title: 'Amount' }

function titleOf(key: string): string {
  return FIELDS.find((field) => field.key === key)?.title ?? key
}

/** Closed deals in Q4, crossed any way: drag fields between rows, columns and values. */
export function SalesPivot(): ReactNode {
  const [layout, setLayout] = useState<PivotLayout | null>(null)
  const rowsLabel = layout && layout.rows.length > 0 ? layout.rows.map(titleOf).join(', ') : 'Sales rep'
  return (
    <Card title="Closed deals in Q4" subtitle={`Rows: ${rowsLabel}. Drag the fields to cross the deals another way.`}>
      <PivotTable
        label="Q4 closed deals by sales rep and region"
        rows={SALES}
        fields={FIELDS}
        rowField={REP_FIELD}
        columnField={REGION_FIELD}
        measure={AMOUNT_FIELD}
        aggregate="sum"
        format={euros}
        onLayoutChange={setLayout}
      />
    </Card>
  )
}
