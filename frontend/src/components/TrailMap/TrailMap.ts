import { Map as MapLibreMap, addProtocol } from 'maplibre-gl'
import { Protocol } from 'pmtiles'
import type { Feature, FeatureCollection, Geometry } from 'geojson'

export const MAP_CENTER: [number, number] = [-117.426, 47.6588]
export const MAP_ZOOM = 9.5
export const MAP_STYLE_URL = 'https://api.trailsplits.com/styles/current/trailsplits_openmaptiles_style.json'

export const SPOKANE_BBOX = {
  min_lat: 47.5,
  min_lng: -117.6,
  max_lat: 47.8,
  max_lng: -117.2,
}

type TrailFeature = Feature<Geometry, Record<string, unknown>>
type TrailFeatureCollection = FeatureCollection<Geometry, Record<string, unknown>>

let protocolRegistered = false

export function registerPmtilesProtocol(): void {
  if (protocolRegistered) return
  const protocol = new Protocol()
  addProtocol('pmtiles', protocol.tile)
  protocolRegistered = true
}

async function getJson(url: string): Promise<unknown> {
  const response = await fetch(url)
  if (!response.ok) throw new Error(`Trail API returned ${response.status} for ${url}`)
  return response.json()
}

function asFeatureCollection(value: unknown): TrailFeatureCollection {
  const data = value as Partial<TrailFeatureCollection> | TrailFeature
  if (data.type === 'FeatureCollection' && Array.isArray(data.features)) {
    return data as TrailFeatureCollection
  }
  if (data.type === 'Feature' && data.geometry) {
    return { type: 'FeatureCollection', features: [data as TrailFeature] }
  }
  return { type: 'FeatureCollection', features: [] }
}

/** Load full geometry for hiking relations only; the vector tile endpoint combines hiking and cycling. */
export async function fetchHikingTrails(bbox: typeof SPOKANE_BBOX): Promise<TrailFeatureCollection> {
  const params = new URLSearchParams({ ...Object.fromEntries(
    Object.entries(bbox).map(([key, value]) => [key, String(value)]),
  ), type: 'hiking', limit: '100' })
  const listData = await getJson(`http://localhost:3000/api/trails?${params}`) as Partial<TrailFeatureCollection>
  const relations: TrailFeature[] = Array.isArray(listData.features)
    ? listData.features as TrailFeature[]
    : []
  const ids = [...new Set(relations
    .map((feature) => (feature.properties as Record<string, unknown> | null)?.osm_relation_id)
    .filter((id): id is string | number => typeof id === 'string' || typeof id === 'number'))]

  const [relationResults, pathResult] = await Promise.all([
    Promise.allSettled(ids.map(async (id) => {
      const data = await getJson(`http://localhost:3000/api/trail-relation/${encodeURIComponent(String(id))}`)
      return asFeatureCollection(data)
    })),
    getJson(`http://localhost:3000/api/hiking-paths?${params}`)
      .then(asFeatureCollection)
      .catch((error: unknown) => {
        console.error('Could not load individual OSM hiking paths:', error)
        return { type: 'FeatureCollection' as const, features: [] }
      }),
  ])

  return {
    type: 'FeatureCollection',
    features: [
      ...relationResults.flatMap((result) => result.status === 'fulfilled' ? result.value.features : []),
      ...pathResult.features,
    ],
  }
}

export function addTrailLayer(map: MapLibreMap, trails: TrailFeatureCollection): void {
  const sourceId = 'hiking-trails'
  map.addSource(sourceId, { type: 'geojson', data: trails })

  const firstSymbolLayerId = map.getStyle().layers?.find((layer) => layer.type === 'symbol')?.id
  map.addLayer({
    id: 'hiking-trail-casing',
    type: 'line',
    source: sourceId,
    filter: ['!', ['has', 'osm_way_id']],
    layout: { 'line-cap': 'round', 'line-join': 'round' },
    paint: {
      'line-color': '#fffaf0',
      'line-width': ['interpolate', ['linear'], ['zoom'], 9, 4, 16, 7],
      'line-opacity': 0.95,
    },
  }, firstSymbolLayerId)
  map.addLayer({
    id: 'hiking-trail-lines',
    type: 'line',
    source: sourceId,
    filter: ['!', ['has', 'osm_way_id']],
    layout: { 'line-cap': 'round', 'line-join': 'round' },
    paint: {
      'line-color': '#d6453b',
      'line-width': ['interpolate', ['linear'], ['zoom'], 9, 2, 16, 4],
      'line-opacity': 1,
    },
  }, firstSymbolLayerId)

  map.addLayer({
    id: 'individual-hiking-paths',
    type: 'line',
    source: sourceId,
    minzoom: 9,
    filter: ['has', 'osm_way_id'],
    layout: { 'line-cap': 'round', 'line-join': 'round' },
    paint: {
      'line-color': '#d6453b',
      'line-width': ['interpolate', ['linear'], ['zoom'], 9, 1.3, 16, 3],
      'line-opacity': 0.95,
    },
  }, firstSymbolLayerId)
}
