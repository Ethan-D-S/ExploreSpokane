import './Header.css'

const navigationItems = [
  { id: 'hiking-trails', label: 'Hiking Trails', href: '#' },
  { id: 'scenic-destinations', label: 'Scenic Destinations', href: '#' },
  { id: 'fishing-spots', label: 'Fishing Spots', href: '#' },
  { id: 'help-center', label: 'Help Center', href: '#' },
]

function Header() {
  return (
    <header className="header">
      <a className="home-link" href="#home" aria-label="Home">
       Home
      </a>
      <nav aria-label="Main navigation">
        {navigationItems.map((item) => (
          <a className="nav-link" href={item.href} key={item.id}>
            {item.label}
          </a>
        ))}
      </nav>
    </header>
  )
}

export default Header