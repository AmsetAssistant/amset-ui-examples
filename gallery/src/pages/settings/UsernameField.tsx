import { FieldError, FieldHint, FieldInput, FieldLabel, FieldRoot, fieldClasses } from '@amset-ui/react'
import type { ReactNode } from 'react'

interface UsernameFieldProps {
  readonly value: string
  readonly onChange: (value: string) => void
  readonly error: string | undefined
}

/**
 * A field built from the same pieces every library field uses: FieldRoot links
 * the label, the hint and FieldError to the input, so it looks and sounds the same.
 */
export function UsernameField({ value, onChange, error }: UsernameFieldProps): ReactNode {
  return (
    <FieldRoot className={fieldClasses({})} value={value} onChange={onChange} required hasHint hasError={error !== undefined} invalid={error !== undefined}>
      <FieldLabel required>Username</FieldLabel>
      <div className="amset-field__control">
        <FieldInput className="amset-field__entry" autoComplete="username" spellCheck={false} />
      </div>
      <FieldHint>Lowercase letters, numbers and dots. People mention you with it.</FieldHint>
      <FieldError error={error} />
    </FieldRoot>
  )
}
