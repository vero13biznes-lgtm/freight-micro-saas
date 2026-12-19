'use client'

import { useState } from 'react'
import { api } from '@/lib/api'
import { useAuthStore } from '@/store/auth'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import { Plus, Users, Mail, Link, TrendingUp } from 'lucide-react'
import { useEffect } from 'react'

export default function LeadsPage() {
  const { isAuthenticated } = useAuthStore()
  const [leads, setLeads] = useState<any[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (!isAuthenticated) return
    loadLeads()
  }, [isAuthenticated])

  const loadLeads = async () => {
    try {
      setLoading(true)
      const data = await api.getLeads({ page: 1, page_size: 50 })
      setLeads(data.items || [])
    } catch (e) {
      setLeads([])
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
            <h1 className="text-2xl font-bold text-slate-900 dark:text-white">Lead Gen</h1>
            <p className="text-slate-500 dark:text-slate-400">Pozyskiwanie nowych klientów spedycyjnych</p>
          </div>
          <div className="flex gap-2">
            <Button className="gap-2">
              <Plus className="h-4 w-4" />
              Dodaj lead
            </Button>
            <Button variant="outline" className="gap-2">
              <TrendingUp className="h-4 w-4" />
              Eksport
            </Button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
          <Card>
            <CardContent className="p-6">
              <div className="text-slate-500 dark:text-slate-400 text-sm">Nowe leadsy</div>
              <div className="text-3xl font-bold">{leads.filter(l => l.status === 'NEW').length}</div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6">
              <div className="text-slate-500 dark:text-slate-400 text-sm">Skontaktowano</div>
              <div className="text-3xl font-bold text-blue-600 dark:text-blue-400">
                {leads.filter(l => l.status === 'CONTACTED').length}
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6">
              <div className="text-slate-500 dark:text-slate-400 text-sm">Spotkania</div>
              <div className="text-3xl font-bold text-orange-600 dark:text-orange-400">
                {leads.filter(l => l.status === 'MEETING_BOOKED').length}
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6">
              <div className="text-slate-500 dark:text-slate-400 text-sm">Skonwertowane</div>
              <div className="text-3xl font-bold text-green-600 dark:text-green-400">
                {leads.filter(l => l.status === 'CONVERTED').length}
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="card overflow-hidden">
          <CardHeader>
            <CardTitle>Lista leadów</CardTitle>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Firma</TableHead>
                  <TableHead>Kontakt</TableHead>
                  <TableHead>Stanowisko</TableHead>
                  <TableHead className="text-center">Źródło</TableHead>
                  <TableHead className="text-center">Status</TableHead>
                  <TableHead className="text-center">Score</TableHead>
                  <TableHead className="text-right">Dopasowanie ICP</TableHead>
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
                ) : leads.length === 0 ? (
                  <TableRow>
                    <TableCell colSpan={7} className="text-center py-8 text-slate-500">Brak leadów</TableCell>
                  </TableRow>
                ) : (
                  leads.map((lead) => (
                    <TableRow key={lead.id} className="hover:bg-muted/30">
                      <TableCell className="font-medium">{lead.companyName}</TableCell>
                      <TableCell>{lead.contactName}</TableCell>
                      <TableCell className="text-sm">{lead.contactTitle}</TableCell>
                      <TableCell className="text-center text-xs capitalize">{lead.source}</TableCell>
                      <TableCell className="text-center">
                        <Badge className={getStatusColor(lead.status)}>{lead.status}</Badge>
                      </TableCell>
                      <TableCell className="text-center">{lead.score || '—'}</TableCell>
                      <TableCell className="text-center text-xs">
                        {lead.icpFit === 'high' ? <span className="text-green-600 dark:text-green-400 font-medium">Wysokie</span> : lead.icpFit === 'medium' ? <span className="text-yellow-600 dark:text-yellow-400 font-medium">Średnie</span> : <span className="text-slate-500 font-medium">Niskie</span>}
                      </TableCell>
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

function getStatusColor(s: string): string {
  const c: Record<string, string> = {
    NEW: 'bg-slate-100 text-slate-700',
    ENRICHED: 'bg-purple-100 text-purple-700',
    QUALIFIED: 'bg-blue-100 text-blue-700',
    CONTACTED: 'bg-indigo-100 text-indigo-700',
    RESPONDED: 'bg-cyan-100 text-cyan-700',
    MEETING_BOOKED: 'bg-orange-100 text-orange-700',
    PROPOSAL_SENT: 'bg-purple-100 text-purple-700',
    NEGOTIATING: 'bg-orange-100 text-orange-700',
    CONVERTED: 'bg-green-100 text-green-700',
    LOST: 'bg-red-100 text-red-700',
    UNSUBSCRIBED: 'bg-slate-100 text-slate-700',
  }
  return c[s] || c.NEW
}