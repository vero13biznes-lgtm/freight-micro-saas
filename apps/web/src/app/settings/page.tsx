'use client'

import { useState } from 'react'
import { api } from '@/lib/api'
import { useAuthStore } from '@/store/auth'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Badge } from '@/components/ui/badge'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import { Separator } from '@/components/ui/separator'
import { Settings, Bell, Mail, Globe, Shield, Palette, Lock } from 'lucide-react'
import { useEffect } from 'react'

export default function SettingsPage() {
  const { isAuthenticated, organization, updateOrganization } = useAuthStore()
  const [tab, setTab] = useState('organization')
  const [settings, setSettings] = useState<any>({})

  useEffect(() => {
    if (!isAuthenticated) return
    loadSettings()
  }, [isAuthenticated])

  const loadSettings = async () => {
    try {
      const data = await api.getSettings()
      setSettings(data || {})
    } catch (e) {
      setSettings({})
    }
  }

  if (!isAuthenticated) return null

  const tabs = [
    { id: 'organization', label: 'Organizacja', icon: Settings },
    { id: 'billing', label: 'Płatności', icon: Bell },
    { id: 'integrations', label: 'Integracje', icon: Globe },
    { id: 'security', label: 'Bezpieczeństwo', icon: Shield },
    { id: 'ai', label: 'AI', icon: Palette },
  ]

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-dark-bg">
      <div className="p-6">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="text-2xl font-bold text-slate-900 dark:text-white">Ustawienia</h1>
            <p className="text-slate-500 dark:text-slate-400">Konfiguruj swoją firmę i preferencje</p>
          </div>
        </div>

        <div className="flex gap-1">
          {tabs.map((t) => (
            <Button
              key={t.id}
              variant={tab === t.id ? 'default' : 'outline'}
              onClick={() => setTab(t.id)}
              className="flex items-center gap-2"
            >
              <t.icon className="h-4 w-4" />
              {t.label}
            </Button>
          ))}
        </div>

        <Separator className="my-6" />

        {tab === 'organization' && (
          <div className="max-w-2xl">
            <Card>
              <CardHeader>
                <CardTitle>Dane organizacji</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <label className="label">Nazwa firmy</label>
                  <Input defaultValue={organization?.name || ''} />
                </div>
                <div>
                  <label className="label">Email kontaktowy</label>
                  <Input type="email" defaultValue={organization?.contactEmail || ''} />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="label">Miasto</label>
                    <Input defaultValue={organization?.city || ''} />
                  </div>
                  <div>
                    <label className="label">Kraj</label>
                    <Input defaultValue={organization?.country || 'PL'} />
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="label">Numer MC</label>
                    <Input defaultValue={organization?.mcNumber || ''} />
                  </div>
                  <div>
                    <label className="label">Numer DOT</label>
                    <Input defaultValue={organization?.dotNumber || ''} />
                  </div>
                </div>
                <div>
                  <label className="label">Numer VAT</label>
                  <Input defaultValue={organization?.vatNumber || ''} />
                </div>
              </CardContent>
              <CardContent className="pt-0 pb-6">
                <Button onClick={() => updateOrganization({})}>Zapisz zmiany</Button>
              </CardContent>
            </Card>
          </div>
        )}

        {tab === 'billing' && (
          <div className="max-w-2xl">
            <Card>
              <CardHeader>
                <CardTitle>Subskrypcja i płatności</CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="p-4 bg-primary/5 rounded-lg border border-primary/10">
                  <h3 className="font-medium text-primary">Plan: Starter</h3>
                  <p className="text-sm text-slate-500">299 zł / miesiąc</p>
                  <p className="text-xs text-slate-400 mt-2">Do 5 użytkowników, nieograniczone zlecenia, AI dispatcher</p>
                </div>
                <Button className="w-full">Zarządzaj subskrypcją (Paddle)</Button>
              </CardContent>
            </Card>
          </div>
        )}

        {tab === 'integrations' && (
          <div className="max-w-2xl">
            <Card>
              <CardHeader>
                <CardTitle>Integracje zewnętrzne</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {[
                  { name: 'Trans.eu', desc: 'Giełda ładunków', active: false },
                  { name: 'TIMOCOM', desc: 'Giełda ładunków', active: false },
                  { name: 'E-mail (IMAP/SMTP)', desc: 'Parsowanie ofert z maili', active: false },
                  { name: 'KSeF', desc: 'Polski system e-faktur', active: false },
                  { name: 'Paddle', desc: 'Płatności i fakturowanie', active: true },
                ].map((item) => (
                  <div key={item.name} className="flex items-center justify-between p-3 border rounded-lg">
                    <div>
                      <div className="font-medium">{item.name}</div>
                      <div className="text-xs text-slate-500">{item.desc}</div>
                    </div>
                    <Badge className={item.active ? 'bg-green-100 text-green-700' : 'bg-slate-100 text-slate-500'}>
                      {item.active ? 'Aktywne' : 'Nieaktywne'}
                    </Badge>
                  </div>
                ))}
              </CardContent>
            </Card>
          </div>
        )}

        {tab === 'security' && (
          <div className="max-w-2xl">
            <Card>
              <CardHeader>
                <CardTitle>Bezpieczeństwo</CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="p-4 bg-muted rounded-lg border">
                  <div className="flex items-center justify-between mb-2">
                    <span className="font-medium">Uwierzytelnianie dwuetapowe (2FA)</span>
                    <span className="text-xs text-slate-500">Wyłączone</span>
                  </div>
                  <Button variant="outline" size="sm">Włącz 2FA</Button>
                </div>
                <div className="p-4 bg-muted rounded-lg border">
                  <div className="flex items-center justify-between mb-2">
                    <span className="font-medium">Logi audytu</span>
                    <span className="text-xs text-slate-500">Włączone</span>
                  </div>
                  <Button variant="outline" size="sm">Zobacz logi</Button>
                </div>
              </CardContent>
            </Card>
          </div>
        )}

        {tab === 'ai' && (
          <div className="max-w-2xl">
            <Card>
              <CardHeader>
                <CardTitle>Konfiguracja AI</CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="space-y-2">
                  <label className="label">Dostawca modelu AI</label>
                  <select className="input w-full">
                    <option value="ollama">Ollama (lokalnie, darmowy)</option>
                    <option value="groq">Groq (fallback)</option>
                    <option value="openrouter">OpenRouter</option>
                  </select>
                </div>
                <div className="space-y-2">
                  <label className="label">Model</label>
                  <Input defaultValue="qwen2.5:7b" />
                </div>
                <div className="p-3 bg-blue-50 rounded-lg border border-blue-100">
                  <p className="text-sm text-blue-800">AI działa lokalnie na Twoim komputerze przez Ollama — darmowe i prywatne.</p>
                </div>
              </CardContent>
            </Card>
          </div>
        )}
      </div>
    </div>
  )
}