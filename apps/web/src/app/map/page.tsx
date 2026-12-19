'use client'

import { useState, useEffect } from 'react'
import { MapContainer, TileLayer, Marker, Popup, Polyline, useMap } from 'leaflet'
import 'leaflet/dist/leaflet.css'
import { api } from '@/lib/api'
import { useAuthStore } from '@/store/auth'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { MapPin, Truck, Route, Plus, Search } from 'lucide-react'
import { useMapEvents } from 'react-leaflet'

export default function MapPage() {
  const { isAuthenticated } = useAuthStore()
  const [center, setCenter] = useState([52.2297, 21.0122]) // Warszawa
  const [zoom, setZoom] = useState(7)
  const [loading, setLoading] = useState(true)
  const [routes, setRoutes] = useState<any[]>([])

  useEffect(() => {
    if (!isAuthenticated) return
    loadRoutes()
  }, [isAuthenticated])

  const loadRoutes = async () => {
    try {
      setLoading(true)
      const data = await api.getRoutes ? await api.getRoutes({ page: 1, page_size: 20 }) : { items: [] }
      setRoutes(data.items || [])
    } catch (e) {
      setRoutes([])
    } finally {
      setLoading(false)
    }
  }

  if (!isAuthenticated) return null

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-dark-bg">
      <div className="flex items-center justify-between mb-6 p-6">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 dark:text-white">Mapa i trasy</h1>
          <p className="text-slate-500 dark:text-slate-400">Wizualizacja zleceń na mapie z OSRM</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" size="sm" className="gap-2">
            <Plus className="h-4 w-4" />
            Nowa trasa
          </Button>
          <Button variant="outline" size="sm" className="gap-2">
            <Search className="h-4 w-4" />
            Szukaj
          </Button>
        </div>
      </div>

      <div className="flex h-[calc(100vh-140px)]">
        <div className="flex-1 relative">
          <MapContainer center={center} zoom={zoom} style={{ height: '100%', width: '100%' }}>
            <TileLayer
              url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
              attribution='&copy; <a href="http://osm.org/copyright">OpenStreetMap</a> contributors'
            />
            {routes.map((route) => (
              <Polyline
                key={route.id}
                positions={route.points?.map((p: any) => [p.lat, p.lng]) || []}
                color="#0ea5e9"
                weight={3}
              />
            ))}
            {routes.map((route, i) => (
              <Marker key={route.id + '-start'} position={[route.points?.[0]?.lat || 52.2297, route.points?.[0]?.lng || 21.0122]}>
                <Popup>{route.name}</Popup>
              </Marker>
            ))}
          </MapContainer>
        </div>
        <div className="w-80 bg-white dark:bg-dark-card border-l border-slate-200 dark:border-dark-border p-4 overflow-y-auto">
          <Card>
            <CardHeader>
              <CardTitle>Aktywne trasy ({routes.length})</CardTitle>
            </CardHeader>
            <CardContent className="p-4">
              {loading ? (
                <div className="flex justify-center py-4">
                  <Skeleton className="h-4 w-24" />
                </div>
              ) : (
                routes.map((route) => (
                  <div key={route.id} className="mb-3 p-3 rounded-lg border border-slate-200 dark:border-dark-border">
                    <div className="font-medium text-sm">{route.name}</div>
                    <div className="text-xs text-slate-500 mt-1">
                      {route.distanceKm?.toFixed(0)} km • {route.durationHours?.toFixed(1)} h
                    </div>
                    <div className="text-xs text-slate-500 mt-1">
                      Koszt: {route.totalCostCents ? (route.totalCostCents / 100).toFixed(0) + ' PLN' : '—'}
                    </div>
                  </div>
                ))
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}