import './HomePage.css'

function HomePage() {
  return (
    <section className="home" id="home" aria-labelledby="home-title">
      <div className="content">
        <p className="eyebrow">Explore the Inland Northwest</p>
        <h1 id="home-title">
          Discover the nature
          <span>in Spokane</span>
        </h1>
      </div>
    </section>
  )
}

export default HomePage