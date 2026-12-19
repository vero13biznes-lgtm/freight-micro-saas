'use client'

import { useState } from 'react'
import { api } from '@/lib/api'
import { useAuthStore } from '@/store/auth'
import { formatCurrency } from '@/lib/utils'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import { Badge } from '@/components/ui/badge'
import { DollarSign, FileText, Clock, AlertTriangle, TrendingDown } from 'lucide-react'
import { useEffect } from 'react'

export default function FinancePage() {
  const { isAuthenticated } = useAuthStore()
  const [invoices, setInvoices] = useState<any[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (!isAuthenticated) return
    loadInvoices()
  }, [isAuthenticated])

  const loadInvoices = async () => {
    try {
      setLoading(true)
      const data = await api.getInvoices({ page: 1, page_size: 50 })
      setInvoices(data.items || [])
    } catch (e) {
      setInvoices([])
    } finally {
      setLoading(false)
    }
  }

  if (!isAuthenticated) return null

  const totalPending = invoices.filter(i => i.status === 'SENT' || i.status === 'PARTIAL').reduce((sum, i) => sum + (i.grossAmountCents || 0), 0)
  const totalOverdue = invoices.filter(i => i.status === 'OVERDUE').reduce((sum, i) => sum + (i.grossAmountCents || 0), 0)

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-dark-bg">
      <div className="p-6">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="text-2xl font-bold text-slate-900 dark:text-white">Finanse</h1>
            <p className="text-slate-500 dark:text-slate-400">Faktury, płatności i kontrola marży</p>
          </div>
          <Button className="gap-2">
            <DollarSign className="h-4 w-4" />
            Nowa faktura
          </Button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
          <Card>
            <CardContent className="p-6">
              <div className="text-slate-500 dark:text-slate-400 text-sm">Do zapłaty</div>
              <div className="text-2xl font-bold">{formatCurrency(totalPending)}</div>
            </CardContent>
          </Card>
          <Card className="border-yellow-500/50">
            <CardContent className="p-6">
              <div className="text-yellow-600 dark:text-yellow-400 text-sm">Przeterminowane</div>
              <div className="text-2xl font-bold text-yellow-600 dark:text-yellow-400">{formatCurrency(totalOverdue)}</div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6">
              <div className="text-slate-500 dark:text-slate-400 text-sm">Wystawione (miesiąc)</div>
              <div className="text-2xl font-bold">{formatCurrency(invoices.reduce((sum, i) => sum + (i.grossAmountCents || 0), 0))}</div>
            </CardContent>
          </Card>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Faktury</CardTitle>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Numer</TableHead>
                  <TableHead>Klient / Przewoźnik</TableHead>
                  <TableHead>Typ</TableHead>
                  <TableHead className="text-right">Kwota</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Termin</TableHead>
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
                ) : invoices.length === 0 ? (
                  <TableRow>
                    <TableCell colSpan={6} className="text-center py-8 text-slate-500">Brak faktur</TableCell>
                  </TableRow>
                ) : (
                  invoices.map((inv) => (
                    <TableRow key={inv.id} className="hover:bg-muted/30">
                      <TableCell className="font-mono text-sm">{inv.number}</TableCell>
                      <TableCell>{inv.client?.name || inv.carrier?.name || '—'}</TableCell>
                      <TableCell className="text-xs capitalize">{inv.type}</TableCell>
                      <TableCell className="text-right text-sm">{formatCurrency(inv.grossAmountCents)}</TableCell>
                      <TableCell>
                        <Badge className={
                          inv.status === 'PAID' ? 'bg-green-100 text-green-700' :
                          inv.status === 'OVERDUE' ? 'bg-red-100 text-red-700' :
                          'bg-slate-100 text-slate-700'
                        }>{inv.status}</Badge>
                      </TableCell>
                      <TableCell className="text-sm">{inv.dueDate ? inv.dueDate.split('T')[0] : '—'}</TableCell>
                    </TableRow>
                  ))
                )}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}