import { useEffect, useRef } from 'react'
import { Map as MapLibreMap } from 'maplibre-gl'
import 'maplibre-gl/dist/maplibre-gl.css'
import './FishingMap.css'
import {
  FISHING_SPOTS,
  FISHING_MAP_CENTER,
  FISHING_MAP_ZOOM,
  FISHING_MAP_STYLE_URL,
  registerPmtilesProtocol,
  addFishingSpotLayer,
  addFishingSpotClickHandler,
} from './FishingMap'

registerPmtilesProtocol()

function FishingMap() {
  const containerRef = useRef<HTMLDivElement>(null)
  const mapRef = useRef<MapLibreMap | null>(null)

  useEffect(() => {
    if (!containerRef.current || mapRef.current) return

    const map = new MapLibreMap({
      container: containerRef.current,
      style: FISHING_MAP_STYLE_URL,
      center: FISHING_MAP_CENTER,
      zoom: FISHING_MAP_ZOOM,
    })

    mapRef.current = map

    map.on('load', () => {
      addFishingSpotLayer(map, FISHING_SPOTS)
      addFishingSpotClickHandler(map)
    })

    return () => {
      map.remove()
      mapRef.current = null
    }
  }, [])

  return <div ref={containerRef} className="fishing-map" />
}

export default FishingMap