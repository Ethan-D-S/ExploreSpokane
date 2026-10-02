import { useEffect, useRef } from 'react'
import { Map as MapLibreMap } from 'maplibre-gl'
import 'maplibre-gl/dist/maplibre-gl.css'
import './ScenicMap.css'

import {
  SCENIC_SPOTS,
  SCENIC_MAP_CENTER,
  SCENIC_MAP_ZOOM,
  SCENIC_MAP_STYLE_URL,
  addScenicSpotLayer,
  addScenicSpotClickHandler,
  registerPmtilesProtocol,
} from './ScenicMap'

registerPmtilesProtocol()

function ScenicMap() {
  const containerRef = useRef<HTMLDivElement>(null)
  const mapRef = useRef<MapLibreMap | null>(null)

  useEffect(() => {
    if (!containerRef.current || mapRef.current) return

    const map = new MapLibreMap({
      container: containerRef.current,
      style: SCENIC_MAP_STYLE_URL,
      center: SCENIC_MAP_CENTER,
      zoom: SCENIC_MAP_ZOOM,
    })

    mapRef.current = map

    map.on('load', () => {
      addScenicSpotLayer(map, SCENIC_SPOTS)
      addScenicSpotClickHandler(map)
    })

    return () => {
      map.remove()
      mapRef.current = null
    }
  }, [])

  return <div ref={containerRef} className="scenic-map" />
}

export default ScenicMap