'use client'

import { useState } from 'react'
import { api } from '@/lib/api'
import { useAuthStore } from '@/store/auth'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import { Badge } from '@/components/ui/badge'
import { Mail, Clock, Users, TrendingUp } from 'lucide-react'
import { useEffect } from 'react'

export default function CampaignsPage() {
  const { isAuthenticated } = useAuthStore()
  const [campaigns, setCampaigns] = useState<any[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (!isAuthenticated) return
    loadCampaigns()
  }, [isAuthenticated])

  const loadCampaigns = async () => {
    try {
      setLoading(true)
      const data = await api.getCampaigns()
      setCampaigns(data || [])
    } catch (e) {
      setCampaigns([])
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
            <h1 className="text-2xl font-bold text-slate-900 dark:text-white">Kampanie outreach</h1>
            <p className="text-slate-500 dark:text-slate-400">Zarządzaj kampaniami cold email i LinkedIn</p>
          </div>
          <Button className="gap-2">
            <Plus className="h-4 w-4" />
            Nowa kampania
          </Button>
        </div>

        <div className="card overflow-hidden">
          <CardHeader>
            <CardTitle>Aktywne kampanie</CardTitle>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Nazwa</TableHead>
                  <TableHead>Kanał</TableHead>
                  <TableHead className="text-center">Status</TableHead>
                  <TableHead className="text-right">Wysłano</TableHead>
                  <TableHead className="text-right">Otworzeń</TableHead>
                  <TableHead className="text-right">Odpowiedzi</TableHead>
                  <TableHead className="text-right">Spotkania</TableHead>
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
                ) : campaigns.length === 0 ? (
                  <TableRow>
                    <TableCell colSpan={7} className="text-center py-8 text-slate-500">Brak kampanj</TableCell>
                  </TableRow>
                ) : (
                  campaigns.map((c) => (
                    <TableRow key={c.id} className="hover:bg-muted/30">
                      <TableCell className="font-medium">{c.name}</TableCell>
                      <TableCell>{c.channel}</TableCell>
                      <TableCell className="text-center">
                        <Badge className="bg-blue-100 text-blue-700">Aktywna</Badge>
                      </TableCell>
                      <TableCell className="text-right">{c.stats?.sent || 0}</TableCell>
                      <TableCell className="text-right">{c.stats?.opened || 0}</TableCell>
                      <TableCell className="text-right">{c.stats?.replied || 0}</TableCell>
                      <TableCell className="text-right">{c.stats?.meetingsBooked || 0}</TableCell>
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