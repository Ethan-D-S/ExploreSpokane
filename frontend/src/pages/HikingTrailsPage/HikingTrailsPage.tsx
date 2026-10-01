import './HikingTrailsPage.css'

function HikingTrailsPage() {
  return (
    <section className="hiking-page" id="hiking-trails" aria-labelledby="hiking-title">
      <div className="hiking-content">
        <p className="eyebrow">Find your next adventure!</p>
        <h1 id="hiking-title">
          Hiking
          <span>Trails</span>
        </h1>
      </div>
    </section>
  )
}

export default HikingTrailsPage