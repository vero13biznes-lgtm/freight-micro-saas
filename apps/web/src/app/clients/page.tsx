'use client'

import { useState } from 'react'
import { api } from '@/lib/api'
import { useAuthStore } from '@/store/auth'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import { Input } from '@/components/ui/input'
import { Badge } from '@/components/ui/badge'
import { Search, Plus, Users, Truck, MapPin, Phone, Mail } from 'lucide-react'
import { useEffect } from 'react'

export default function ClientsPage() {
  const { isAuthenticated } = useAuthStore()
  const [clients, setClients] = useState<any[]>([])
  const [loading, setLoading] = useState(true)
  const [search, setSearch] = useState('')

  useEffect(() => {
    if (!isAuthenticated) return
    loadClients()
  }, [isAuthenticated])

  const loadClients = async () => {
    try {
      setLoading(true)
      const data = await api.getClients({ page: 1, page_size: 50 })
      setClients(data.items || [])
    } catch (e) {
      setClients([])
    } finally {
      setLoading(false)
    }
  }

  if (!isAuthenticated) return null

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-dark-bg">
      <div className="p-6">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="text-2xl font-bold text-slate-900 dark:text-white">Klienci</h1>
            <p className="text-slate-500 dark:text-slate-400">Zarządzaj relacjami z klientami i historią współpracy</p>
          </div>
          <Button className="gap-2">
            <Plus className="h-4 w-4" />
            Nowy klient
          </Button>
        </div>

        <div className="mb-6">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
            <Input placeholder="Szukaj klienta..." value={search} onChange={(e) => setSearch(e.target.value)} className="pl-10 w-full" />
          </div>
        </div>

        <div className="card overflow-hidden">
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Nazwa</TableHead>
                  <TableHead>NIP</TableHead>
                  <TableHead>Miasto</TableHead>
                  <TableHead>Email</TableHead>
                  <TableHead className="text-right">Zlecenia</TableHead>
                  <TableHead className="text-right">Przychód</TableHead>
                  <TableHead>Status</TableHead>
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
                ) : (
                  clients.filter(c => !search || c.name.toLowerCase().includes(search.toLowerCase())).map((client) => (
                    <TableRow key={client.id} className="hover:bg-muted/30">
                      <TableCell className="font-medium">{client.name}</TableCell>
                      <TableCell className="text-sm text-muted-foreground">{client.nip || '—'}</TableCell>
                      <TableCell>{client.city}</TableCell>
                      <TableCell>{client.contactEmail}</TableCell>
                      <TableCell className="text-right">{client.orderCount || 0}</TableCell>
                      <TableCell className="text-right text-sm">{formatCurrency(client.revenueCents ?? 0)}</TableCell>
                      <TableCell>
                        <Badge className={client.isActive ? 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400' : 'bg-slate-100 text-slate-700'}>
                          {client.isActive ? 'Aktywny' : 'Nieaktywny'}
                        </Badge>
                      </TableCell>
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