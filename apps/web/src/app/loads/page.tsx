'use client'

import { useState } from 'react'
import { api } from '@/lib/api'
import { useAuthStore } from '@/store/auth'
import { formatCurrency, getStatusColor, getStatusLabel, cn, getEquipmentLabel } from '@/lib/utils'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import { Input } from '@/components/ui/input'
import { Plus, Search, Filter, Truck, MapPin, DollarSign, Clock, RefreshCw } from 'lucide-react'
import { useEffect } from 'react'

export default function LoadsPage() {
  const { isAuthenticated } = useAuthStore()
  const [loads, setLoads] = useState<any[]>([])
  const [loading, setLoading] = useState(true)
  const [search, setSearch] = useState('')
  const [statusFilter, setStatusFilter] = useState('')

  useEffect(() => {
    if (!isAuthenticated) return
    loadLoads()
  }, [isAuthenticated])

  const loadLoads = async () => {
    try {
      setLoading(true)
      const data = await api.getLoads({ page: 1, page_size: 50, search })
      setLoads(data.items || [])
    } catch (e) {
      setLoads([])
    } finally {
      setLoading(false)
    }
  }

  const filtered = loads.filter(l => {
    const matchSearch = !search || (l.reference && l.reference.toLowerCase().includes(search.toLowerCase())) || (l.orderNumber && l.orderNumber.toLowerCase().includes(search.toLowerCase()))
    const matchStatus = !statusFilter || l.status === statusFilter
    return matchSearch && matchStatus
  })

  const statuses = ['POSTED', 'CARRIER_ASSIGNED', 'RATE_CONFIRMED', 'DISPATCHED', 'IN_TRANSIT', 'DELIVERED', 'INVOICED', 'CLOSED', 'CANCELLED']

  if (!isAuthenticated) return null

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-dark-bg">
      <div className="p-6">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="text-2xl font-bold text-slate-900 dark:text-white">Zlecenia</h1>
            <p className="text-slate-500 dark:text-slate-400">Zarządzaj wszystkimi zleceniami transportowymi</p>
          </div>
          <Button className="gap-2">
            <Plus className="h-4 w-4" />
            Nowe zlecenie
          </Button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-6">
          <div className="flex items-center gap-2">
            <Search className="h-4 w-4 text-slate-400" />
            <Input placeholder="Szukaj zlecenia..." value={search} onChange={(e) => setSearch(e.target.value)} className="w-full" />
          </div>
          <div className="flex items-center gap-2">
            <Filter className="h-4 w-4 text-slate-400" />
            <select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)} className="input w-full">
              <option value="">Wszystkie statusy</option>
              {statuses.map(s => <option key={s} value={s}>{getStatusLabel(s)}</option>)}
            </select>
          </div>
          <div className="flex items-center justify-end gap-2">
            <Button variant="outline" size="sm" onClick={loadLoads}>
              <RefreshCw className="h-4 w-4" />
              Odśwież
            </Button>
          </div>
        </div>

        <div className="card overflow-hidden">
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Nr zlecenia</TableHead>
                  <TableHead>Klient</TableHead>
                  <TableHead>Trasa</TableHead>
                  <TableHead>Typ</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead className="text-right">Marża</TableHead>
                  <TableHead className="text-right">Przychód</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {loading ? (
                  <TableRow>
                    <TableCell colSpan={7} className="text-center py-8">
                      <div className="flex justify-center">
                        <Skeleton className="h-8 w-32" />
                      </div>
                    </TableCell>
                  </TableRow>
                ) : filtered.length === 0 ? (
                  <TableRow>
                    <TableCell colSpan={7} className="text-center py-8 text-slate-500">Brak zleceń</TableCell>
                  </TableRow>
                ) : (
                  filtered.map((load) => (
                    <TableRow key={load.id} className="hover:bg-muted/30">
                      <TableCell className="font-mono text-sm">{load.orderNumber || load.reference}</TableCell>
                      <TableCell className="font-medium">{load.shipperOrg?.name || '—'}</TableCell>
                      <TableCell>
                        <div className="flex items-center gap-1 text-sm">
                          <MapPin className="h-3 w-3 text-slate-400" />
                          {load.originCity} → {load.destCity}
                        </div>
                      </TableCell>
                      <TableCell className="text-xs text-muted-foreground">{getEquipmentLabel(load.equipmentType)}</TableCell>
                      <TableCell>
                        <Badge className={getStatusColor(load.status)}>{getStatusLabel(load.status)}</Badge>
                      </TableCell>
                      <TableCell className="text-right font-medium">
                        {(load.marginPct ?? 0).toFixed(1)}%
                      </TableCell>
                      <TableCell className="text-right text-sm">{formatCurrency(load.clientRateCents ?? 0)}</TableCell>
                    </TableRow>
                  ))
                )}
              </TableBody>
            </Table>
          </div>
        </div>
      </div>
    </div>
  )
}