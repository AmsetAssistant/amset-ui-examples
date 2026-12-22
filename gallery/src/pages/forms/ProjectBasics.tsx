import {
  Button,
  Cascader,
  ColorPanel,
  Combobox,
  EditableText,
  EmojiPicker,
  Fieldset,
  Grid,
  MultiSelect,
  Stack,
  TagsInput,
  Text,
  TreeSelect,
} from '@amset-ui/react'
import type { ReactNode } from 'react'

import { CLIENTS, DEPARTMENTS, OFFICES, TAG_SUGGESTIONS, TEAMMATES } from '../../data/forms'
import type { ProjectErrors, ProjectRequest, ProjectSetter } from './projectRequest'

const MAX_TAG_LENGTH = 20
const BRAND_SAMPLES: readonly string[] = ['#2563eb', '#0f766e', '#b45309', '#be123c', '#7c3aed']

function tagProblem(tag: string): string | null {
  return tag.length > MAX_TAG_LENGTH ? 'Keep tags under 20 characters.' : null
}

interface ProjectBasicsProps {
  readonly project: ProjectRequest
  readonly errors: ProjectErrors
  readonly set: ProjectSetter
}

/** Name, icon, colour, client and who works on it. */
export function ProjectBasics({ project, errors, set }: ProjectBasicsProps): ReactNode {
  return (
    <Stack gap="lg">
      <Stack direction="row" align="center" gap="sm">
        <EmojiPicker label="Project icon" onSelect={(emoji) => set('icon')(emoji)} trigger={<Button variant="outline" aria-label="Change the project icon">{project.icon}</Button>} />
        <EditableText label="Project name" weight="bold" value={project.name} onChange={set('name')} validate={(text) => (text.trim() === '' ? 'Give the project a name.' : undefined)} />
      </Stack>
      <Fieldset legend="Client and team" columns={2}>
        <Combobox label="Client" required options={CLIENTS} selectedKey={project.client} onSelectionChange={set('client')} error={errors.client} />
        <MultiSelect label="Team" required options={TEAMMATES} value={project.team} onChange={set('team')} error={errors.team} />
        <TreeSelect label="Departments involved" selection="multiple" branches={DEPARTMENTS} value={project.departments} onChange={(keys: readonly string[]) => set('departments')(keys)} />
        <Cascader label="Office" options={OFFICES} levelLabels={['Country', 'City', 'Office']} value={project.office} onChange={set('office')} />
      </Fieldset>
      <Grid columns={2} gap="lg" min="15rem">
        <TagsInput label="Tags" hint="Press Enter after each tag" suggestions={TAG_SUGGESTIONS} validate={tagProblem} value={project.tags} onChange={set('tags')} />
        <Stack gap="sm">
          <Text weight="medium">Project colour</Text>
          <ColorPanel color={project.color} onChange={set('color')} format="hex" samples={BRAND_SAMPLES} />
        </Stack>
      </Grid>
    </Stack>
  )
}
