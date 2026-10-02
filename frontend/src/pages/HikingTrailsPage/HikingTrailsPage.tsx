import './HikingTrailsPage.css'
import TrailMap from '../../components/TrailMap/TrailMap.tsx'
import ScrollReveal from '../../components/ScrollReveal/ScrollReveal'
import ScrollHint from '../../components/ScrollHint/ScrollHint'

function HikingTrailsPage() {
  return (
    <div className="hiking-layout" id="hiking-trails">
      <section className="hiking-page" aria-labelledby="hiking-title">
        <div className="hiking-content">
        <p className="eyebrow">Find your next adventure!</p>

        <h1 id="hiking-title">
          Hiking <span>Trails</span>
        </h1>
        <ScrollHint />
        </div>
      </section>

      <ScrollReveal className="hiking-map-section" aria-label="Hiking trail map">
        <div className="map-section-content">
          <div className="hiking-message">
            <strong>Explore Eastern Washington</strong>
            <p>
              Experience the beauty of Eastern Washington firsthand. Discover
              scenic trails, peaceful landscapes, and new places to explore
              right here in our backyard.
            </p>
          </div>
          <TrailMap />
        </div>
      </ScrollReveal>
    </div>
  )
}

export default HikingTrailsPage