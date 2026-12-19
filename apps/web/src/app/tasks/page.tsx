'use client'

import { useState } from 'react'
import { api } from '@/lib/api'
import { useAuthStore } from '@/store/auth'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import { Plus, Clock, Check, AlertTriangle, User, Mail } from 'lucide-react'
import { useEffect } from 'react'

export default function TasksPage() {
  const { isAuthenticated } = useAuthStore()
  const [tasks, setTasks] = useState<any[]>([])
  const [loading, setLoading] = useState(true)
  const [view, setView] = useState<'my' | 'all'>('my')

  useEffect(() => {
    if (!isAuthenticated) return
    loadTasks()
  }, [isAuthenticated])

  const loadTasks = async () => {
    try {
      setLoading(true)
      const data = view === 'my' ? await api.getMyTasks({ page: 1, page_size: 50 }) : await api.getTasks({ page: 1, page_size: 50 })
      setTasks(data.items || [])
    } catch (e) {
      setTasks([])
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
            <h1 className="text-2xl font-bold text-slate-900 dark:text-white">Zadania</h1>
            <p className="text-slate-500 dark:text-slate-400">Zarządzaj zadaniami i follow-upami</p>
          </div>
          <div className="flex gap-2">
            <Button variant={view === 'my' ? 'default' : 'outline'} size="sm" onClick={() => setView('my')}>
              <User className="h-4 w-4 mr-1" />
              Moje
            </Button>
            <Button variant={view === 'all' ? 'default' : 'outline'} size="sm" onClick={() => setView('all')}>
              <Clock className="h-4 w-4 mr-1" />
              Wszystkie
            </Button>
            <Button className="gap-2">
              <Plus className="h-4 w-4" />
              Nowe
            </Button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
          <Card>
            <CardContent className="p-6">
              <div className="text-slate-500 dark:text-slate-400 text-sm">Łącznie</div>
              <div className="text-3xl font-bold">{tasks.length}</div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6">
              <div className="text-slate-500 dark:text-slate-400 text-sm">Przeterminowane</div>
              <div className="text-3xl font-bold text-red-600 dark:text-red-400">
                {tasks.filter(t => t.status === 'OVERDUE').length}
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6">
              <div className="text-slate-500 dark:text-slate-400 text-sm">W trakcie</div>
              <div className="text-3xl font-bold text-blue-600 dark:text-blue-400">
                {tasks.filter(t => t.status === 'IN_PROGRESS').length}
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6">
              <div className="text-slate-500 dark:text-slate-400 text-sm">Zakończone</div>
              <div className="text-3xl font-bold text-green-600 dark:text-green-400">
                {tasks.filter(t => t.status === 'COMPLETED').length}
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="card overflow-hidden">
          <CardHeader>
            <CardTitle>Lista zadań</CardTitle>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Tytuł</TableHead>
                  <TableHead>Typ</TableHead>
                  <TableHead className="text-center">Priorytet</TableHead>
                  <TableHead className="text-center">Status</TableHead>
                  <TableHead>Termin</TableHead>
                  <TableHead>Powiązane</TableHead>
                  <TableHead className="text-right">Akcja</TableHead>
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
                ) : tasks.length === 0 ? (
                  <TableRow>
                    <TableCell colSpan={7} className="text-center py-8 text-slate-500">Brak zadań</TableCell>
                  </TableRow>
                ) : (
                  tasks.map((task) => (
                    <TableRow key={task.id} className="hover:bg-muted/30">
                      <TableCell className="font-medium">{task.title}</TableCell>
                      <TableCell className="text-xs capitalize">{task.type}</TableCell>
                      <TableCell className="text-center">
                        <Badge className={getPriorityColor(task.priority)}>{task.priority}</Badge>
                      </TableCell>
                      <TableCell className="text-center">
                        <Badge className={getStatusColor(task.status)}>{task.status}</Badge>
                      </TableCell>
                      <TableCell className="text-sm">{task.dueDate ? task.dueDate.split('T')[0] : '—'}</TableCell>
                      <TableCell className="text-xs text-slate-500">{task.deal?.title || task.order?.orderNumber || '—'}</TableCell>
                      <TableCell className="text-right">
                        <Button variant="ghost" size="sm">
                          <Check className="h-4 w-4" />
                        </Button>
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

function getPriorityColor(p: string): string {
  const c: Record<string, string> = { LOW: 'bg-slate-100 text-slate-700', MEDIUM: 'bg-blue-100 text-blue-700', HIGH: 'bg-orange-100 text-orange-700', URGENT: 'bg-red-100 text-red-700' }
  return c[p] || c.MEDIUM
}
function getStatusColor(s: string): string {
  const c: Record<string, string> = { PENDING: 'bg-slate-100 text-slate-700', IN_PROGRESS: 'bg-blue-100 text-blue-700', COMPLETED: 'bg-green-100 text-green-700', OVERDUE: 'bg-red-100 text-red-700' }
  return c[s] || c.PENDING
}