import { Map as MapLibreMap, Popup, addProtocol } from 'maplibre-gl'
import { Protocol } from 'pmtiles'

export interface FishingSpot {
  id: number
  name: string
  longitude: number
  latitude: number
}

// Trails found at https://www.visitspokane.com/things-to-do/recreation/fishing/
export const FISHING_SPOTS: FishingSpot[] = [
  {
    id: 1,
    name: 'Badger Lake',
    longitude: -117.62157120319233,
    latitude: 47.35349425,
  },
  {
    id: 2,
    name: 'Medical Lake',
    longitude: -117.68870995004,
    latitude: 47.56318673788,
  },
  {
    id: 3,
    name: 'Sprague Lake',
    longitude: -118.05705947801,
    latitude: 47.263201877534,
  },
  {
    id: 4,
    name: 'Downs Lake',
    longitude: -117.80428964071,
    latitude: 47.27851345,
  },
  {
    id: 5,
    name: 'Liberty Lake',
    longitude: -117.08411025735,
    latitude: 47.654153297601,
  },
  {
    id: 6,
    name: 'Newman Lake',
    longitude: -117.08483862605,
    latitude: 47.773203126505,
  },
  {
    id: 7,
    name: 'Long Lake',
    longitude: -117.61341637384,
    latitude: 47.813476385319,
  },
  {
    id: 8,
    name: 'Eloika Lake',
    longitude: -117.37927269149,
    latitude: 48.02791275,
  },
  {
    id: 9,
    name: 'Franklin D Roosevelt Lake',
    longitude: -118.16946213273118,
    latitude: 48.31914635,
  },
  {
    id: 10,
    name: 'Box Canyon Reservoir, Pend Oreille River',
    longitude: -117.4123379933,
    latitude: 48.780138131496,
  },
]

export const FISHING_MAP_CENTER: [number, number] = [-117.65, 47.85]
export const FISHING_MAP_ZOOM = 8.5

export const FISHING_MAP_STYLE_URL =
  'https://api.trailsplits.com/styles/current/trailsplits_openmaptiles_style.json'

let protocolRegistered = false

export function registerPmtilesProtocol(): void {
  if (protocolRegistered) return

  const protocol = new Protocol()
  addProtocol('pmtiles', protocol.tile)
  protocolRegistered = true
}

export function addFishingSpotLayer(
  map: MapLibreMap,
  spots: FishingSpot[],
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

  map.addSource('fishing-spots', {
    type: 'geojson',
    data: geojson,
  })

  map.addLayer({
    id: 'fishing-spot-circles',
    type: 'circle',
    source: 'fishing-spots',
    paint: {
      'circle-radius': 16,
      'circle-color': '#3f3f46',
      'circle-stroke-color': '#ffffff',
      'circle-stroke-width': 3,
    },
  })

  map.addLayer({
    id: 'fishing-spot-labels',
    type: 'symbol',
    source: 'fishing-spots',
    layout: {
      'text-field': ['get', 'id'],
      'text-size': 14,
    },
    paint: {
      'text-color': '#ffffff',
    },
  })
}

export function addFishingSpotClickHandler(map: MapLibreMap): void {
  map.on('click', 'fishing-spot-circles', (event) => {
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
            <div class="fishing-popup">
            <p style="color: blue;"> <strong>${name}</strong> </p>
            <a
                href="${directionsUrl}"
                target="_blank"
                rel="noopener noreferrer"
            >
                Directions with Google Maps
            </a>
            </div>
  `)
  .addTo(map)
  })

  map.on('mouseenter', 'fishing-spot-circles', () => {
    map.getCanvas().style.cursor = 'pointer'
  })

  map.on('mouseleave', 'fishing-spot-circles', () => {
    map.getCanvas().style.cursor = ''
  })
}