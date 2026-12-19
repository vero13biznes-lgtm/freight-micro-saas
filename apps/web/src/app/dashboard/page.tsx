'use client'

import { useState, useEffect } from 'react'
import { useQuery } from '@tanstack/react-query'
import { api } from '@/lib/api'
import { useAuthStore } from '@/store/auth'
import { formatCurrency, formatNumber, getStatusColor, getStatusLabel, cn, getEquipmentLabel, getLoadTypeLabel, calculateMargin } from '@/lib/utils'
import {
  Truck,
  Package,
  Users,
  DollarSign,
  TrendingUp,
  TrendingDown,
  AlertTriangle,
  Clock,
  MapPin,
  Brain,
  Zap,
  Target,
  BarChart3,
  ArrowUpRight,
  ArrowDownRight,
  Minus,
  Plus,
  MoreHorizontal,
  ChevronLeft,
  ChevronRight,
  RefreshCw,
  Settings,
  Bell,
  User,
  LogOut,
  Menu,
  X,
  Sun,
  Moon,
} from 'lucide-react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '@/components/ui/dropdown-menu'
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip'
import { Separator } from '@/components/ui/separator'
import { Skeleton } from '@/components/ui/skeleton'
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip as RechartsTooltip, ResponsiveContainer, AreaChart, Area } from 'recharts'

// Mock data for demo (replace with real API calls)
const mockKpis = {
  activeOrders: 12,
  totalRevenueCents: 285000000,
  totalMarginCents: 42500000,
  avgMarginPct: 14.9,
  pendingInvoicesCents: 125000000,
  overdueInvoicesCents: 15000000,
  activeVehicles: 8,
  availableDrivers: 6,
  openDeals: 7,
  dealsWonThisMonth: 3,
  dealsLostThisMonth: 1,
  aiUsageThisMonth: 1247,
  aiCostThisMonthCents: 0,
}

const mockTopClients = [
  { name: 'IKEA Industry Poland', orders: 45, revenueCents: 89000000, marginPct: 16.2, changePct: 12.5 },
  { name: 'ArcelorMittal Poland', orders: 28, revenueCents: 67000000, marginPct: 14.8, changePct: 8.3 },
  { name: 'Lidl Polska', orders: 22, revenueCents: 54000000, marginPct: 18.5, changePct: 22.1 },
  { name: 'ORLEN', orders: 18, revenueCents: 41000000, marginPct: 11.2, changePct: -3.2 },
  { name: 'Meble Vox', orders: 15, revenueCents: 34000000, marginPct: 15.7, changePct: 5.8 },
]

const mockTopRoutes = [
  { route: 'Warszawa → Berlin', orders: 34, avgMarginPct: 15.2, distanceKm: 580 },
  { route: 'Katowice → Duisburg', orders: 28, avgMarginPct: 13.8, distanceKm: 520 },
  { route: 'Poznań → Hamburg', orders: 21, avgMarginPct: 16.5, distanceKm: 480 },
  { route: 'Łódź → Hannover', orders: 18, avgMarginPct: 14.2, distanceKm: 620 },
  { route: 'Wrocław → Praha', orders: 14, avgMarginPct: 17.1, distanceKm: 340 },
]

const mockRecentOrders = [
  { id: '1', orderNumber: 'ORD-2024-001245', client: 'IKEA Industry Poland', route: 'Radomsko → Hannover', status: 'IN_TRANSIT', marginPct: 15.2, pickupAt: '2024-12-19T08:00:00' },
  { id: '2', orderNumber: 'ORD-2024-001244', client: 'Lidl Polska', route: 'Janki → Berlin', status: 'RATE_CONFIRMED', marginPct: 18.5, pickupAt: '2024-12-20T05:00:00' },
  { id: '3', orderNumber: 'ORD-2024-001243', client: 'ArcelorMittal', route: 'Dąbrowa Górnicza → Duisburg', status: 'CARRIER_ASSIGNED', marginPct: 14.8, pickupAt: '2024-12-20T06:00:00' },
  { id: '4', orderNumber: 'ORD-2024-001242', client: 'Meble Vox', route: 'Bydgoszcz → Poznań', status: 'POSTED', marginPct: 12.3, pickupAt: '2024-12-21T08:00:00' },
  { id: '5', orderNumber: 'ORD-2024-001241', client: 'ORLEN', route: 'Płock → Szczecin', status: 'POSTED', marginPct: 11.2, pickupAt: '2024-12-22T07:00:00' },
]

