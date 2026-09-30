import Header from './components/Header/Header'
import HomePage from './pages/HomePage/HomePage'
import './App.css'

function App() {
  return (
    <div className="app-shell">
      <Header />
      <main>
        <HomePage />
      </main>
    </div>
  )
}

export default App
