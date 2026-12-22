import { Alert, Button, Card, Stack, useNotifications } from '@amset-ui/react'
import { useState, type FormEvent, type ReactNode } from 'react'

import { FormWithResult } from './FormWithResult'
import { ProjectBasics } from './ProjectBasics'
import { INITIAL_PROJECT, projectErrors, projectPayload, type ProjectErrors, type ProjectRequest } from './projectRequest'
import { ProjectScope } from './ProjectScope'

/** Ask for a new client project: who, what, where and how much. */
export function ProjectRequestForm(): ReactNode {
  const notifications = useNotifications()
  const [project, setProject] = useState<ProjectRequest>(INITIAL_PROJECT)
  const [errors, setErrors] = useState<ProjectErrors>({})
  const [sent, setSent] = useState<unknown>(null)
  const set = <K extends keyof ProjectRequest>(key: K) => (value: ProjectRequest[K]): void => setProject((old) => ({ ...old, [key]: value }))
  const submit = (event: FormEvent<HTMLFormElement>): void => {
    event.preventDefault()
    const found = projectErrors(project)
    setErrors(found)
    if (Object.keys(found).length > 0) return
    setSent(projectPayload(project))
    notifications.show({ title: 'Project requested', text: `${project.icon} ${project.name}`, tone: 'success' })
  }
  const errorCount = Object.keys(errors).length
  return (
    <FormWithResult resultTitle="Project request" result={sent}>
      <form onSubmit={submit} noValidate>
        <Card title="Project request" subtitle="Sent to the delivery board for approval" footer={<Button type="submit">Send request</Button>}>
          <Stack gap="xl">
            {errorCount > 0 && <Alert tone="error">{`Fix ${errorCount} ${errorCount === 1 ? 'field' : 'fields'} before sending.`}</Alert>}
            <ProjectBasics project={project} errors={errors} set={set} />
            <ProjectScope project={project} errors={errors} set={set} />
          </Stack>
        </Card>
      </form>
    </FormWithResult>
  )
}