const mockAlerts = [
  { id: '1', type: 'warning', title: 'Compliance: Baltic Logistics', message: 'Ubezpieczenie wygasa 20.12.2024', time: '10 min temu' },
  { id: '2', type: 'info', title: 'Nowe zlecenie od IKEA', message: 'ORD-2024-001246 - oczekuje na przypisanie przewoźnika', time: '25 min temu' },
  { id: '3', type: 'success', title: 'Zlecenie dostarczone', message: 'ORD-2024-001234 - POD zweryfikowane, marża 15.2%', time: '2 godz. temu' },
  { id: '4', type: 'destructive', title: 'Przeterminowana faktura', message: 'FV/2024/11/005 - Lidl Polska - 150 tys. PLN', time: '3 godz. temu' },
  { id: '5', type: 'warning', title: 'Przegląd techniczny', message: 'WA 12345 - termin za 5 dni', time: '5 godz. temu' },
]

const mockAiInsights = [
  { id: '1', type: 'margin', title: 'Możliwość zwiększenia marży', description: 'Na trasie Warszawa→Berlin średnia marża to 15.2%, ale top 20% klientów osiąga 22%. Rozważ renegocjację stawek z klientami poniżej 18%.', impact: 'high', potentialValueCents: 4500000 },
  { id: '2', type: 'return_load', title: 'Ładunki powrotne z Niemiec', description: 'W tym tygodniu 3 pojazdy wracają puste z Berlina. Znaleziono 5 ładunków powrotnych na Trans.eu z marżą 18-25%.', impact: 'high', potentialValueCents: 3200000 },
  { id: '3', type: 'carrier_optimization', title: 'Optymalizacja przewoźników', description: 'TransPolska obsługuje 60% tras do Niemiec. Dywersyfikacja na EuroCarrier mogłaby obniżyć koszty o 3-5% przy podobnej jakości.', impact: 'medium', potentialValueCents: 1800000 },
  { id: '4', type: 'compliance', title: 'Ryzyko compliance', description: 'Baltic Logistics ma ubezpieczenie wygasające za 1 dzień. 2 aktywne zlecenia zostaną zablokowane jeśli nie zostanie odnowione.', impact: 'critical', potentialValueCents: 0 },
]

function KPICard({ title, value, change, changeLabel, icon: Icon, trend }: { 
  title: string
  value: string | number
  change?: number
  changeLabel?: string
  icon: React.ComponentType<{ className?: string }>
  trend?: 'up' | 'down' | 'neutral'
}) {
  const isPositive = change && change > 0
  const isNegative = change && change < 0

  return (
    <Card className="kpi-card">
      <CardContent className="p-6">
        <div className="flex items-start justify-between">
          <div>
            <p className="kpi-label">{title}</p>
            <p className="kpi-value mt-1">{value}</p>
            {change !== undefined && (
              <div className="flex items-center gap-1 mt-2">
                <span className={cn(
                  'kpi-change',
                  isPositive && 'kpi-change-positive',
                  isNegative && 'kpi-change-negative'
                )}>
                  {isPositive ? <TrendingUp className="h-4 w-4" /> : isNegative ? <TrendingDown className="h-4 w-4" /> : <Minus className="h-4 w-4" />}
                  {Math.abs(change || 0).toFixed(1)}%
                </span>
                <span className="text-xs text-muted-foreground">{changeLabel || 'vs okres ubl.'}</span>
              </div>
            )}
          </div>
          <div className="p-3 bg-primary/10 rounded-xl text-primary">
            <Icon className="h-6 w-6" />
          </div>
        </div>
      </CardContent>
    </Card>
  )
}

