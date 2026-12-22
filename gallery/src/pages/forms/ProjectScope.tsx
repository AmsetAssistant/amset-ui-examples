import { Fieldset, MentionField, NumberField, RepeatableField, Stack, TextField, TransferList } from '@amset-ui/react'
import type { ReactNode } from 'react'

import { MENTION_PEOPLE, MODULES, type Deliverable } from '../../data/forms'
import type { ProjectErrors, ProjectRequest, ProjectSetter } from './projectRequest'

const MAX_DELIVERABLES = 6

function newDeliverable(): Deliverable {
  return { name: '', owner: '' }
}

interface DeliverableRowProps {
  readonly item: Deliverable
  readonly label: string
  readonly update: (item: Deliverable) => void
}

function DeliverableRow({ item, label, update }: DeliverableRowProps): ReactNode {
  return (
    <Fieldset legend={label} hiddenLegend columns={2}>
      <TextField label={`${label}: name`} value={item.name} onChange={(name) => update({ ...item, name })} />
      <TextField label={`${label}: owner`} value={item.owner} onChange={(owner) => update({ ...item, owner })} />
    </Fieldset>
  )
}

interface ProjectScopeProps {
  readonly project: ProjectRequest
  readonly errors: ProjectErrors
  readonly set: ProjectSetter
}

/** What gets built, for how much, and the brief for the team. */
export function ProjectScope({ project, errors, set }: ProjectScopeProps): ReactNode {
  return (
    <Stack gap="lg">
      <MentionField label="Brief" hint="Type @ to mention someone" rows={3} options={MENTION_PEOPLE} value={project.brief} onChange={set('brief')} />
      <RepeatableField<Deliverable>
        label="Deliverables"
        addLabel="Add deliverable"
        max={MAX_DELIVERABLES}
        reorderable
        value={project.deliverables}
        onChange={set('deliverables')}
        createItem={newDeliverable}
        itemLabel={(_item, index) => `Deliverable ${index + 1}`}
        renderItem={(item, { label, update }) => <DeliverableRow item={item} label={label} update={update} />}
        error={errors.deliverables}
      />
      <TransferList label="Modules in scope" availableLabel="Available" selectedLabel="In scope" search items={MODULES} selected={project.modules} onChange={set('modules')} />
      <NumberField
        label="Budget"
        required
        minValue={0}
        step={1000}
        formatOptions={{ style: 'currency', currency: 'EUR', maximumFractionDigits: 0 }}
        value={project.budget}
        onChange={set('budget')}
        error={errors.budget}
      />
    </Stack>
  )
}
