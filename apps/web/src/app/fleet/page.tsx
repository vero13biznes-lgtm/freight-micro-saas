'use client'

import { useState } from 'react'
import { api } from '@/lib/api'
import { useAuthStore } from '@/store/auth'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import { Badge } from '@/components/ui/badge'
import { Truck, MapPin, Calendar, User, AlertTriangle } from 'lucide-react'
import { useEffect } from 'react'

export default function FleetPage() {
  const { isAuthenticated } = useAuthStore()
  const [vehicles, setVehicles] = useState<any[]>([])
  const [drivers, setDrivers] = useState<any[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (!isAuthenticated) return
    loadData()
  }, [isAuthenticated])

  const loadData = async () => {
    try {
      setLoading(true)
      const [vData, dData] = await Promise.all([
        api.getVehicles({ page: 1, page_size: 50 }),
        api.getDrivers({ page: 1, page_size: 50 })
      ])
      setVehicles(vData.items || [])
      setDrivers(dData.items || [])
    } catch (e) {
      setVehicles([])
      setDrivers([])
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
            <h1 className="text-2xl font-bold text-slate-900 dark:text-white">Flota</h1>
            <p className="text-slate-500 dark:text-slate-400">Zarządzaj pojazdami i kierowcami</p>
          </div>
          <div className="flex gap-2">
            <Button variant="outline" size="sm" className="gap-2">
              <Truck className="h-4 w-4" />
              Pojazd
            </Button>
            <Button variant="outline" size="sm" className="gap-2">
              <User className="h-4 w-4" />
              Kierowca
            </Button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Truck className="h-5 w-5" />
                Pojazdy ({vehicles.length})
              </CardTitle>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Rejestracja</TableHead>
                    <TableHead>Marka / Model</TableHead>
                    <TableHead>Typ</TableHead>
                    <TableHead>Status</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {loading ? (
                    <TableRow>
                      <TableCell colSpan={4} className="text-center py-8">
                        <div className="flex justify-center">
                          <Skeleton className="h-8 w-32" />
                        </div>
                      </TableCell>
                    </TableRow>
                  ) : (
                    vehicles.map((v) => (
                      <TableRow key={v.id} className="hover:bg-muted/30">
                        <TableCell className="font-mono text-sm">{v.regNumber}</TableCell>
                        <TableCell>{v.brand} {v.model}</TableCell>
                        <TableCell className="text-xs">{v.equipmentType}</TableCell>
                        <TableCell>
                          <Badge className={v.isActive ? 'bg-green-100 text-green-700' : 'bg-slate-100 text-slate-700'}>
                            {v.isActive ? 'Aktywny' : 'Nieaktywny'}
                          </Badge>
                        </TableCell>
                      </TableRow>
                    ))
                  )}
                </TableBody>
              </Table>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <User className="h-5 w-5" />
                Kierowcy ({drivers.length})
              </CardTitle>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Imię i nazwisko</TableHead>
                    <TableHead>Prawo jazdy</TableHead>
                    <TableHead>ADR</TableHead>
                    <TableHead>Dostępność</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {loading ? (
                    <TableRow>
                      <TableCell colSpan={4} className="text-center py-8">
                        <div className="flex justify-center">
                          <Skeleton className="h-8 w-32" />
                        </div>
                      </TableCell>
                    </TableRow>
                  ) : (
                    drivers.map((d) => (
                      <TableRow key={d.id} className="hover:bg-muted/30">
                        <TableCell className="font-medium">{d.firstName} {d.lastName}</TableCell>
                        <TableCell className="text-sm">{d.licenseNumber}</TableCell>
                        <TableCell className="text-xs">{d.adrCertificates?.length > 0 ? 'TAK' : 'NIE'}</TableCell>
                        <TableCell>
                          <Badge className={d.isAvailable ? 'bg-green-100 text-green-700' : 'bg-slate-100 text-slate-700'}>
                            {d.isAvailable ? 'Dostępny' : 'Zajęty'}
                          </Badge>
                        </TableCell>
                      </TableRow>
                    ))
                  )}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}