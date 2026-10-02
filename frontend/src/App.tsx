import { useEffect, useState } from 'react'
import Header from './components/Header/Header'
import HomePage from './pages/HomePage/HomePage'
import WeatherBanner from './components/Weather/WeatherBanner.tsx'
import HikingTrailsPage from './pages/HikingTrailsPage/HikingTrailsPage'
import ScenicDestinationsPage from './pages/ScenicDestinationsPage/ScenicDestinationsPage'
import FishingSpotsPage from './pages/FishingSpotsPage/FishingSpotsPage'
import ProtectNaturePage from './pages/ProtectNaturePage/ProtectNaturePage'
import './App.css'

function App() {
  const [page, setPage] = useState(window.location.hash.slice(1) || 'home')

  useEffect(() => {
    const updatePage = () => setPage(window.location.hash.slice(1) || 'home')
    window.addEventListener('hashchange', updatePage)
    return () => window.removeEventListener('hashchange', updatePage)
  }, [])

  const pageContent = {
    home: <HomePage />,
    'hiking-trails': <HikingTrailsPage />,
    'scenic-destinations': <ScenicDestinationsPage />,
    'fishing-spots': <FishingSpotsPage />,
    'protect-nature': <ProtectNaturePage />,
  }[page] ?? <HomePage />

  return (
    <div className="app-shell">
      <Header />
      <WeatherBanner />
      <main>{pageContent}</main>
    </div>
  )
}

export default App