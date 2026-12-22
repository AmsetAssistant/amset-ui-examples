import { Accordion, Card, FilterGroup, Stack, type FacetOption } from '@amset-ui/react'
import type { ReactNode } from 'react'

import type { Customer } from '../../data/customers'
import { FACET_KEYS, FACET_TITLES, FACET_VALUES, type FacetKey, type Facets } from './filters'

interface CustomerFacetsProps {
  /** The rows the counts are made from: the ones left by the search bar. */
  readonly rows: readonly Customer[]
  readonly facets: Facets
  readonly onChange: (facets: Facets) => void
  /** On narrow screens the filters fold away, so the table is the first thing you see. */
  readonly collapsible?: boolean
}

function optionsFor(key: FacetKey, rows: readonly Customer[]): readonly FacetOption[] {
  return FACET_VALUES[key].map((value) => ({
    key: value,
    label: value,
    count: rows.filter((row) => row[key] === value).length,
  }))
}

function activeCount(facets: Facets): number {
  return FACET_KEYS.reduce((total, key) => total + facets[key].length, 0)
}

/** The filters: one FilterGroup of checkboxes, with counts, per facet. A side column when wide, folded when narrow. */
export function CustomerFacets({ rows, facets, onChange, collapsible = false }: CustomerFacetsProps): ReactNode {
  const groups = (
    <Stack gap="lg">
      {FACET_KEYS.map((key) => (
        <FilterGroup
          key={key}
          title={FACET_TITLES[key]}
          options={optionsFor(key, rows)}
          value={facets[key]}
          onChange={(keys) => onChange({ ...facets, [key]: keys })}
          size="sm"
          withClear
        />
      ))}
    </Stack>
  )
  if (!collapsible) {
    return (
      <Card title="Filters" size="sm">
        {groups}
      </Card>
    )
  }
  const active = activeCount(facets)
  return (
    <Accordion
      size="sm"
      bordered
      sections={[{ key: 'filters', title: 'Filters', summary: active === 0 ? 'Status, plan and owner' : `${active} selected`, content: groups }]}
    />
  )
}
