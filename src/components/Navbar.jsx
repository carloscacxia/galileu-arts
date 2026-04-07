import { useState, useEffect } from 'react'
import logoGalileu from '../assets/logo-galileu.svg'
import './Navbar.css'

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const handleNav = (id) => {
    setMenuOpen(false)
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <header className={`navbar ${scrolled ? 'navbar--scrolled' : ''}`}>
      <div className="navbar__container">
        <button className="navbar__brand" onClick={() => handleNav('hero')}>
          <img src={logoGalileu} alt="Galileu Arts" className="navbar__logo-img" />
          <span className="navbar__name">Galileu Arts</span>
        </button>

        <nav className={`navbar__links ${menuOpen ? 'navbar__links--open' : ''}`}>
          <button onClick={() => handleNav('about')}>Sobre</button>
          <button onClick={() => handleNav('catalog')}>Catálogo</button>
          <button onClick={() => handleNav('contact')}>Contato</button>
          <a
            href="https://www.instagram.com/galileu_arts"
            target="_blank"
            rel="noopener noreferrer"
            className="navbar__instagram"
          >
            <InstagramIcon />
            Instagram
          </a>
        </nav>

        <button
          className={`navbar__hamburger ${menuOpen ? 'navbar__hamburger--open' : ''}`}
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Menu"
        >
          <span />
          <span />
          <span />
        </button>
      </div>
    </header>
  )
}

function InstagramIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
    </svg>
  )
}
