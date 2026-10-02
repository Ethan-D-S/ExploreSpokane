import { useEffect, useRef } from 'react'
import { Map as MapLibreMap, NavigationControl } from 'maplibre-gl'
import 'maplibre-gl/dist/maplibre-gl.css'
import './Trailmap.css'
import {
  MAP_CENTER,
  MAP_ZOOM,
  MAP_STYLE_URL,
  SPOKANE_BBOX,
  registerPmtilesProtocol,
  fetchHikingTrails,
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
    map.addControl(new NavigationControl({ showCompass: false }), 'top-right')

    map.on('load', () => {
      fetchHikingTrails(SPOKANE_BBOX)
        .then((trails) => {
          if (mapRef.current === map) addTrailLayer(map, trails)
        })
        .catch((error: unknown) => {
          console.error('Could not load Spokane hiking trails:', error)
        })
    })

    return () => {
      map.remove()
      mapRef.current = null
    }
  }, [])

  return (
    <div className="trail-map-frame">
      <div ref={containerRef} className="trail-map" />
      <div className="trail-map-label" aria-label="Map area: Spokane, Washington">
        <span className="trail-map-label-icon" aria-hidden="true">⌖</span>
        <span><strong>Spokane</strong><small>Washington trail network</small></span>
      </div>
      <div className="trail-map-legend" role="note" aria-label="Map legend">
        <span className="trail-map-legend-item">
          <span className="trail-map-legend-swatch trail-map-legend-swatch--routes" aria-hidden="true" />
          <span>Hiking trails</span>
        </span>
      </div>
    </div>
  )
}

export default TrailMap
