import './HikingTrailsPage.css'
import TrailMap from '../../components/TrailMap/TrailMap.tsx'

function HikingTrailsPage() {
  return (
    <section
      className="hiking-page"
      id="hiking-trails"
      aria-labelledby="hiking-title"
    >
      <div className="hiking-content">
        <p className="eyebrow">Find your next adventure!</p>

        <h1 id="hiking-title">
          Hiking <span>Trails</span>
        </h1>

        <div className="hiking-message">
          <div>
            <strong>Explore Eastern Washington</strong>
            <p>
              Experience the beauty of Eastern Washington firsthand.
              Discover scenic trails, peaceful landscapes, and new
              places to explore right here in our backyard.
            </p>
          </div>
        </div>

        <TrailMap />


      </div>
    </section>
  )
}

export default HikingTrailsPage