import Header from './components/Header/Header'
import HomePage from './pages/HomePage/HomePage'
import WeatherBanner from './components/Weather/WeatherBanner.tsx'
import TrailMap from './components/TrailMap/TrailMap.tsx'
import './App.css'

function App() {
  return (
    <div className="app-shell">
      <Header />
      <WeatherBanner />
      <main>
        <HomePage />
        <TrailMap />
      </main>
    </div>
  )
}

export default App