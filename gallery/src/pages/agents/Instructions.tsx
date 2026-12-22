import { Card, PromptTemplateEditor } from '@amset-ui/react'
import { useState, type ReactNode } from 'react'

import { PROMPT_TEMPLATE, PROMPT_VALUES, PROMPT_VARIABLES } from '../../data/agents'

const ROWS = 6

/** The agent's standing instructions, with the variables filled in for this week's run. */
export function Instructions(): ReactNode {
  const [template, setTemplate] = useState(PROMPT_TEMPLATE)
  const [values, setValues] = useState<Readonly<Record<string, string>>>(PROMPT_VALUES)
  return (
    <Card title="Instructions" subtitle="Used at the start of every run">
      <PromptTemplateEditor label="Agent instructions" value={template} onChange={setTemplate} variables={PROMPT_VARIABLES} values={values} onValuesChange={setValues} rows={ROWS} />
    </Card>
  )
}
