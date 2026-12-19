'use client'

import { useState } from 'react'
import { api } from '@/lib/api'
import { useAuthStore } from '@/store/auth'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import { Plus, Target, TrendingUp, TrendingDown, Truck, User } from 'lucide-react'
import { useEffect } from 'react'

const stages = ['NEW', 'QUALIFIED', 'PROPOSAL', 'NEGOTIATION', 'WON', 'LOST']

export default function DealsPage() {
  const { isAuthenticated } = useAuthStore()
  const [deals, setDeals] = useState<any[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (!isAuthenticated) return
    loadDeals()
  }, [isAuthenticated])

  const loadDeals = async () => {
    try {
      setLoading(true)
      const data = await api.getDeals({ page: 1, page_size: 50 })
      setDeals(data.items || [])
    } catch (e) {
      setDeals([])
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
            <h1 className="text-2xl font-bold text-slate-900 dark:text-white">Oferty (Pipeline)</h1>
            <p className="text-slate-500 dark:text-slate-400">Kanban ofert — śledź konwersję od nowej do wygranej</p>
          </div>
          <Button className="gap-2">
            <Plus className="h-4 w-4" />
            Nowa oferta
          </Button>
        </div>

        {/* Kanban Board */}
        <div className="flex gap-2 overflow-x-auto pb-4">
          {stages.map((stage) => {
            const stageDeals = deals.filter(d => d.stage === stage)
            const totalValue = stageDeals.reduce((sum, d) => sum + (d.valueCents || 0), 0)
            return (
              <div key={stage} className="flex-shrink-0 w-[320px] bg-muted/30 rounded-lg p-3">
                <div className="flex items-center justify-between mb-3 px-2">
                  <span className="font-medium text-sm">{stage}</span>
                  <Badge className="text-xs">{stageDeals.length}</Badge>
                </div>
                <div className="flex-1 min-h-[400px] space-y-2">
                  {stageDeals.map((deal) => (
                    <div key={deal.id} className="card p-4 cursor-pointer hover:shadow-md transition-shadow">
                      <div className="font-medium text-sm">{deal.title}</div>
                      <div className="text-xs text-slate-500 mt-1">{deal.client?.name || '—'}</div>
                      <div className="mt-2 text-sm font-bold">{deal.valueCents ? (deal.valueCents / 100).toLocaleString('pl-PL') + ' zł' : '0 zł'}</div>
                      <div className="mt-2 text-xs text-slate-500">Prawdopodobieństwo: {deal.probability}%</div>
                    </div>
                  ))}
                  {stageDeals.length === 0 && (
                    <div className="text-center py-4 text-xs text-slate-400">Brak ofert</div>
                  )}
                </div>
                <div className="pt-2 border-t border-slate-200 dark:border-dark-border text-xs font-semibold text-center">
                  {totalValue > 0 ? (totalValue / 100).toLocaleString('pl-PL') + ' zł' : '0 zł'}
                </div>
              </div>
            )
          })}
        </div>

        {/* List view */}
        <div className="mt-8 card overflow-hidden">
          <CardHeader>
            <CardTitle>Szczegóły ofert</CardTitle>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Tytuł</TableHead>
                  <TableHead>Klient</TableHead>
                  <TableHead>Etap</TableHead>
                  <TableHead className="text-right">Wartość</TableHead>
                  <TableHead>Prawd.</TableHead>
                  <TableHead>Oczekiwana zamk.</TableHead>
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
                ) : (
                  deals.map((deal) => (
                    <TableRow key={deal.id} className="hover:bg-muted/30">
                      <TableCell className="font-medium">{deal.title}</TableCell>
                      <TableCell>{deal.client?.name || '—'}</TableCell>
                      <TableCell>
                        <Badge className={getStageColor(deal.stage)}>{deal.stage}</Badge>
                      </TableCell>
                      <TableCell className="text-right text-sm">{deal.valueCents ? (deal.valueCents / 100).toLocaleString('pl-PL') : '0'}</TableCell>
                      <TableCell className="text-center">{deal.probability}%</TableCell>
                      <TableCell className="text-sm">{deal.expectedCloseDate ? deal.expectedCloseDate.split('T')[0] : '—'}</TableCell>
                    </TableRow>
                  ))
                )}
              </TableBody>
            </Table>
          </CardContent>
        </div>
      </div>
    </div>
  )
}

function getStageColor(stage: string): string {
  const colors: Record<string, string> = {
    NEW: 'bg-slate-100 text-slate-700',
    QUALIFIED: 'bg-blue-100 text-blue-700',
    PROPOSAL: 'bg-purple-100 text-purple-700',
    NEGOTIATION: 'bg-orange-100 text-orange-700',
    WON: 'bg-green-100 text-green-700',
    LOST: 'bg-red-100 text-red-700',
  }
  return colors[stage] || colors.NEW
}