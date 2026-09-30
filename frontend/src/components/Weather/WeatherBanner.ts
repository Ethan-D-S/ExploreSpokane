
export interface WeatherResponse {
  current_weather: {
    temperature: number
    windspeed: number
    weathercode: number
  }
}

export interface WeatherBannerProps {
  lat?: number
  lon?: number
  location?: string
}

// Minimal weathercode -> icon mapping (Open-Meteo's WMO codes)
export function getIcon(code: number): string {
  if (code === 0) return '☀️'
  if (code <= 3) return '⛅'
  if (code <= 48) return '🌫️'
  if (code <= 67) return '🌧️'
  if (code <= 77) return '❄️'
  if (code <= 82) return '🌦️'
  return '⛈️'
}