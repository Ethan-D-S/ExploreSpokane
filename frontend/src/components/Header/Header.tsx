import './Header.css'

const navigationItems = [
  { label: 'Hiking Trails', href: '#' },
  { label: 'Scenic Destinations', href: '#' },
  { label: 'Fishing Spots', href: '#' },
  { label: 'Help Center', href: '#' },
]

function Header() {
  return (
    <header className="header">
      <a className="home-link" href="#home" aria-label="Home">
        Spokane
      </a>
      <nav aria-label="Main navigation">
        {navigationItems.map((item) => (
          <a className="nav-link" href={item.href} key={item.href}>
            {item.label}
          </a>
        ))}
      </nav>
    </header>
  )
}

export default Header