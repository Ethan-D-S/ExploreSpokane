import { Map as MapLibreMap, Popup, addProtocol } from 'maplibre-gl'
import { Protocol } from 'pmtiles'

export interface ScenicSpot {
  id: number
  name: string
  longitude: number
  latitude: number
}

export const SCENIC_SPOTS: ScenicSpot[] = [
  {
    id: 1,
    name: 'Riverfront Park',
    longitude: -117.41771,
    latitude: 47.66295,
  },
  {
    id: 2,
    name: 'Manito Park',
    longitude: -117.41149,
    latitude: 47.63591,
  },
  {
    id: 3,
    name: 'Spokane Falls',
    longitude: -117.41511,
    latitude: 47.66281,
  },
  {
    id: 4,
    name: 'Riverside State Park',
    longitude: -117.5003,
    latitude: 47.69798,
  },
  {
    id: 5,
    name: 'Bowl and Pitcher',
    longitude: -117.49744,
    latitude: 47.69739,
  },
  {
    id: 6,
    name: 'Palisades Park',
    longitude: -117.4821,
    latitude: 47.6626,
  },
  {
    id: 7,
    name: 'Dishman Hills Conservation Area',
    longitude: -117.2897,
    latitude: 47.5720,
  },
  {
    id: 8,
    name: 'High Drive Bluff Park',
    longitude: -117.44332,
    latitude: 47.64907,
  },
  {
    id: 9,
    name: 'Rocks of Sharon',
    longitude: -117.2862,
    latitude: 47.5783,
  },
  {
    id: 10,
    name: "People's Park",
    longitude: -117.4586,
    latitude: 47.6567,
  },
]

export const SCENIC_MAP_CENTER: [number, number] = [-117.43, 47.65]
export const SCENIC_MAP_ZOOM = 11

export const SCENIC_MAP_STYLE_URL =
  'https://api.trailsplits.com/styles/current/trailsplits_openmaptiles_style.json'

let protocolRegistered = false

export function registerPmtilesProtocol(): void {
  if (protocolRegistered) return

  const protocol = new Protocol()
  addProtocol('pmtiles', protocol.tile)
  protocolRegistered = true
}

export function addScenicSpotLayer(
  map: MapLibreMap,
  spots: ScenicSpot[],
): void {
  const geojson: GeoJSON.FeatureCollection = {
    type: 'FeatureCollection',
    features: spots.map((spot) => ({
      type: 'Feature',
      properties: {
        id: spot.id,
        name: spot.name,
      },
      geometry: {
        type: 'Point',
        coordinates: [spot.longitude, spot.latitude],
      },
    })),
  }

  map.addSource('scenic-spots', {
    type: 'geojson',
    data: geojson,
  })

  map.addLayer({
    id: 'scenic-spot-circles',
    type: 'circle',
    source: 'scenic-spots',
    paint: {
      'circle-radius': 16,
      'circle-color': '#3f3f46',
      'circle-stroke-color': '#ffffff',
      'circle-stroke-width': 3,
    },
  })

  map.addLayer({
    id: 'scenic-spot-labels',
    type: 'symbol',
    source: 'scenic-spots',
    layout: {
      'text-field': ['get', 'id'],
      'text-size': 14,
    },
    paint: {
      'text-color': '#ffffff',
    },
  })
}

export function addScenicSpotClickHandler(map: MapLibreMap): void {
  map.on('click', 'scenic-spot-circles', (event) => {
    const feature = event.features?.[0]

    if (!feature) return

    const name = feature.properties?.name
    const coordinates = (feature.geometry as GeoJSON.Point).coordinates

    if (!name) return

    const [longitude, latitude] = coordinates

    const directionsUrl =
      `https://www.google.com/maps/dir/?api=1&destination=${latitude},${longitude}`

    new Popup()
      .setLngLat(event.lngLat)
      .setHTML(`
        <div class="scenic-popup">
          <p style="color: blue;"> <strong>${name}</strong> </p>
          <a
            href="${directionsUrl}"
            target="_blank"
            rel="noopener noreferrer"
          >
            Route there with Google Maps
          </a>
        </div>
      `)
      .addTo(map)
  })

  map.on('mouseenter', 'scenic-spot-circles', () => {
    map.getCanvas().style.cursor = 'pointer'
  })

  map.on('mouseleave', 'scenic-spot-circles', () => {
    map.getCanvas().style.cursor = ''
  })
}