function RevenueChart() {
  const data = [
    { month: 'Sty', revenue: 185000000, margin: 28000000 },
    { month: 'Lut', revenue: 192000000, margin: 31000000 },
    { month: 'Mar', revenue: 210000000, margin: 34000000 },
    { month: 'Kwi', revenue: 205000000, margin: 32000000 },
    { month: 'Maj', revenue: 228000000, margin: 38000000 },
    { month: 'Cze', revenue: 245000000, margin: 41000000 },
    { month: 'Lip', revenue: 238000000, margin: 39000000 },
    { month: 'Sie', revenue: 252000000, margin: 42000000 },
    { month: 'Wrz', revenue: 267000000, margin: 45000000 },
    { month: 'Paź', revenue: 275000000, margin: 46000000 },
    { month: 'Lis', revenue: 280000000, margin: 44000000 },
    { month: 'Gru', revenue: 285000000, margin: 42500000 },
  ]

  return (
    <Card className="h-full">
      <CardHeader>
        <CardTitle className="flex items-center justify-between">
          Przychód i Marża (2024)
          <Select defaultValue="month" className="w-36">
            <SelectTrigger className="h-8 text-xs">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="week">Tydzień</SelectItem>
              <SelectItem value="month">Miesiąc</SelectItem>
              <SelectItem value="quarter">Kwartał</SelectItem>
              <SelectItem value="year">Rok</SelectItem>
            </SelectContent>
          </Select>
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="h-64">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={data} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
              <defs>
                <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#0ea5e9" stopOpacity={0.3}/>
                  <stop offset="95%" stopColor="#0ea5e9" stopOpacity={0}/>
                </linearGradient>
                <linearGradient id="colorMargin" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#22c55e" stopOpacity={0.3}/>
                  <stop offset="95%" stopColor="#22c55e" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" vertical={false} />
              <XAxis dataKey="month" tick={{ fontSize: 11, fill: '#64748b' }} axisLine={false} />
              <YAxis tick={{ fontSize: 11, fill: '#64748b' }} axisLine={false} tickFormatter={(v) => formatCurrency(v).replace('PLN', '').trim()} />
              <RechartsTooltip 
                formatter={(value: number) => [formatCurrency(value), '']}
                labelFormatter={(label) => label}
                contentStyle={{ backgroundColor: '#1e293b', border: '1px solid #334155', borderRadius: '8px' }}
              />
              <Area type="monotone" dataKey="revenue" stroke="#0ea5e9" strokeWidth={2} fillOpacity={1} fill="url(#colorRevenue)" name="Przychód" />
              <Area type="monotone" dataKey="margin" stroke="#22c55e" strokeWidth={2} fillOpacity={1} fill="url(#colorMargin)" name="Marża" />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </CardContent>
    </Card>
  )
}

