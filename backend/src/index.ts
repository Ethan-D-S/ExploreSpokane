import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';

// loads from .env -> process.env
dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', message: 'Backend is alive' });
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});

//  WEATHER
//  open-meteo
app.get('/api/weather', async (req, res) => {
  const { lat, lon } = req.query;

  if (!lat || !lon) {
    return res.status(400).json({ error: 'lat and lon query params are required' });
  }

  try {
    const response = await fetch(
      `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current_weather=true`
    );
    const data = await response.json();
    res.json(data);
  } catch (err) {
    res.status(502).json({ error: 'Failed to fetch weather data' });
  }
});

// // Weather interface 
// interface WeatherResponse {
//   current_weather: {
//     temperature: number;
//     windspeed: number;
//     weathercode: number;
//   };
// }

// TRAILS - trailsplits
app.get('/api/trails', async (req, res) => {
  const { min_lat, min_lng, max_lat, max_lng, type, limit } = req.query;

  if (!min_lat || !min_lng || !max_lat || !max_lng) {
    return res.status(400).json({ error: 'min_lat, min_lng, max_lat, max_lng are required' });
  }

  try {
    const params = new URLSearchParams({
      min_lat: String(min_lat),
      min_lng: String(min_lng),
      max_lat: String(max_lat),
      max_lng: String(max_lng),
      ...(type && { type: String(type) }),
      ...(limit && { limit: String(limit) }),
    });

    const response = await fetch(`https://api.trailsplits.com/trails/v1/bbox?${params}`);
    const data = await response.json();
    res.json(data);
  } catch (err) {
    res.status(502).json({ error: 'Failed to fetch trail data' });
  }
});

// INDIVIDUAL WALKING PATHS, INCLUDING TRAILS THAT ARE NOT PART OF A NAMED ROUTE RELATION
app.get('/api/hiking-paths', async (req, res) => {
  const { min_lat, min_lng, max_lat, max_lng } = req.query;
  const bounds = [min_lat, min_lng, max_lat, max_lng].map(Number);

  if (bounds.some((value) => !Number.isFinite(value)) || bounds[0] >= bounds[2] || bounds[1] >= bounds[3]) {
    return res.status(400).json({ error: 'A valid min_lat, min_lng, max_lat, max_lng bbox is required' });
  }

  const [south, west, north, east] = bounds;
  const area = (north - south) * (east - west);
  if (area > 1) return res.status(400).json({ error: 'Requested hiking-path area is too large' });

  const query = `[out:json][timeout:25];way["highway"="path"]` +
    `["access"!~"^(no|private)$"]["foot"!~"^(no|private)$"]` +
    `(${south},${west},${north},${east});out geom;`;
  const pavedSurfaces = new Set(['asphalt', 'concrete', 'concrete:plates', 'paved', 'paving_stones']);

  try {
    const response = await fetch('https://overpass-api.de/api/interpreter', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/x-www-form-urlencoded;charset=UTF-8',
        'User-Agent': 'SpokaneHikingTrailsMap/1.0 (OpenStreetMap data client)',
      },
      body: new URLSearchParams({ data: query }),
    });
    if (!response.ok) return res.status(502).json({ error: `OpenStreetMap Overpass returned ${response.status}` });

    const data = await response.json() as {
      elements?: Array<{ id: number; tags?: Record<string, string>; geometry?: Array<{ lon: number; lat: number }> }>;
    };
    const features = (data.elements ?? []).flatMap((way) => {
      if (!way.geometry || way.geometry.length < 2) return [];
      const geometry = way.geometry;
      const lengthMeters = geometry.slice(1).reduce((total, point, index) => {
        const previous = geometry[index];
        const lat = (point.lat + previous.lat) / 2;
        const dx = (point.lon - previous.lon) * 111_320 * Math.cos(lat * Math.PI / 180);
        const dy = (point.lat - previous.lat) * 110_540;
        return total + Math.hypot(dx, dy);
      }, 0);
      const surface = way.tags?.surface?.toLowerCase();
      if (lengthMeters < 75 || (surface && pavedSurfaces.has(surface))) return [];
      return [{
        type: 'Feature' as const,
        id: way.id,
        properties: { ...way.tags, osm_way_id: way.id },
        geometry: { type: 'LineString' as const, coordinates: geometry.map(({ lon, lat }) => [lon, lat]) },
      }];
    });
    res.json({ type: 'FeatureCollection', features });
  } catch (err) {
    console.error('Failed to fetch individual hiking paths:', err);
    res.status(502).json({ error: 'Failed to fetch individual hiking paths from OpenStreetMap' });
  }
});

// TRAILHEAD-STYLE POIS
app.get('/api/trail-pois', async (req, res) => {
  const { min_lat, min_lon, max_lat, max_lon, kind, limit } = req.query;

  if (!min_lat || !min_lon || !max_lat || !max_lon) {
    return res.status(400).json({ error: 'min_lat, min_lon, max_lat, max_lon are required' });
  }

  try {
    const params = new URLSearchParams({
      min_lat: String(min_lat),
      min_lon: String(min_lon),
      max_lat: String(max_lat),
      max_lon: String(max_lon),
      ...(kind && { kind: String(kind) }),
      ...(limit && { limit: String(limit) }),
    });

    const response = await fetch(`https://api.trailsplits.com/pois/v1/bbox?${params}`);
    const data = await response.json();
    res.json(data);
  } catch (err) {
    res.status(502).json({ error: 'Failed to fetch trailhead data' });
  }
});

// FULL TRAIL GEOMETRY, BY OSM RELATION ID
app.get('/api/trail-relation/:osmId', async (req, res) => {
  const { osmId } = req.params;

  try {
    const response = await fetch(`https://api.trailsplits.com/trails/v1/relation/${osmId}`);
    if (!response.ok) {
      return res.status(502).json({ error: 'Failed to fetch trail relation' });
    }
    const data = await response.json();
    res.json(data);
  } catch (err) {
    res.status(502).json({ error: 'Failed to fetch trail relation' });
  }
});
