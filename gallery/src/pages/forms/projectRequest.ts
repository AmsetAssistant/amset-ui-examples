import { DEFAULT_COLOR, textColor, type CascaderPath, type EditableColor } from '@amset-ui/react'

import { INITIAL_DELIVERABLES, type Deliverable } from '../../data/forms'

export interface ProjectRequest {
  readonly name: string
  readonly icon: string
  readonly color: EditableColor
  readonly client: string | null
  readonly team: readonly string[]
  readonly departments: readonly string[]
  readonly office: CascaderPath
  readonly tags: readonly string[]
  readonly brief: string
  readonly deliverables: readonly Deliverable[]
  readonly modules: readonly string[]
  readonly budget: number
}

export type ProjectErrors = Partial<Record<keyof ProjectRequest, string>>

export type ProjectSetter = <K extends keyof ProjectRequest>(key: K) => (value: ProjectRequest[K]) => void

/** The project colour starts as the library's default blue. */
function startColor(): EditableColor {
  const color = textColor(DEFAULT_COLOR)
  if (color === null) throw new Error('The default colour does not parse')
  return color
}

export const INITIAL_PROJECT: ProjectRequest = {
  name: 'Northwind web shop relaunch',
  icon: '🛒',
  color: startColor(),
  client: 'ernst',
  team: ['janet', 'margaret'],
  departments: ['web', 'design'],
  office: ['es', 'mad', 'mad-hq'],
  tags: ['website', 'migration'],
  brief: 'Kick-off with @Andrew Fuller next week. ',
  deliverables: INITIAL_DELIVERABLES,
  modules: ['catalog', 'checkout'],
  budget: 48000,
}

const MIN_BUDGET = 5000

export function projectErrors(project: ProjectRequest): ProjectErrors {
  const errors: { -readonly [K in keyof ProjectRequest]?: string } = {}
  if (project.name.trim() === '') errors.name = 'Give the project a name.'
  if (project.client === null) errors.client = 'Choose the client.'
  if (project.team.length === 0) errors.team = 'Add at least one person.'
  if (project.modules.length === 0) errors.modules = 'Choose at least one module.'
  if (project.budget < MIN_BUDGET) errors.budget = 'The minimum budget is €5,000.'
  if (project.deliverables.some((item) => item.name.trim() === '')) errors.deliverables = 'Every deliverable needs a name.'
  return errors
}

/** The request as JSON: the colour goes as its hex code. */
export function projectPayload(project: ProjectRequest): unknown {
  return { ...project, color: project.color.toString('hex') }
}