function OrdersTable() {
  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between p-4">
        <CardTitle>Ostatnie zlecenia</CardTitle>
        <Button variant="ghost" size="sm">Zobacz wszystkie</Button>
      </CardHeader>
      <CardContent className="p-0">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead className="w-[140px]">Nr zlecenia</TableHead>
              <TableHead>Klient</TableHead>
              <TableHead className="w-[200px]">Trasa</TableHead>
              <TableHead className="w-[140px]">Status</TableHead>
              <TableHead className="w-[100px] text-right">Marża</TableHead>
              <TableHead className="w-[140px]">Pobranie</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {mockRecentOrders.map((order) => (
              <TableRow key={order.id} className="hover:bg-muted/30">
                <TableCell className="font-mono text-sm">{order.orderNumber}</TableCell>
                <TableCell className="font-medium">{order.client}</TableCell>
                <TableCell>{order.route}</TableCell>
                <TableCell>
                  <Badge className={getStatusColor(order.status)}>{getStatusLabel(order.status)}</Badge>
                </TableCell>
                <TableCell className="text-right font-medium text-green-600 dark:text-green-400">
                  {order.marginPct.toFixed(1)}%
                </TableCell>
                <TableCell className="text-sm text-muted-foreground">{formatDate(order.pickupAt, 'dd.MM HH:mm')}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  )
}

function TopEntitiesTable({ title, data, renderRow }: { title: string; data: any[]; renderRow: (item: any) => React.ReactNode }) {
  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between p-4">
        <CardTitle>{title}</CardTitle>
        <Button variant="ghost" size="sm">Zobacz wszystkie</Button>
      </CardHeader>
      <CardContent className="p-0">
        <Table>
          <TableBody>
            {data.map((item, index) => renderRow(item, index))}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  )
}

function AlertsPanel() {
  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between p-4">
        <CardTitle className="flex items-center gap-2">
          <AlertTriangle className="h-5 w-5 text-orange-500" />
          Alerty i powiadomienia
        </CardTitle>
        <Button variant="ghost" size="sm">Wszystkie</Button>
      </CardHeader>
      <CardContent className="p-0 space-y-1">
        {mockAlerts.map((alert) => (
          <div key={alert.id} className="flex items-start gap-3 p-4 border-b last:border-0 hover:bg-muted/30 transition-colors">
            <div className={cn(
              'p-2 rounded-lg flex-shrink-0',
              alert.type === 'warning' && 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400',
              alert.type === 'info' && 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400',
              alert.type === 'success' && 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400',
              alert.type === 'destructive' && 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400'
            )}>
              {alert.type === 'warning' && <AlertTriangle className="h-5 w-5" />}
              {alert.type === 'info' && <Package className="h-5 w-5" />}
              {alert.type === 'success' && <TrendingUp className="h-5 w-5" />}
              {alert.type === 'destructive' && <AlertTriangle className="h-5 w-5" />}
            </div>
            <div className="flex-1 min-w-0">
              <p className="font-medium text-sm">{alert.title}</p>
              <p className="text-sm text-muted-foreground">{alert.message}</p>
            </div>
            <span className="text-xs text-muted-foreground whitespace-nowrap">{alert.time}</span>
          </div>
        ))}
      </CardContent>
    </Card>
  )
}

function AIInsightsPanel() {
  return (
    <Card className="border-primary/20">
      <CardHeader className="flex flex-row items-center justify-between p-4">
        <CardTitle className="flex items-center gap-2">
          <Brain className="h-5 w-5 text-primary" />
          <span className="bg-primary/10 text-primary px-2 py-0.5 rounded text-xs font-medium">AI</span>
          Insights AI Dispatcher
        </CardTitle>
        <Button variant="ghost" size="sm" className="text-primary">Wszystkie</Button>
      </CardHeader>
      <CardContent className="p-0 space-y-1">
        {mockAiInsights.map((insight) => (
          <div key={insight.id} className={cn(
            'p-4 border-b last:border-0 hover:bg-muted/30 transition-colors border-l-4',
            insight.impact === 'critical' && 'border-red-500 bg-red-50/50 dark:bg-red-900/10',
            insight.impact === 'high' && 'border-orange-500 bg-orange-50/50 dark:bg-orange-900/10',
            insight.impact === 'medium' && 'border-blue-500 bg-blue-50/50 dark:bg-blue-900/10',
          )}>
            <div className="flex items-start justify-between gap-4">
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-1">
                  <span className={cn(
                    'badge text-xs',
                    insight.impact === 'critical' && 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400',
                    insight.impact === 'high' && 'bg-orange-100 text-orange-700 dark:bg-orange-900/30 dark:text-orange-400',
                    insight.impact === 'medium' && 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400',
                  )}>
                    {insight.impact === 'critical' ? 'Krytyczne' : insight.impact === 'high' ? 'Wysokie' : 'Średnie'}
                  </span>
                  <h4 className="font-medium text-sm">{insight.title}</h4>
                </div>
                <p className="text-sm text-muted-foreground">{insight.description}</p>
                {insight.potentialValueCents > 0 && (
                  <p className="mt-2 text-sm font-medium text-green-600 dark:text-green-400">
                    Potencjalna wartość: {formatCurrency(insight.potentialValueCents)}/mies.
                  </p>
                )}
              </div>
              <Button variant="outline" size="sm" className="whitespace-nowrap">
                Zastosuj
              </Button>
            </div>
          </div>
        ))}
      </CardContent>
    </Card>
  )
}

