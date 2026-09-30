import { useEffect, useState } from 'react'
import './WeatherBanner.css'
import type { WeatherResponse, WeatherBannerProps} from './WeatherBanner'
import { getIcon  } from './WeatherBanner'



function WeatherBanner({ lat = 47.6588, lon = -117.426, location = ' Spokane, WA' }: WeatherBannerProps) {
  const [weather, setWeather] = useState<WeatherResponse | null>(null)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    fetch(`http://localhost:3000/api/weather?lat=${lat}&lon=${lon}`)
      .then((res) => {
        if (!res.ok) throw new Error(`Server responded ${res.status}`)
        return res.json()
      })
      .then((data: WeatherResponse) => setWeather(data))
      .catch((err) => setError(err.message))
  }, [lat, lon])

  if (error) return <div className="weather-widget weather-widget--error">Weather unavailable</div>
  if (!weather) return <div className="weather-widget">Loading weather...</div>

  const { temperature, weathercode } = weather.current_weather

  return (
    <div className="weather-widget">
      <div className="weather-widget__info">
        <span className="weather-widget__temp">{Math.round(temperature)}°C</span>
        <span className="weather-widget__location">{location}</span>
      </div>
      <span className="weather-widget__icon">{getIcon(weathercode)}</span>
    </div>
  )
}

export default WeatherBanner