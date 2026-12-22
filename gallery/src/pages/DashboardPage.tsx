import { DashboardBuilder, ExportButton, PageHeader, Stack, type DashboardWidget } from '@amset-ui/react'
import { useState, type ReactNode } from 'react'

import { INITIAL_WIDGETS, WIDGET_KINDS } from '../data/dashboard'
import { KpiCards } from './dashboard/KpiCards'
import { WidgetBody } from './dashboard/WidgetBody'

const REPORT_ID = 'dashboard-report'

/** ExportButton takes a ref or a function that finds the element to export. */
function findReport(): HTMLElement | null {
  return document.getElementById(REPORT_ID)
}

/** A sales dashboard: KPIs on top and a grid of widgets each person can move, resize, remove and add. */
export default function DashboardPage(): ReactNode {
  const [widgets, setWidgets] = useState<readonly DashboardWidget[]>(INITIAL_WIDGETS)
  return (
    <Stack gap="lg">
      <PageHeader
        title="Dashboard"
        description="How the business is doing this month. Press “Edit the dashboard” to move, resize or add widgets."
        actions={<ExportButton target={findReport} filename="dashboard-december-2026" formats={['png', 'pdf']} label="Export" />}
      />
      <Stack gap="lg" id={REPORT_ID}>
        <KpiCards />
        <DashboardBuilder
          label="Sales overview"
          widgets={widgets}
          onChange={setWidgets}
          kinds={WIDGET_KINDS}
          renderWidget={(widget) => <WidgetBody widget={widget} />}
        />
      </Stack>
    </Stack>
  )
}