export default function DashboardPage() {
  const { user, organization, isAuthenticated, isLoading } = useAuthStore()

  if (isLoading) {
    return (
      <div className="min-h-screen bg-slate-50 dark:bg-dark-bg flex items-center justify-center">
        <div className="animate-pulse flex flex-col items-center gap-4">
          <div className="h-12 w-12 bg-primary/20 rounded-full flex items-center justify-center">
            <Truck className="h-6 w-6 text-primary" />
          </div>
          <p className="text-muted-foreground">Ładowanie dashboardu...</p>
        </div>
      </div>
    )
  }

  if (!isAuthenticated) {
    return null // Will be redirected by layout
  }

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-dark-bg">
      {/* Sidebar */}
      <aside className="fixed inset-y-0 left-0 z-50 w-64 bg-white dark:bg-dark-card border-r border-slate-200 dark:border-dark-border lg:translate-x-0 transform -translate-x-full lg:transform-none transition-transform duration-300">
        <div className="flex h-16 items-center justify-between px-6 border-b border-slate-200 dark:border-dark-border">
          <div className="flex items-center gap-2">
            <div className="p-2 bg-primary/10 rounded-lg">
              <Truck className="h-5 w-5 text-primary" />
            </div>
            <span className="font-bold text-lg text-slate-900 dark:text-white">AI Freight Manager</span>
          </div>
        </div>
        <nav className="p-4 space-y-1">
          <a href="/dashboard" className="sidebar-link sidebar-link-active">
            <BarChart3 className="h-5 w-5" />
            Przegląd
          </a>
          <a href="/loads" className="sidebar-link sidebar-link-inactive">
            <Package className="h-5 w-5" />
            Zlecenia
          </a>
          <a href="/clients" className="sidebar-link sidebar-link-inactive">
            <Users className="h-5 w-5" />
            Klienci
          </a>
          <a href="/carriers" className="sidebar-link sidebar-link-inactive">
            <Truck className="h-5 w-5" />
            Przewoźnicy
          </a>
          <a href="/fleet" className="sidebar-link sidebar-link-inactive">
            <MapPin className="h-5 w-5" />
            Flota
          </a>
          <a href="/map" className="sidebar-link sidebar-link-inactive">
            <MapPin className="h-5 w-5" />
            Mapa
          </a>
          <a href="/finance" className="sidebar-link sidebar-link-inactive">
            <DollarSign className="h-5 w-5" />
            Finanse
          </a>
          <a href="/deals" className="sidebar-link sidebar-link-inactive">
            <Target className="h-5 w-5" />
            Oferty
          </a>
          <a href="/tasks" className="sidebar-link sidebar-link-inactive">
            <Clock className="h-5 w-5" />
            Zadania
          </a>
          <a href="/assignments" className="sidebar-link sidebar-link-inactive">
            <Truck className="h-5 w-5" />
            Przydziały
          </a>
          <a href="/leads" className="sidebar-link sidebar-link-inactive">
            <Users className="h-5 w-5" />
            Lead Gen
          </a>
          <a href="/settings" className="sidebar-link sidebar-link-inactive">
            <Settings className="h-5 w-5" />
            Ustawienia
          </a>
        </nav>
        <div className="absolute bottom-0 left-0 right-0 p-4 border-t border-slate-200 dark:border-dark-border">
          <div className="flex items-center gap-3 p-2">
            <Avatar className="h-8 w-8">
              <AvatarImage src={user?.email} alt={user?.name || ''} />
              <AvatarFallback>{user?.name?.charAt(0) || 'U'}</AvatarFallback>
            </Avatar>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium truncate">{user?.name}</p>
              <p className="text-xs text-muted-foreground truncate">{user?.email}</p>
            </div>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="lg:pl-64 min-h-screen">
        {/* Top Bar */}
        <header className="sticky top-0 z-40 h-16 bg-white dark:bg-dark-card border-b border-slate-200 dark:border-dark-border">
          <div className="flex h-full items-center justify-between px-6">
            <div className="flex items-center gap-4">
              <h1 className="text-xl font-bold text-slate-900 dark:text-white">Dashboard</h1>
              <span className="badge badge-primary">v1.0.0-beta</span>
            </div>
            <div className="flex items-center gap-2">
              <TooltipProvider>
                <Tooltip>
                  <TooltipTrigger asChild>
                    <Button variant="ghost" size="icon" className="h-10 w-10">
                      <Bell className="h-5 w-5" />
                    </Button>
                  </TooltipTrigger>
                  <TooltipContent side="bottom" align="end">
                    <p>Powiadomienia (3 nowe)</p>
                  </TooltipContent>
                </Tooltip>
              </TooltipProvider>
              <Button variant="ghost" size="icon" className="h-10 w-10">
                <Sun className="h-5 w-5" />
              </Button>
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="ghost" className="h-10 w-10 rounded-full p-0">
                    <Avatar className="h-10 w-10">
                      <AvatarImage src={user?.email} alt={user?.name || ''} />
                      <AvatarFallback>{user?.name?.charAt(0) || 'U'}</AvatarFallback>
                    </Avatar>
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" className="w-56">
                  <div className="px-2 py-1">
                    <p className="font-medium text-sm">{user?.name}</p>
                    <p className="text-xs text-muted-foreground">{user?.email}</p>
                    <p className="text-xs text-muted-foreground">{organization?.name}</p>
                  </div>
                  <Separator />
                  <DropdownMenuItem>Profil</DropdownMenuItem>
                  <DropdownMenuItem>Ustawienia</DropdownMenuItem>
                  <Separator />
                  <DropdownMenuItem className="text-destructive" onClick={() => useAuthStore.getState().logout()}>
                    <LogOut className="h-4 w-4 mr-2" />
                    Wyloguj
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </div>
          </div>
        </header>

        {/* Dashboard Content */}
        <div className="p-6 space-y-6">
          {/* KPIs Row */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 xl:grid-cols-6 gap-4">
            <KPICard title="Aktywne zlecenia" value={mockKpis.activeOrders} change={12.5} changeLabel="vs tydzień temu" icon={Package} trend="up" />
            <KPICard title="Przychód (mies.)" value={formatCurrency(mockKpis.totalRevenueCents)} change={8.3} changeLabel="vs mies. temu" icon={DollarSign} trend="up" />
            <KPICard title="Marża (mies.)" value={formatCurrency(mockKpis.totalMarginCents)} change={15.2} changeLabel="vs mies. temu" icon={TrendingUp} trend="up" />
            <KPICard title="Śr. marża" value={`${mockKpis.avgMarginPct}%`} change={2.1} changeLabel="p.p." icon={Target} trend="up" />
            <KPICard title="Faktury do zapłaty" value={formatCurrency(mockKpis.pendingInvoicesCents)} change={-5.2} changeLabel="vs tydzień temu" icon={Clock} trend="down" />
            <KPICard title="Przeterminowane" value={formatCurrency(mockKpis.overdueInvoicesCents)} change={0} changeLabel="wymaga uwagi" icon={AlertTriangle} trend="neutral" />
          </div>

          {/* Second KPI Row */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 xl:grid-cols-6 gap-4">
            <KPICard title="Aktywne pojazdy" value={`${mockKpis.activeVehicles} / 10`} change={0} changeLabel="" icon={Truck} />
            <KPICard title="Dostępni kierowcy" value={`${mockKpis.availableDrivers} / 12`} change={0} changeLabel="" icon={Users} />
            <KPICard title="Otwarte oferty" value={mockKpis.openDeals} change={16.7} changeLabel="vs tydzień temu" icon={Target} trend="up" />
            <KPICard title="Wygrane w tym m-cy" value={mockKpis.dealsWonThisMonth} change={50} changeLabel="vs m-cy temu" icon={TrendingUp} trend="up" />
            <KPICard title="Użycie AI (mies.)" value={formatNumber(mockKpis.aiUsageThisMonth)} change={23.4} changeLabel="vs m-cy temu" icon={Brain} trend="up" />
            <KPICard title="Koszt AI (mies.)" value={formatCurrency(mockKpis.aiCostThisMonthCents)} change={0} changeLabel="lokalne modele" icon={Zap} />
          </div>

          {/* Charts Row */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <RevenueChart />
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center justify-between">
                  Marża po trasach
                  <Select defaultValue="month" className="w-36">
                    <SelectTrigger className="h-8 text-xs">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="week">Tydzień</SelectItem>
                      <SelectItem value="month">Miesiąc</SelectItem>
                      <SelectItem value="quarter">Kwartał</SelectItem>
                    </SelectContent>
                  </Select>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="h-64">
                  <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={mockTopRoutes} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" vertical={false} />
                      <XAxis dataKey="route" tick={{ fontSize: 11, fill: '#64748b' }} axisLine={false} />
                      <YAxis tick={{ fontSize: 11, fill: '#64748b' }} axisLine={false} tickFormatter={(v) => v + '%'} />
                      <RechartsTooltip formatter={(value: number) => [value.toFixed(1) + '%', 'Śr. marża']} contentStyle={{ backgroundColor: '#1e293b', border: '1px solid #334155', borderRadius: '8px' }} />
                      <Line type="monotone" dataKey="avgMarginPct" stroke="#22c55e" strokeWidth={2} dot={{ r: 4 }} name="Śr. marża %" />
                    </LineChart>
                  </ResponsiveContainer>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Tables Row */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <OrdersTable />
            <TopEntitiesTable
              title="Top klienci (przychód)"
              data={mockTopClients}
              renderRow={(item, index) => (
                <TableRow key={item.name} className="hover:bg-muted/30">
                  <TableCell className="font-medium">{index + 1}. {item.name}</TableCell>
                  <TableCell className="text-center">{item.orders} zleceń</TableCell>
                  <TableCell className="text-right">{formatCurrency(item.revenueCents)}</TableCell>
                  <TableCell className="text-right font-medium text-green-600 dark:text-green-400">{item.marginPct}%</TableCell>
                  <TableCell className="text-right">
                    <span className={cn(
                      'badge',
                      item.changePct >= 0 ? 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400' : 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400'
                    )}>
                      {item.changePct >= 0 ? <TrendingUp className="h-3 w-3 mr-1" /> : <TrendingDown className="h-3 w-3 mr-1" />}
                      {Math.abs(item.changePct).toFixed(1)}%
                    </span>
                  </TableCell>
                </TableRow>
              )}
            />
          </div>

          {/* Bottom Row - Alerts & AI Insights */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <AlertsPanel />
            <AIInsightsPanel />
          </div>

          {/* Quick Actions */}
          <Card>
            <CardHeader>
              <CardTitle>Szybkie akcje</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex flex-wrap gap-3">
                <Button className="gap-2">
                  <Plus className="h-4 w-4" />
                  Nowe zlecenie
                </Button>
                <Button variant="outline" className="gap-2">
                  <Target className="h-4 w-4" />
                  Nowa oferta
                </Button>
                <Button variant="outline" className="gap-2">
                  <Plus className="h-4 w-4" />
                  Dodaj klienta
                </Button>
                <Button variant="outline" className="gap-2">
                  <Truck className="h-4 w-4" />
                  Przydziel pojazd
                </Button>
                <Button variant="outline" className="gap-2">
                  <Brain className="h-4 w-4" />
                  AI: Znajdź ładunki powrotne
                </Button>
                <Button variant="outline" className="gap-2">
                  <RefreshCw className="h-4 w-4" />
                  Sprawdź compliance
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  )
}