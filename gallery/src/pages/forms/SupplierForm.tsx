import {
  Button,
  Card,
  CnaeField,
  FieldHint,
  FieldLabel,
  FieldRoot,
  fieldClasses,
  FieldTextArea,
  Fieldset,
  IbanField,
  InputGroup,
  isTaxIdValid,
  Stack,
  TaxIdField,
  TextField,
  useNotifications,
  validateCnae,
  validateIban,
  VatField,
  VatRateSelect,
  vatShapeProblem,
  type TaxId,
} from '@amset-ui/react'
import { useState, type FormEvent, type ReactNode } from 'react'

import { FormWithResult } from './FormWithResult'

interface Supplier {
  readonly legalName: string
  readonly taxId: TaxId | null
  readonly vat: string
  readonly iban: string
  readonly cnae: string
  readonly vatRate: number | null
  readonly paymentDays: string
  readonly notes: string
}

type SupplierErrors = Partial<Record<keyof Supplier, string>>

const EMPTY_SUPPLIER: Supplier = {
  legalName: 'Cafés del Sur S.L.', taxId: null, vat: '', iban: '', cnae: '', vatRate: 21, paymentDays: '30', notes: '',
}

function supplierErrors(supplier: Supplier): SupplierErrors {
  const errors: { -readonly [K in keyof Supplier]?: string } = {}
  if (supplier.legalName.trim() === '') errors.legalName = 'Enter the legal name.'
  if (supplier.taxId === null || !isTaxIdValid(supplier.taxId.type, supplier.taxId.value)) errors.taxId = 'Enter a valid tax ID.'
  if (supplier.vat !== '' && vatShapeProblem(supplier.vat) !== null) errors.vat = 'That VAT number does not look right.'
  if (!validateIban(supplier.iban)) errors.iban = 'Enter a valid IBAN.'
  if (supplier.cnae !== '' && !validateCnae(supplier.cnae)) errors.cnae = 'Enter a 4-digit activity code.'
  return errors
}

/** Register a new supplier: identity, tax and bank details, validated on submit. */
export function SupplierForm(): ReactNode {
  const notifications = useNotifications()
  const [supplier, setSupplier] = useState<Supplier>(EMPTY_SUPPLIER)
  const [errors, setErrors] = useState<SupplierErrors>({})
  const [sent, setSent] = useState<Supplier | null>(null)
  const set = <K extends keyof Supplier>(key: K) => (value: Supplier[K]): void => setSupplier((old) => ({ ...old, [key]: value }))
  const submit = (event: FormEvent<HTMLFormElement>): void => {
    event.preventDefault()
    const found = supplierErrors(supplier)
    setErrors(found)
    if (Object.keys(found).length > 0) return
    setSent(supplier)
    notifications.show({ title: 'Supplier saved', text: supplier.legalName, tone: 'success' })
  }
  return (
    <FormWithResult resultTitle="Supplier" result={sent}>
      <form onSubmit={submit} noValidate>
        <Card title="New supplier" subtitle="Who we buy from, and how we pay them" footer={<Button type="submit">Save supplier</Button>}>
          <SupplierFields supplier={supplier} errors={errors} set={set} />
        </Card>
      </form>
    </FormWithResult>
  )
}

type Setter = <K extends keyof Supplier>(key: K) => (value: Supplier[K]) => void

interface SupplierFieldsProps {
  readonly supplier: Supplier
  readonly errors: SupplierErrors
  readonly set: Setter
}

function SupplierFields({ supplier, errors, set }: SupplierFieldsProps): ReactNode {
  return (
    <Stack gap="lg">
      <Fieldset legend="Company" columns={2}>
        <TextField label="Legal name" required value={supplier.legalName} onChange={set('legalName')} error={errors.legalName} />
        <TaxIdField label="Tax ID" country="ES" required value={supplier.taxId} onChange={set('taxId')} error={errors.taxId} />
        <VatField label="EU VAT number" hint="Only for suppliers outside Spain" value={supplier.vat} onChange={set('vat')} error={errors.vat} />
        <CnaeField label="Activity code (CNAE)" value={supplier.cnae} onChange={set('cnae')} error={errors.cnae} />
      </Fieldset>
      <Fieldset legend="Payment" columns={2}>
        <IbanField label="IBAN" required value={supplier.iban} onChange={set('iban')} error={errors.iban} />
        <VatRateSelect label="VAT rate on their invoices" value={supplier.vatRate} onChange={set('vatRate')} />
        <InputGroup label="Payment terms" numeric start="Net" end="days" value={supplier.paymentDays} onChange={set('paymentDays')} />
      </Fieldset>
      {/* The field parts are unstyled on purpose: `fieldClasses()` and the library's own
          class names give them the same look as every other field. */}
      <FieldRoot className={fieldClasses({})} value={supplier.notes} onChange={set('notes')} hasHint>
        <FieldLabel>Internal notes</FieldLabel>
        <div className="amset-field__control">
          <FieldTextArea className="amset-field__entry" rows={3} placeholder="Delivery windows, contact person, anything the team should know" />
        </div>
        <FieldHint>Only visible to the purchasing team.</FieldHint>
      </FieldRoot>
    </Stack>
  )
}
