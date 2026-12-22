import { PageHeader, Stack, Tabs } from '@amset-ui/react'
import type { ReactNode } from 'react'

import { OnboardingWizard } from './forms/OnboardingWizard'
import { PayrollForm } from './forms/PayrollForm'
import { PlanOptions } from './forms/PlanOptions'
import { ProjectRequestForm } from './forms/ProjectRequestForm'
import { SegmentBuilder } from './forms/SegmentBuilder'
import { SupplierForm } from './forms/SupplierForm'
import { SurveyForms } from './forms/SurveyForms'

/** Real forms from the back office, one per tab, each validated and showing what it sends. */
export default function FormsPage(): ReactNode {
  return (
    <Stack gap="lg">
      <PageHeader title="Form fields" description="Every field: numbers, dates, tags, IBAN and tax IDs, signature, surveys and a query builder." />
      <Tabs
        label="Forms"
        keepMounted
        tabs={[
          { key: 'supplier', label: 'New supplier', content: <SupplierForm /> },
          { key: 'payroll', label: 'Car & payroll', content: <PayrollForm /> },
          { key: 'project', label: 'Project request', content: <ProjectRequestForm /> },
          { key: 'plan', label: 'Plan options', content: <PlanOptions /> },
          { key: 'survey', label: 'Surveys', content: <SurveyForms /> },
          { key: 'segment', label: 'Segment builder', content: <SegmentBuilder /> },
          { key: 'onboarding', label: 'Onboarding', content: <OnboardingWizard /> },
        ]}
      />
    </Stack>
  )
}
