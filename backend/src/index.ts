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