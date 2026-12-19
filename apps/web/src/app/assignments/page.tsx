'use client'

import { useState } from 'react'
import { api } from '@/lib/api'
import { useAuthStore } from '@/store/auth'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import { Badge } from '@/components/ui/badge'
import { Truck, User, Calendar, MapPin, Package } from 'lucide-react'
import { useEffect } from 'react'

export default function AssignmentsPage() {
  const { isAuthenticated } = useAuthStore()
  const [assignments, setAssignments] = useState<any[]>([])
  const [loading, setLoading] = useState(true)
  const [view, setView] = useState<'month' | 'week' | 'day'>('month')

  useEffect(() => {
    if (!isAuthenticated) return
    loadAssignments()
  }, [isAuthenticated])

  const loadAssignments = async () => {
    try {
      setLoading(true)
      const data = await api.getAssignmentsCalendar('2024-12-01', '2024-12-31')
      setAssignments(data.events || [])
    } catch (e) {
      setAssignments([])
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
            <h1 className="text-2xl font-bold text-slate-900 dark:text-white">Przydziały floty</h1>
            <p className="text-slate-500 dark:text-slate-400">Kalendarz pojazdów i kierowców — unikaj konfliktów</p>
          </div>
          <div className="flex gap-2">
            {['month', 'week', 'day'].map((v) => (
              <Button key={v} variant={view === v ? 'default' : 'outline'} size="sm" onClick={() => setView(v)}>
                {v === 'month' ? 'Miesiąc' : v === 'week' ? 'Tydzień' : 'Dzień'}
              </Button>
            ))}
            <Button className="gap-2">
              <Plus className="h-4 w-4" />
              Nowy przydział
            </Button>
          </div>
        </div>

        <div className="card overflow-hidden">
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Pojazd</TableHead>
                  <TableHead>Kierowca</TableHead>
                  <TableHead>Zlecenie</TableHead>
                  <TableHead>Od</TableHead>
                  <TableHead>Do</TableHead>
                  <TableHead>Status</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {loading ? (
                  <TableRow>
                    <TableCell colSpan={6} className="text-center py-8">
                      <div className="flex justify-center">
                        <Skeleton className="h-8 w-32" />
                      </div>
                    </TableCell>
                  </TableRow>
                ) : assignments.length === 0 ? (
                  <TableRow>
                    <TableCell colSpan={6} className="text-center py-8 text-slate-500">Brak przydziałów</TableCell>
                  </TableRow>
                ) : (
                  assignments.map((a) => (
                    <TableRow key={a.id} className="hover:bg-muted/30">
                      <TableCell className="font-medium">{a.vehicle?.regNumber || '—'}</TableCell>
                      <TableCell>{a.driver?.firstName && a.driver?.lastName ? a.driver.firstName + ' ' + a.driver.lastName : '—'}</TableCell>
                      <TableCell>{a.order?.orderNumber || '—'}</TableCell>
                      <TableCell className="text-sm">{a.startDate ? a.startDate.split('T')[0] : '—'}</TableCell>
                      <TableCell className="text-sm">{a.endDate ? a.endDate.split('T')[0] : '—'}</TableCell>
                      <TableCell>
                        <Badge className={a.status === 'ACTIVE' ? 'bg-green-100 text-green-700' : a.status === 'PLANNED' ? 'bg-blue-100 text-blue-700' : 'bg-slate-100 text-slate-700'}>
                          {a.status === 'ACTIVE' ? 'Aktywny' : a.status === 'PLANNED' ? 'Planowany' : 'Zakończony'}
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