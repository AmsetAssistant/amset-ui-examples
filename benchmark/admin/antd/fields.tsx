import { type ReactNode } from 'react'
import { Form } from 'antd'

interface FieldProps {
  readonly id: string
  readonly label: string
  readonly error?: string | undefined
  readonly required?: boolean
  /** A field in a toolbar gives up the bottom margin that separates the rows of a form. */
  readonly inline?: boolean
  readonly children: ReactNode
}

const NO_MARGIN = { marginBottom: 0 }

function helpId(id: string): string {
  return `${id}-help`
}

/** antd does not link the label to the field or flag the error if the `Form.Item` has no `name`: done by hand. */
export function fieldProps(id: string, error?: string): Record<string, string | boolean> {
  return error === undefined ? { id } : { id, 'aria-invalid': true, 'aria-describedby': helpId(id) }
}

/** A form item whose value lives outside the form of the library: the label points at the control by its `id`. */
export function Field({ id, label, error, required = false, inline = false, children }: FieldProps): ReactNode {
  return (
    <Form.Item label={label} htmlFor={id} required={required} validateStatus={error === undefined ? '' : 'error'}
      {...(inline ? { style: NO_MARGIN } : {})}
      help={error === undefined ? undefined : <span id={helpId(id)}>{error}</span>}>
      {children}
    </Form.Item>
  )
}

/**
 * antd draws the required asterisk BEFORE the label with `::before`, and the browser reads generated content as part
 * of the accessible name ("* Estado"). Its documented `requiredMark` function puts it after the label and hides it
 * from the accessible name, which is where the other four libraries leave it.
 */
export function requiredMark(label: ReactNode, info: { readonly required: boolean }): ReactNode {
  return info.required ? <>{label}<span aria-hidden> *</span></> : label
}
