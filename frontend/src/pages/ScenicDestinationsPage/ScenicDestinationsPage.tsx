import './ScenicDestinationsPage.css'
import ScenicMap from '../../components/ScenicMap/ScenicMap.tsx'
import ScrollReveal from '../../components/ScrollReveal/ScrollReveal'
import ScrollHint from '../../components/ScrollHint/ScrollHint'

const backgroundImages = [
  '/home-background.webp',
  '/Mirabeau-Park--1024x673.webp',
  '/home-background.webp',
  '/Mirabeau-Park--1024x673.webp',
]

const destinations = [
  {
    id: 1,
    name: 'Riverfront Park',
    description:
      'Follow the Spokane River through the heart of the city, with open lawns, walking paths, and beautiful views of the surrounding water and falls.',
  },
  {
    id: 2,
    name: 'Mirabeau Point',
    description:
      'Take in sweeping views of the Spokane Valley from this scenic overlook, surrounded by open hills and natural landscape.',
  },
  {
    id: 3,
    name: 'Mount Spokane',
    description:
      'Head into the mountains for expansive views, alpine scenery, forests, and miles of trails overlooking the Inland Northwest.',
  },
  {
    id: 4,
    name: 'Manito Park',
    description:
      'Wander through peaceful gardens, wooded paths, and beautifully maintained landscapes on Spokane’s South Hill.',
  },
  {
    id: 5,
    name: 'Spokane Falls',
    description:
      'Watch the Spokane River rush through the center of the city from viewpoints throughout Riverfront Park and downtown Spokane.',
  },
  {
    id: 6,
    name: 'Riverside State Park',
    description:
      'Explore forests, rocky riverbanks, and open spaces along the Spokane River just west of the city.',
  },
  {
    id: 7,
    name: 'Bowl and Pitcher',
    description:
      'See dramatic basalt formations rising from the Spokane River and cross the suspension bridge for a memorable view of the gorge.',
  },
  {
    id: 8,
    name: 'Palisades Park',
    description:
      'Enjoy open trails, pine forests, and elevated views overlooking Spokane and the surrounding landscape.',
  },
  {
    id: 9,
    name: 'Dishman Hills Conservation Area',
    description:
      'Escape into a protected landscape of hills, forests, grasslands, and rocky overlooks just east of Spokane.',
  },
  {
    id: 10,
    name: 'Rocks of Sharon',
    description:
      'Hike among dramatic granite formations and reach elevated viewpoints overlooking the Palouse and surrounding countryside.',
  },
]

function ScenicDestinationsPage() {
  return (
    <div className="scenic-layout" id="scenic-destinations">
      <section className="scenic-page" aria-labelledby="scenic-title">
        <div className="destination-grid">
          {backgroundImages.map((image, index) => (
            <div
              className="destination"
              key={image + index}
              style={{ backgroundImage: `url(${image})` }}
            />
          ))}
        </div>

        <div className="scenic-overlay" />

        <div className="scenic-heading">
          <p className="eyebrow">Beautiful places for your soul</p>
          <h1 id="scenic-title">
            Scenic <span>Destinations</span>
          </h1>
        </div>
        <ScrollHint />
      </section>

      <ScrollReveal className="scenic-map-section" aria-label="Scenic destinations map">
        <div className="scenic-content">
          <ScenicMap />

          <div className="scenic-list">
            {destinations.map((destination) => (
              <article className="scenic-destination" key={destination.id}>
                <div className="scenic-destination-number">
                  {destination.id}
                </div>

                <div className="scenic-destination-copy">
                  <h2>{destination.name}</h2>
                  <p>{destination.description}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </ScrollReveal>
    </div>
  )
}

export default ScenicDestinationsPage