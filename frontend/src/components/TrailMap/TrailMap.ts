import { Map as MapLibreMap, addProtocol } from 'maplibre-gl'
import { Protocol } from 'pmtiles'

export interface BoundingBox {
  min_lat: number
  min_lng: number
  max_lat: number
  max_lng: number
}

export const SPOKANE_BBOX: BoundingBox = {
  min_lat: 47.5,
  min_lng: -117.6,
  max_lat: 47.8,
  max_lng: -117.2,
}

export const MAP_CENTER: [number, number] = [-117.426, 47.6588]
export const MAP_ZOOM = 10
export const MAP_STYLE_URL = 'https://api.trailsplits.com/styles/current/trailsplits_openmaptiles_style.json'

let protocolRegistered = false

export function registerPmtilesProtocol(): void {
  if (protocolRegistered) return
  const protocol = new Protocol()
  addProtocol('pmtiles', protocol.tile)
  protocolRegistered = true
}

export function buildBboxQuery(bbox: BoundingBox): string {
  const params = new URLSearchParams({
    min_lat: String(bbox.min_lat),
    min_lng: String(bbox.min_lng),
    max_lat: String(bbox.max_lat),
    max_lng: String(bbox.max_lng),
  })
  return params.toString()
}

export async function fetchTrailsGeoJSON(bbox: BoundingBox): Promise<GeoJSON.FeatureCollection> {
  const query = buildBboxQuery(bbox)
  const res = await fetch(`http://localhost:3000/api/trails?${query}`)
  if (!res.ok) throw new Error(`Server responded ${res.status}`)
  return res.json()
}

export function addTrailLayer(map: MapLibreMap, geojson: GeoJSON.FeatureCollection): void {
  map.addSource('trails', { type: 'geojson', data: geojson })
  map.addLayer({
    id: 'trail-lines',
    type: 'line',
    source: 'trails',
    paint: {
      'line-color': '#e63946',
      'line-width': 3,
    },
  })
}

interface TrailListFeature {
  properties: { osm_relation_id: number }
  geometry: GeoJSON.Point
}

export async function fetchTrailsWithFullGeometry(bbox: BoundingBox): Promise<GeoJSON.FeatureCollection> {
  // Step 1: get the lightweight list (points only) from the bbox search
  const listGeoJSON = await fetchTrailsGeoJSON(bbox)
  const listFeatures = listGeoJSON.features as unknown as TrailListFeature[]

  // Step 2: fetch full geometry for each trail, in parallel
  const fullFeatures = await Promise.all(
    listFeatures.map(async (feature) => {
      const id = feature.properties.osm_relation_id
      const res = await fetch(`http://localhost:3000/api/trail-relation/${id}`)
      if (!res.ok) throw new Error(`Relation ${id} responded ${res.status}`)
      return res.json()
    })
  )

  return {
    type: 'FeatureCollection',
    features: fullFeatures,
  }
}