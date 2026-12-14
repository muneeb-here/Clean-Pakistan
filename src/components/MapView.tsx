import { useEffect, useRef } from 'react'
import L from 'leaflet'
import type { Complaint } from '../types'

interface MapViewProps {
  complaints?: Complaint[]
  selected?: { lat: number; lng: number }
  onPick?: (lat: number, lng: number) => void
  height?: number
}

export default function MapView({ complaints = [], selected, onPick, height = 300 }: MapViewProps) {
  const mapRef = useRef<HTMLDivElement>(null)
  const mapInstance = useRef<L.Map | null>(null)
  const markerRef = useRef<L.CircleMarker | null>(null)

  useEffect(() => {
    if (!mapRef.current || mapInstance.current) return
    const map = L.map(mapRef.current, { scrollWheelZoom: false }).setView(
      [24.8607, 67.0011],
      11,
    )
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '&copy; OpenStreetMap contributors',
      maxZoom: 19,
    }).addTo(map)
    map.on('click', (event) => {
      onPick?.(event.latlng.lat, event.latlng.lng)
    })
    mapInstance.current = map
    return () => {
      map.remove()
      mapInstance.current = null
    }
  }, [onPick])

  useEffect(() => {
    const map = mapInstance.current
    if (!map) return
    map.eachLayer((layer) => {
      if (layer instanceof L.CircleMarker && layer !== markerRef.current) map.removeLayer(layer)
    })
    complaints.forEach((complaint) => {
      const color =
        complaint.status === 'Resolved'
          ? '#2e7d32'
          : complaint.priority === 'Critical' || complaint.priority === 'High'
            ? '#d97706'
            : '#0b5b3c'
      L.circleMarker([complaint.lat, complaint.lng], {
        radius: 8,
        fillColor: color,
        color: '#ffffff',
        weight: 2,
        fillOpacity: 0.95,
      })
        .bindPopup(`<strong>${complaint.reference}</strong><br>${complaint.category}`)
        .addTo(map)
    })
    if (selected) {
      if (!markerRef.current) {
        markerRef.current = L.circleMarker([selected.lat, selected.lng], {
          radius: 10,
          fillColor: '#d97706',
          color: '#ffffff',
          weight: 3,
          fillOpacity: 1,
        }).addTo(map)
      } else {
        markerRef.current.setLatLng([selected.lat, selected.lng])
      }
      map.panTo([selected.lat, selected.lng])
    }
  }, [complaints, selected])

  return <div ref={mapRef} className="map-view" style={{ height }} aria-label="Map" />
}
