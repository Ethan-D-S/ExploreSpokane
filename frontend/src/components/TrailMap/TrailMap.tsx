import { useEffect, useRef } from 'react'
import { Map as MapLibreMap } from 'maplibre-gl'
import 'maplibre-gl/dist/maplibre-gl.css'
import './TrailMap.css'
import {
  SPOKANE_BBOX,
  MAP_CENTER,
  MAP_ZOOM,
  MAP_STYLE_URL,
  registerPmtilesProtocol,
  fetchTrailsWithFullGeometry,
  addTrailLayer,
} from './TrailMap'

registerPmtilesProtocol()

function TrailMap() {
  
  const containerRef = useRef<HTMLDivElement>(null)
  const mapRef = useRef<MapLibreMap | null>(null)

  useEffect(() => {
    if (!containerRef.current || mapRef.current) return

    const map = new MapLibreMap({
      container: containerRef.current,
      style: MAP_STYLE_URL,
      center: MAP_CENTER,
      zoom: MAP_ZOOM,
    })

    mapRef.current = map

    map.on('load', () => {
      fetchTrailsWithFullGeometry(SPOKANE_BBOX)
        .then((geojson) => addTrailLayer(map, geojson))
        .catch((err) => console.error('Failed to load trails:', err))
    })

    return () => {
      map.remove()
      mapRef.current = null
    }
  }, [])

  return <div ref={containerRef} className="trail-map" />
}

export default TrailMap