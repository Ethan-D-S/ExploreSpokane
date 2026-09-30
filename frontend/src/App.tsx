import { useEffect, useState } from 'react'
import './App.css'

// duplicated from backend/src/index.ts — keep in sync manually for now
interface WeatherResponse {
  current_weather: {
    temperature: number
    windspeed: number
    weathercode: number
  }
}

function App() {
  const [weather, setWeather] = useState<WeatherResponse | null>(null)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    const lat = 47.6588 // Spokane, adjust as needed
    const lon = -117.426

    fetch(`http://localhost:3000/api/weather?lat=${lat}&lon=${lon}`)
      .then((res) => {
        if (!res.ok) throw new Error(`Server responded ${res.status}`)
        return res.json()
      })
      .then((data: WeatherResponse) => setWeather(data))
      .catch((err) => setError(err.message))
  }, [])

  return (
    <>
      <section id="center">
        <h1>Weather Test</h1>
        {error && <p>Error: {error}</p>}
        {!error && !weather && <p>Loading weather...</p>}
        {weather && (
          <div>
            <p>Temperature: {weather.current_weather.temperature}°C</p>
            <p>Wind speed: {weather.current_weather.windspeed} km/h</p>
          </div>
        )}
      </section>
    </>
  )
}

export default App