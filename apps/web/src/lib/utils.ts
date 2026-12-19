import { clsx, type ClassValue } from 'clsx'
import { twMerge } from 'tailwind-merge'
import { format, formatDistanceToNow, parseISO } from 'date-fns'
import { pl } from 'date-fns/locale'

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function formatCurrency(cents: number, currency: string = 'PLN'): string {
  return new Intl.NumberFormat('pl-PL', {
    style: 'currency',
    currency,
    minimumFractionDigits: 2,
  }).format(cents / 100)
}

export function formatNumber(num: number): string {
  return new Intl.NumberFormat('pl-PL').format(num)
}

export function formatDate(date: string | Date, pattern: string = 'dd.MM.yyyy'): string {
  const d = typeof date === 'string' ? parseISO(date) : date
  return format(d, pattern, { locale: pl })
}

export function formatDateTime(date: string | Date, pattern: string = 'dd.MM.yyyy HH:mm'): string {
  const d = typeof date === 'string' ? parseISO(date) : date
  return format(d, pattern, { locale: pl })
}

export function formatRelativeTime(date: string | Date): string {
  const d = typeof date === 'string' ? parseISO(date) : date
  return formatDistanceToNow(d, { addSuffix: true, locale: pl })
}

export function getStatusColor(status: string): string {
  const colors: Record<string, string> = {
    // Load statuses
    POSTED: 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400',
    CARRIER_ASSIGNED: 'bg-purple-100 text-purple-700 dark:bg-purple-900/30 dark:text-purple-400',
    RATE_CONFIRMED: 'bg-indigo-100 text-indigo-700 dark:bg-indigo-900/30 dark:text-indigo-400',
    DISPATCHED: 'bg-orange-100 text-orange-700 dark:bg-orange-900/30 dark:text-orange-400',
    IN_TRANSIT: 'bg-cyan-100 text-cyan-700 dark:bg-cyan-900/30 dark:text-cyan-400',
    DELIVERED: 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400',
    POD_VERIFIED: 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400',
    INVOICED: 'bg-slate-100 text-slate-700 dark:bg-slate-700 dark:text-slate-300',
    CLOSED: 'bg-gray-100 text-gray-700 dark:bg-gray-700 dark:text-gray-300',
    CANCELLED: 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400',

    // Deal stages
    NEW: 'bg-slate-100 text-slate-700 dark:bg-slate-700 dark:text-slate-300',
    QUALIFIED: 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400',
    PROPOSAL: 'bg-purple-100 text-purple-700 dark:bg-purple-900/30 dark:text-purple-400',
    NEGOTIATION: 'bg-orange-100 text-orange-700 dark:bg-orange-900/30 dark:text-orange-400',
    WON: 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400',
    LOST: 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400',

    // Task statuses
    PENDING: 'bg-slate-100 text-slate-700 dark:bg-slate-700 dark:text-slate-300',
    IN_PROGRESS: 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400',
    COMPLETED: 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400',
    OVERDUE: 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400',

    // Assignment statuses
    PLANNED: 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400',
    ACTIVE: 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400',
    COMPLETED_ASSIGNMENT: 'bg-slate-100 text-slate-700 dark:bg-slate-700 dark:text-slate-300',

    // Lead statuses
    ENRICHED: 'bg-purple-100 text-purple-700 dark:bg-purple-900/30 dark:text-purple-400',
    CONTACTED: 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400',
    RESPONDED: 'bg-indigo-100 text-indigo-700 dark:bg-indigo-900/30 dark:text-indigo-400',
    MEETING_BOOKED: 'bg-orange-100 text-orange-700 dark:bg-orange-900/30 dark:text-orange-400',
    PROPOSAL_SENT: 'bg-purple-100 text-purple-700 dark:bg-purple-900/30 dark:text-purple-400',
    NEGOTIATING: 'bg-orange-100 text-orange-700 dark:bg-orange-900/30 dark:text-orange-400',
    CONVERTED: 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400',
    UNSUBSCRIBED: 'bg-gray-100 text-gray-700 dark:bg-gray-700 dark:text-gray-300',
  }

  return colors[status] || 'bg-slate-100 text-slate-700 dark:bg-slate-700 dark:text-slate-300'
}

