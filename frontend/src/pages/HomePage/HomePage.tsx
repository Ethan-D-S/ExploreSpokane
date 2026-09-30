import './HomePage.css'

function HomePage() {
  return (
    <section className="home-page" id="home" aria-labelledby="home-title">
      <div className="home-page__content">
        <p className="home-page__eyebrow">Explore the Inland Northwest</p>
        <h1 id="home-title">
          Discover the nature
          <span>in Spokane</span>
        </h1>
      </div>
    </section>
  )
}

export default HomePage