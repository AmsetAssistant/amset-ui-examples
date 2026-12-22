import {
  BotIcon,
  BotMessageSquareIcon,
  CalendarClockIcon,
  CalendarDaysIcon,
  ChartLineIcon,
  FolderIcon,
  ImageIcon,
  ImportIcon,
  InboxIcon,
  KanbanIcon,
  LayoutDashboardIcon,
  LogInIcon,
  NetworkIcon,
  NewspaperIcon,
  PaletteIcon,
  PanelsTopLeftIcon,
  ReceiptEuroIcon,
  SettingsIcon,
  ShoppingBagIcon,
  ShoppingCartIcon,
  TerminalIcon,
  TextCursorInputIcon,
  UsersIcon,
  WorkflowIcon,
} from '@amset-ui/react'
import type { ReactNode } from 'react'

/** One screen of the gallery: where it lives, what it is called and what it shows. */
export interface Screen {
  readonly path: string
  readonly title: string
  readonly summary: string
  readonly icon: ReactNode
  readonly group: ScreenGroup
  /** The main @amset-ui/react components the screen is built with, shown under its title. */
  readonly components: readonly string[]
}

export type ScreenGroup = 'Business' | 'Product' | 'Tools'

export const GROUPS: readonly ScreenGroup[] = ['Business', 'Product', 'Tools']

