import type { InvoiceLine } from '@amset-ui/react'

import { dayFromToday } from './today'

export type InvoiceStatus = 'Draft' | 'Sent' | 'Paid' | 'Overdue'

export const INVOICE_STATUSES: readonly InvoiceStatus[] = ['Draft', 'Sent', 'Paid', 'Overdue']

export interface Invoice {
  readonly id: string
  readonly number: string
  readonly customer: string
  /** Spanish tax ID (CIF) of the customer. */
  readonly taxId: string
  readonly city: string
  /** `YYYY-MM-DD` */
  readonly issued: string
  readonly due: string
  readonly status: InvoiceStatus
  readonly lines: readonly InvoiceLine[]
}

const HOURLY_RATE = 85
const STANDARD_VAT = 21
const REDUCED_VAT = 10

function line(id: string, description: string, quantity: number, unitPrice: number, vatRate = STANDARD_VAT, discount = 0): InvoiceLine {
  return { id, description, quantity, unitPrice, discount, vatRate, withholding: 0 }
}

export const INVOICES: readonly Invoice[] = [
  {
    id: 'i-0421', number: 'INV-2026-0421', customer: 'Sol y Sombra Hotels', taxId: 'B84123454', city: 'Seville',
    issued: dayFromToday(0), due: dayFromToday(30), status: 'Draft',
    lines: [
      line('l1', 'Booking engine – yearly licence', 1, 4_800),
      line('l2', 'Onboarding workshop (hours)', 12, HOURLY_RATE),
      line('l3', 'Staff training lunch', 1, 340, REDUCED_VAT),
    ],
  },
  {
    id: 'i-0420', number: 'INV-2026-0420', customer: 'Mercado Verde Grocers', taxId: 'B28765436', city: 'Madrid',
    issued: dayFromToday(-2), due: dayFromToday(28), status: 'Draft',
    lines: [line('l1', 'Team plan – 15 seats (December)', 15, 39), line('l2', 'Data migration', 1, 650)],
  },
  {
    id: 'i-0418', number: 'INV-2026-0418', customer: 'Harbor & Pine', taxId: 'B65903213', city: 'Valencia',
    issued: dayFromToday(-9), due: dayFromToday(21), status: 'Paid',
    lines: [line('l1', 'Pro plan – yearly', 1, 3_200), line('l2', 'Priority support', 1, 312.4)],
  },
  {
    id: 'i-0416', number: 'INV-2026-0416', customer: 'Costa Brava Diving', taxId: 'B46135794', city: 'Girona',
    issued: dayFromToday(-12), due: dayFromToday(18), status: 'Sent',
    lines: [line('l1', 'Starter plan – 4 seats (December)', 4, 19), line('l2', 'Custom booking form', 1, 480)],
  },
  {
    id: 'i-0413', number: 'INV-2026-0413', customer: 'Atelier Nova', taxId: 'B08273641', city: 'Barcelona',
    issued: dayFromToday(-20), due: dayFromToday(10), status: 'Sent',
    lines: [line('l1', 'Brand portal design (hours)', 26, HOURLY_RATE, STANDARD_VAT, 10)],
  },
  {
    id: 'i-0411', number: 'INV-2026-0411', customer: 'Fjord Logistics Iberia', taxId: 'B19384759', city: 'Bilbao',
    issued: dayFromToday(-31), due: dayFromToday(-1), status: 'Paid',
    lines: [line('l1', 'Enterprise plan – Q4', 1, 9_600), line('l2', 'API overage (million calls)', 3, 450), line('l3', 'Dedicated environment', 1, 1_250)],
  },
  {
    id: 'i-0407', number: 'INV-2026-0407', customer: 'Granada Coffee Roasters', taxId: 'B72645138', city: 'Granada',
    issued: dayFromToday(-44), due: dayFromToday(-14), status: 'Overdue',
    lines: [line('l1', 'Team plan – 8 seats (October)', 8, 39), line('l2', 'Point-of-sale integration', 1, 720)],
  },
  {
    id: 'i-0402', number: 'INV-2026-0402', customer: 'Bluebird Bakery', taxId: 'B30519284', city: 'Murcia',
    issued: dayFromToday(-52), due: dayFromToday(-22), status: 'Overdue',
    lines: [line('l1', 'Starter plan – 4 seats (October)', 4, 19), line('l2', 'Menu photos', 18, 25, REDUCED_VAT)],
  },
  {
    id: 'i-0398', number: 'INV-2026-0398', customer: 'Atelier Nova', taxId: 'B08273641', city: 'Barcelona',
    issued: dayFromToday(-60), due: dayFromToday(-30), status: 'Paid',
    lines: [line('l1', 'Brand portal discovery (hours)', 14, HOURLY_RATE)],
  },
  {
    id: 'i-0395', number: 'INV-2026-0395', customer: 'Sol y Sombra Hotels', taxId: 'B84123454', city: 'Seville',
    issued: dayFromToday(-66), due: dayFromToday(-36), status: 'Paid',
    lines: [line('l1', 'Enterprise plan – October', 1, 3_900)],
  },
]
