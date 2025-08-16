'use client'

import { useEffect, useRef } from 'react'
import { MapContainer, TileLayer, Marker, Popup, Polyline } from 'react-leaflet'
import 'leaflet/dist/leaflet.css'
import L from 'leaflet'

// Fix for default markers in react-leaflet
delete (L.Icon.Default.prototype as any)._getIconUrl
L.Icon.Default.mergeOptions({
  iconRetinaUrl: '/marker-icon-2x.png',
  iconUrl: '/marker-icon.png',
  shadowUrl: '/marker-shadow.png',
})

interface RoutePoint {
  name: string
  coordinates: [number, number]
  description: string
  day?: number
}

interface RouteMapProps {
  routePoints: RoutePoint[]
  center?: [number, number]
  zoom?: number
  editable?: boolean
  onRouteChange?: (newRoute: RoutePoint[]) => void
}

export default function RouteMap({ 
  routePoints, 
  center = [27.5, 93.5], 
  zoom = 7,
  editable = false,
  onRouteChange 
}: RouteMapProps) {
  const mapRef = useRef<L.Map | null>(null)

  const coordinates = routePoints.map(point => point.coordinates)

  const handleMapClick = (e: any) => {
    if (!editable || !onRouteChange) return
    
    const { lat, lng } = e.latlng
    const newPoint: RoutePoint = {
      name: `Point ${routePoints.length + 1}`,
      coordinates: [lat, lng],
      description: 'Custom route point'
    }
    
    onRouteChange([...routePoints, newPoint])
  }

  return (
    <div className="w-full h-96 rounded-lg overflow-hidden border">
      <MapContainer
        center={center}
        zoom={zoom}
        style={{ height: '100%', width: '100%' }}
        ref={mapRef}
        onclick={handleMapClick}
        className={editable ? 'cursor-crosshair' : ''}
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        
        {routePoints.map((point, index) => (
          <Marker key={index} position={point.coordinates}>
            <Popup>
              <div className="text-sm">
                <h3 className="font-semibold">{point.name}</h3>
                <p className="text-gray-600">{point.description}</p>
                {point.day && <p className="text-blue-600 font-medium">Day {point.day}</p>}
              </div>
            </Popup>
          </Marker>
        ))}
        
        {coordinates.length > 1 && (
          <Polyline 
            positions={coordinates} 
            color="#3b82f6" 
            weight={3}
            opacity={0.8}
          />
        )}
      </MapContainer>
    </div>
  )
}