import './ScenicDestinationsPage.css'

const destinations = [
  { name: 'Riverfront Park', image: '/home-background.webp' },
  { name: 'Mirabeau Point', image: '/Mirabeau-Park--1024x673.webp' },
  { name: 'Mount Spokane', image: '/home-background.webp' },
  { name: 'Manito Park', image: '/Mirabeau-Park--1024x673.webp' },
]

function ScenicDestinationsPage() {
  return (
    <section className="scenic-page" id="scenic-destinations" aria-labelledby="scenic-title">
      <div className="scenic-heading">
        <p className="eyebrow">Beautiful places for your soul</p>
        <h1 id="scenic-title">Scenic Destinations</h1>
      </div>
      <div className="destination-grid">
        {destinations.map((destination) => (
          <article className="destination" key={destination.name}>
            <div className="destination-image" style={{ backgroundImage: `url(${destination.image})` }} />
            <h2>{destination.name}</h2>
          </article>
        ))}
      </div>
    </section>
  )
}

export default ScenicDestinationsPage
