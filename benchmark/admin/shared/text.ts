/**
 * Every text of the admin panel, the same for all the libraries. In Spanish on purpose, like the orders screen (see
 * the README): the walkthrough looks for these texts, and giving each library its locale is part of what is measured.
 */
export const ADMIN_TEXT = {
  brand: 'Tienda Aurora',
  navigation: 'Principal',
  account: 'Cuenta de Marta Gil',
  accountName: 'Marta Gil',
  profile: 'Mi perfil',
  signOut: 'Cerrar sesión',
  signedOut: 'Sesión cerrada.',

  dashboard: 'Panel',
  orders: 'Pedidos',
  customers: 'Clientes',
  settings: 'Ajustes',

  revenue: 'Ingresos del mes',
  orderCount: 'Pedidos del mes',
  customerCount: 'Clientes activos',
  averageOrder: 'Ticket medio',
  againstLastMonth: 'frente al mes anterior',
  revenueByMonth: 'Ingresos por mes',
  revenueSeries: 'Ingresos',
  ordersByStatus: 'Pedidos por estado',
  latestOrders: 'Últimos pedidos',

  searchOrder: 'Buscar pedido',
  filterByStatus: 'Filtrar por estado',
  allStatuses: 'Todos',
  newOrder: 'Nuevo pedido',
  removeSelected: 'Eliminar seleccionados',
  removeManyTitle: 'Eliminar pedidos',
  noOrders: 'No hay pedidos que coincidan.',

  customer: 'Cliente',
  name: 'Nombre',
  email: 'Correo electrónico',
  city: 'Ciudad',
  customerOrders: 'Pedidos',
  vip: 'VIP',
  vipCustomer: 'Cliente VIP',
  notes: 'Notas',
  actions: 'Acciones',
  edit: 'Editar',
  editCustomer: 'Editar cliente',
  customersTable: 'Clientes registrados',
  save: 'Guardar',
  cancel: 'Cancelar',
  customerSaved: 'Cliente guardado.',

  settingsSections: 'Secciones de ajustes',
  profileTab: 'Perfil',
  notificationsTab: 'Notificaciones',
  appearanceTab: 'Apariencia',
  language: 'Idioma',
  emailAlerts: 'Avisos por correo',
  weeklySummary: 'Resumen semanal',
  newOrderAlerts: 'Avisos de pedidos nuevos',
  density: 'Densidad',
  theme: 'Tema',
  saveSettings: 'Guardar ajustes',
  settingsSaved: 'Ajustes guardados.',
} as const

const TREND_FORMAT = new Intl.NumberFormat('es-ES', {
  style: 'percent',
  maximumFractionDigits: 1,
  signDisplay: 'always',
})

/** "+12,4 % frente al mes anterior". `change` is a fraction: 0.124 is 12.4 %. */
export function trendText(change: number): string {
  return `${TREND_FORMAT.format(change)} ${ADMIN_TEXT.againstLastMonth}`
}

/** What goes next to each bar of "Pedidos por estado": "8 pedidos (35 %)". */
export function shareText(count: number, percent: number): string {
  return `${String(count)} ${count === 1 ? 'pedido' : 'pedidos'} (${String(percent)} %)`
}

export function removedText(count: number): string {
  return count === 1 ? '1 pedido eliminado.' : `${String(count)} pedidos eliminados.`
}

export function removeQuestion(count: number): string {
  return count === 1
    ? '¿Eliminar 1 pedido? No se puede deshacer.'
    : `¿Eliminar ${String(count)} pedidos? No se puede deshacer.`
}

/** The accessible name of a row's checkbox, for the libraries that leave naming it to the app. */
export function selectRowLabel(customer: string): string {
  return `Seleccionar el pedido de ${customer}`
}

export const SELECT_PAGE_LABEL = 'Seleccionar todos los pedidos de la página'

/** The accessible name of each row's edit button: it starts with the visible text ("Editar"), WCAG 2.5.3. */
export function editLabel(name: string): string {
  return `${ADMIN_TEXT.edit} a ${name}`
}

export const LANGUAGE_OPTIONS = [
  { value: 'es', label: 'Español' },
  { value: 'en', label: 'English' },
  { value: 'eu', label: 'Euskara' },
] as const

export const DENSITY_OPTIONS = [
  { value: 'comfortable', label: 'Cómoda' },
  { value: 'compact', label: 'Compacta' },
] as const

export const THEME_OPTIONS = [
  { value: 'light', label: 'Claro' },
  { value: 'dark', label: 'Oscuro' },
  { value: 'system', label: 'Del sistema' },
] as const

export type Language = (typeof LANGUAGE_OPTIONS)[number]['value']
export type Density = (typeof DENSITY_OPTIONS)[number]['value']
export type Theme = (typeof THEME_OPTIONS)[number]['value']

function isValueOf<T extends string>(options: readonly { readonly value: T }[], value: string | null): value is T {
  return options.some((option) => option.value === value)
}

export function isLanguage(value: string | null): value is Language {
  return isValueOf(LANGUAGE_OPTIONS, value)
}

export function isDensity(value: string | null): value is Density {
  return isValueOf(DENSITY_OPTIONS, value)
}

export function isTheme(value: string | null): value is Theme {
  return isValueOf(THEME_OPTIONS, value)
}
