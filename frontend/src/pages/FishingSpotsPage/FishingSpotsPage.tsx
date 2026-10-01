import './FishingSpotsPage.css'
import FishingMap from '../../components/FishingMap/FishingMap.tsx'

function FishingSpotsPage() {
  return (
    <section className="fishing-page" id="fishing-spots" aria-labelledby="fishing-title">
      <div className="fishing-heading">
        <p className="eyebrow">Cast a line</p>
        <h1 id="fishing-title">Fishing Spots</h1>
      </div>
      <div className="fishing-feature">
        <div className="fishing-image" />
        <FishingMap />
      </div>
    </section>
  )
}

export default FishingSpotsPage
