import { useState } from 'react'

interface HeaderProps {
  activePage: 'home' | 'cg' | 'painting' | 'projects' | 'demo-reel' | 'about' | 'project'
}

const links = [
  { href: '#/', label: 'Home', page: 'home' },
  { href: '#/cg', label: 'CG', page: 'cg' },
  { href: '#/painting', label: 'Painting', page: 'painting' },
  { href: '#/projects', label: 'Projects', page: 'projects' },
  { href: '#/demo-reel', label: 'Demo Reel', page: 'demo-reel' },
  { href: '#/about', label: 'About', page: 'about' },
] as const

export function Header({ activePage }: HeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <header className="site-header">
      <a className="wordmark" href="#/" aria-label="Kaia Bennett, home">
        <span>Kaia</span>
        <span>Bennett</span>
      </a>

      <button
        className="menu-toggle"
        type="button"
        aria-expanded={menuOpen}
        aria-controls="primary-navigation"
        onClick={() => setMenuOpen((open) => !open)}
      >
        <span>{menuOpen ? 'Close' : 'Menu'}</span>
        <i aria-hidden="true" />
      </button>

      <nav
        id="primary-navigation"
        className={menuOpen ? 'primary-nav is-open' : 'primary-nav'}
        aria-label="Primary navigation"
      >
        {links.map((link) => (
          <a
            key={link.page}
            href={link.href}
            className={activePage === link.page ? 'active' : undefined}
            aria-current={activePage === link.page ? 'page' : undefined}
            onClick={() => setMenuOpen(false)}
          >
            {link.label}
          </a>
        ))}
      </nav>
    </header>
  )
}