export function getStatusLabel(status: string): string {
  const labels: Record<string, string> = {
    POSTED: 'Opublikowane',
    CARRIER_ASSIGNED: 'Przewoźnik przypisany',
    RATE_CONFIRMED: 'Stawka potwierdzona',
    DISPATCHED: 'Wydispachowane',
    IN_TRANSIT: 'W transporcie',
    DELIVERED: 'Dostarczone',
    POD_VERIFIED: 'POD zweryfikowane',
    INVOICED: 'Zafakturowane',
    CLOSED: 'Zamknięte',
    CANCELLED: 'Anulowane',

    NEW: 'Nowe',
    QUALIFIED: 'Skwalifikowane',
    PROPOSAL: 'Propozycja',
    NEGOTIATION: 'Negocjacje',
    WON: 'Wygrane',
    LOST: 'Przegrane',

    PENDING: 'Oczekujące',
    IN_PROGRESS: 'W trakcie',
    COMPLETED: 'Zakończone',
    OVERDUE: 'Przeterminowane',

    PLANNED: 'Planowane',
    ACTIVE: 'Aktywne',

    ENRICHED: 'Wzbogacone',
    CONTACTED: 'Skontaktowano',
    RESPONDED: 'Odpowiedziano',
    MEETING_BOOKED: 'Spotkanie zaplanowane',
    PROPOSAL_SENT: 'Oferta wysłana',
    NEGOTIATING: 'Negocjacje',
    CONVERTED: 'Skuteczne',
    UNSUBSCRIBED: 'Wypisano',
  }

  return labels[status] || status
}

export function getPriorityColor(priority: string): string {
  const colors: Record<string, string> = {
    LOW: 'bg-gray-100 text-gray-700 dark:bg-gray-700 dark:text-gray-300',
    MEDIUM: 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400',
    HIGH: 'bg-orange-100 text-orange-700 dark:bg-orange-900/30 dark:text-orange-400',
    URGENT: 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400',
  }
  return colors[priority] || colors.MEDIUM
}

export function getPriorityLabel(priority: string): string {
  const labels: Record<string, string> = {
    LOW: 'Niski',
    MEDIUM: 'Średni',
    HIGH: 'Wysoki',
    URGENT: 'Pilny',
  }
  return labels[priority] || priority
}

export function calculateMargin(clientRateCents: number, carrierRateCents: number, costsCents: number = 0): { amount: number; percent: number } {
  const revenue = clientRateCents
  const totalCost = carrierRateCents + costsCents
  const amount = revenue - totalCost
  const percent = revenue > 0 ? (amount / revenue) * 100 : 0
  return { amount, percent: Math.round(percent * 100) / 100 }
}

export function truncate(str: string, length: number): string {
  if (str.length <= length) return str
  return str.slice(0, length) + '...'
}

export function generateId(): string {
  return Math.random().toString(36).substring(2, 15) + Math.random().toString(36).substring(2, 15)
}

export function debounce<T extends (...args: any[]) => any>(fn: T, ms: number): (...args: Parameters<T>) => void {
  let timeoutId: ReturnType<typeof setTimeout>
  return (...args: Parameters<T>) => {
    clearTimeout(timeoutId)
    timeoutId = setTimeout(() => fn(...args), ms)
  }
}

export function formatFileSize(bytes: number): string {
  if (bytes === 0) return '0 B'
  const k = 1024
  const sizes = ['B', 'KB', 'MB', 'GB']
  const i = Math.floor(Math.log(bytes) / Math.log(k))
  return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i]
}

export function getEquipmentLabel(type: string): string {
  const labels: Record<string, string> = {
    DRY_VAN: 'Nadwozie zwarte',
    REEFER: 'Refrigerator (chłodnia)',
    FLATBED: 'Platforma',
    STEP_DECK: 'Platforma z krokami',
    DOUBLE_DROP: 'Lowbed',
    POWER_ONLY: 'Tylko ciągnik',
    CONTAINER: 'Kontenerowiec',
    CURTAINSIDE: 'Nadwozie z roletami',
    TANKER: 'Cysterna',
    SPECIALIZED: 'Specjalistyczne',
  }
  return labels[type] || type
}

export function getLoadTypeLabel(type: string): string {
  const labels: Record<string, string> = {
    FTL: 'Pełny samochód (FTL)',
    LTL: 'Częściowy (LTL)',
    PARTIAL: 'Part-load',
    EXPRESS: 'Ekspresowy',
    DEDICATED: 'Dedykowany',
  }
  return labels[type] || type
}