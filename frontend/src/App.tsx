import Header from './components/Header/Header'
import HomePage from './pages/HomePage/HomePage'
import WeatherBanner from './components/Weather/WeatherBanner.tsx'
import './App.css'

function App() {
  return (
    <div className="app-shell">
      <Header />
      <WeatherBanner />
      <main>
        <HomePage />
      </main>
    </div>
  )
}

export default App