/** The single list behind the menu, the home page and the routes. */
export const SCREENS: readonly Screen[] = [
  { path: '/dashboard', title: 'Dashboard', summary: 'KPIs, charts, recent activity and widgets you can rearrange.', icon: <LayoutDashboardIcon />, group: 'Business', components: ['DashboardBuilder', 'ComboChart', 'DonutChart', 'BarChart', 'ActivityLog', 'ExportButton'] },
  { path: '/customers', title: 'Customers', summary: 'A CRM table with filters, saved views, bulk edit and a detail panel.', icon: <UsersIcon />, group: 'Business', components: ['Table', 'SmartFilterBar', 'SavedViewsManager', 'FilterGroup', 'BulkEditPanel', 'Drawer'] },
  { path: '/invoices', title: 'Invoices', summary: 'Amounts, VAT, tax IDs, invoice lines and statuses from draft to paid.', icon: <ReceiptEuroIcon />, group: 'Business', components: ['InvoiceLinesEditor', 'MoneyField', 'DocumentField', 'InstallmentCalculator', 'Amount', 'Table'] },
  { path: '/board', title: 'Board', summary: 'A kanban board with drag and drop, also on touch screens.', icon: <KanbanIcon />, group: 'Business', components: ['Board', 'AvatarGroup', 'Stat'] },
  { path: '/analytics', title: 'Analytics', summary: 'Every chart: trends, funnels, gauges, heatmaps, flows and a pivot table.', icon: <ChartLineIcon />, group: 'Business', components: ['LineChart','FunnelChart','SankeyChart','HeatmapChart','PivotTable','Gauge'] },
  { path: '/calendar', title: 'Calendar', summary: 'Month agenda, bookings, time slots and deadlines.', icon: <CalendarDaysIcon />, group: 'Business', components: ['MonthAgenda', 'ResourceTimeline', 'SlotPicker', 'SLAIndicator', 'Countdown'] },
  { path: '/team', title: 'Team', summary: 'Org chart, members, roles and invitations.', icon: <NetworkIcon />, group: 'Business', components: ['OrganizationTree', 'PeoplePicker', 'AvatarGroup', 'Select'] },
  { path: '/planner', title: 'Planner', summary: 'Week and year agendas, working hours, a timeline and every date picker.', icon: <CalendarClockIcon />, group: 'Business', components: ['WeekAgenda','YearAgenda','WeeklySchedule','Timeline','DateRangePicker','TimeClock'] },
  { path: '/inbox', title: 'Inbox', summary: 'Threads, recent searches and a notification center.', icon: <InboxIcon />, group: 'Product', components: ['Conversation', 'MessageEditor', 'NotificationCenter', 'RecentSearchList', 'Comments', 'SelectableList'] },
  { path: '/ai-chat', title: 'AI chat', summary: 'Messages, attachments, artifacts, approving an agent’s actions and usage.', icon: <BotMessageSquareIcon />, group: 'Product', components: ['ChatMessage', 'PromptInput', 'ArtifactPanel', 'AgentApprovalDialog', 'ToolCall', 'AIUsageDashboard'] },
  { path: '/agents', title: 'Agents', summary: 'An AI agent at work: its plan, tool calls, sub-agents, checkpoints and prompt templates.', icon: <BotIcon />, group: 'Product', components: ['AgentWorkflowEditor','Plan','ToolCallGroup','Subagent','PromptTemplateEditor','ThreadList'] },
  { path: '/settings', title: 'Settings', summary: 'Validated forms, tabs, a permission matrix and preferences.', icon: <SettingsIcon />, group: 'Product', components: ['PermissionMatrix', 'PhoneField', 'LocalePicker', 'AutosaveIndicator', 'Tabs', 'Switch'] },
  { path: '/auth', title: 'Sign in', summary: 'Sign in, a sign-up in steps and password recovery.', icon: <LogInIcon />, group: 'Product', components: ['PasswordField', 'CodeField', 'Steps', 'PricingTable', 'SegmentedGroup', 'Result'] },
  { path: '/checkout', title: 'Checkout', summary: 'Address, shipping, coupon, payment and order tracking.', icon: <ShoppingCartIcon />, group: 'Product', components: ['AddressField', 'CardField', 'ShippingPicker', 'OrderSummary', 'OrderStatus', 'Steps'] },
  { path: '/product', title: 'Product', summary: 'Variants, sizes, reviews, price and a photo carousel.', icon: <ShoppingBagIcon />, group: 'Product', components: ['Gallery', 'VariantPicker', 'QuantityPicker', 'RatingSummary', 'SizeGuide', 'Carousel'] },
  { path: '/media', title: 'Media', summary: 'Images, video, audio, cropping, before and after, uploads and a media library.', icon: <ImageIcon />, group: 'Product', components: ['MediaManager','ImageViewer','ImageCompare','VideoPlayer','AudioPlayer','Uploader'] },
  { path: '/article', title: 'Article', summary: 'A long read with a table of contents, reading progress, highlights, sharing and print.', icon: <NewspaperIcon />, group: 'Product', components: ['TableOfContents','ReadingProgress','Blockquote','ShareButton','Printable','SiteFooter'] },
  { path: '/files', title: 'Files', summary: 'A file explorer with folders, uploads, renaming, moving and downloads.', icon: <FolderIcon />, group: 'Tools', components: ['FileManager'] },
  { path: '/workflow', title: 'Workflow', summary: 'A workflow editor with a test run, and a multi-step approval.', icon: <WorkflowIcon />, group: 'Tools', components: ['WorkflowBuilder', 'ApprovalFlow'] },
  { path: '/import', title: 'Import', summary: 'A data import wizard that matches your columns to fields.', icon: <ImportIcon />, group: 'Tools', components: ['DataImportWizard', 'Table'] },
  { path: '/forms', title: 'Form fields', summary: 'Every field: numbers, dates, tags, IBAN and tax IDs, signature, surveys and a query builder.', icon: <TextCursorInputIcon />, group: 'Tools', components: ['Combobox','MultiSelect','TagsInput','IbanField','SignatureField','QueryBuilder'] },
  { path: '/workspace', title: 'Workspace', summary: 'A desktop-style workspace: menubar, docked and resizable panels, file tree, command palette and a guided tour.', icon: <PanelsTopLeftIcon />, group: 'Tools', components: ['Menubar','DockLayout','ResizablePanels','FileTree','CommandPalette','Tour'] },
  { path: '/developer', title: 'Developer', summary: 'Diffs, stack traces, test results, JSON, an audit log and long virtual lists.', icon: <TerminalIcon />, group: 'Tools', components: ['DiffViewer','StackTrace','TestResults','JsonViewer','AuditLogViewer','VirtualList'] },
  { path: '/theming', title: 'Theming', summary: 'Light and dark, brand colour, language, density and corners.', icon: <PaletteIcon />, group: 'Tools', components: ['ColorPicker', 'LocalePicker', 'CodeBlock', 'ThemeButton', 'FormattedNumber'] },
]

export function screenFor(path: string): Screen | undefined {
  return SCREENS.find((screen) => screen.path === path)
}
