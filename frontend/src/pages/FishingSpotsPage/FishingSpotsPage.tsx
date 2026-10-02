import './FishingSpotsPage.css'
import FishingMap from '../../components/FishingMap/FishingMap.tsx'
import ScrollReveal from '../../components/ScrollReveal/ScrollReveal'
import ScrollHint from '../../components/ScrollHint/ScrollHint'

const fishingSpots = [
  {
    id: 1,
    name: 'Badger Lake',
    description:
      'A 244-acre lake south of Cheney, known for rainbow and cutthroat trout. April, May, and September are especially popular times to fish.',
  },
  {
    id: 2,
    name: 'Medical Lake',
    description:
      'A selective fishery with regulations and a limited fishing season. Check current local regulations before planning a trip.',
  },
  {
    id: 3,
    name: 'Sprague Lake',
    description:
      'Located just off I-90 near Sprague, this lake is known for large hatchery rainbow trout and bass fishing.',
  },
  {
    id: 4,
    name: 'Downs Lake',
    description:
      'A 425-acre lake southwest of Cheney. Its marshy shoreline provides good habitat for largemouth bass, particularly as the water warms.',
  },
  {
    id: 5,
    name: 'Liberty Lake',
    description:
      'A warm-water fishery with largemouth bass, perch, and other species, along with stocked rainbow and brown trout.',
  },
  {
    id: 6,
    name: 'Newman Lake',
    description:
      'A popular day-trip destination near the Washington–Idaho border, offering rainbow trout, bass, crappie, and perch.',
  },
  {
    id: 7,
    name: 'Long Lake',
    description:
      'Also known as Lake Spokane, this large local favorite offers a variety of fish and plenty of water to explore.',
  },
  {
    id: 8,
    name: 'Eloika Lake',
    description:
      'A 659-acre lake north of Chattaroy with bass, crappie, perch, and rainbow trout. Plugs and spinners can be productive for bass and crappie.',
  },
  {
    id: 9,
    name: 'Franklin D. Roosevelt Lake',
    description:
      'The Columbia River reservoir behind Grand Coulee Dam. Its enormous size and abundant smallmouth bass make it a major fishing destination.',
  },
  {
    id: 10,
    name: 'Box Canyon Reservoir',
    description:
      'A section of the Pend Oreille River known for bass fishing. The waters between Newport and Box Canyon offer extensive fishing opportunities.',
  },
]

function FishingSpotsPage() {
  return (
    <div className="fishing-layout" id="fishing-spots">
      <section className="fishing-page" aria-labelledby="fishing-title">
        <div className="fishing-heading">
          <p className="eyebrow">Cast a line</p>
          <h1 id="fishing-title">Fishing Spots</h1>
          <ScrollHint />
        </div>
        <div className="fishing-image" />
      </section>

      <ScrollReveal className="fishing-map-section" aria-label="Fishing spots map">
        <div className="fishing-regulations">
        <div>
          <strong>Before you cast a line</strong>
          <p>
            Remember, always check up-to-date local restrictions and fishing
            regulations before heading out.
          </p>
        </div>

        <a
          href="https://wdfw.wa.gov/fishing/regulations"
          target="_blank"
          rel="noopener noreferrer"
        >
          Check Washington fishing regulations
          <span aria-hidden="true"> ↗</span>
        </a>
        </div>
        <div className="fishing-content">
        <FishingMap />

        <div className="fishing-list">
          {fishingSpots.map((spot) => (
            <article className="fishing-spot" key={spot.id}>
              <div className="fishing-spot-number">{spot.id}</div>

              <div className="fishing-spot-copy">
                <h2>{spot.name}</h2>
                <p>{spot.description}</p>
              </div>
            </article>
          ))}
        </div>
        </div>
      </ScrollReveal>
    </div>
  )
}

export default FishingSpotsPage
