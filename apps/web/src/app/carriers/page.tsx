'use client'

import { useState } from 'react'
import { api } from '@/lib/api'
import { useAuthStore } from '@/store/auth'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import { Input } from '@/components/ui/input'
import { Badge } from '@/components/ui/badge'
import { Search, Plus, Truck, MapPin, Shield, AlertTriangle } from 'lucide-react'
import { useEffect } from 'react'

export default function CarriersPage() {
  const { isAuthenticated } = useAuthStore()
  const [carriers, setCarriers] = useState<any[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (!isAuthenticated) return
    loadCarriers()
  }, [isAuthenticated])

  const loadCarriers = async () => {
    try {
      setLoading(true)
      const data = await api.getCarriers({ page: 1, page_size: 50 })
      setCarriers(data.items || [])
    } catch (e) {
      setCarriers([])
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
            <h1 className="text-2xl font-bold text-slate-900 dark:text-white">Przewoźnicy</h1>
            <p className="text-slate-500 dark:text-slate-400">Zarządzaj bazą przewoźników i ich compliance</p>
          </div>
          <Button className="gap-2">
            <Plus className="h-4 w-4" />
            Nowy przewoźnik
          </Button>
        </div>

        <div className="card overflow-hidden">
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Nazwa</TableHead>
                  <TableHead>MC / DOT</TableHead>
                  <TableHead>Miasto</TableHead>
                  <TableHead>Email</TableHead>
                  <TableHead className="text-center">Compliance</TableHead>
                  <TableHead className="text-right">Ocena</TableHead>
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
                  carriers.map((carrier) => (
                    <TableRow key={carrier.id} className="hover:bg-muted/30">
                      <TableCell className="font-medium">{carrier.name}</TableCell>
                      <TableCell className="text-sm">{carrier.mcNumber || '—'} / {carrier.dotNumber || '—'}</TableCell>
                      <TableCell>{carrier.city}</TableCell>
                      <TableCell>{carrier.contactEmail}</TableCell>
                      <TableCell className="text-center">
                        <Badge className={carrier.compliance?.authorityStatus === 'ACTIVE' && carrier.compliance?.insuranceExpiry > new Date().toISOString() ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}>
                          {carrier.compliance?.authorityStatus === 'ACTIVE' ? 'OK' : 'BLOKADA'}
                        </Badge>
                      </TableCell>
                      <TableCell className="text-right">{carrier.rating || '—'}</TableCell>
                      <TableCell>
                        <Badge className={carrier.isActive ? 'bg-green-100 text-green-700' : 'bg-slate-100 text-slate-700'}>
                          {carrier.isActive ? 'Aktywny' : 'Nieaktywny'}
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