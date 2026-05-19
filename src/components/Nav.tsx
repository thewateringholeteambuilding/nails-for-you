import { useState, useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { Menu, X, Phone } from 'lucide-react'

const navLinks = [
  { label: 'Services', path: '/services' },
  { label: 'Gallery', path: '/gallery' },
  { label: 'About', path: '/about' },
  { label: 'Contact', path: '/contact' },
]

export default function Nav() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const location = useLocation()

  useEffect(() => {
    function onScroll() {
      setScrolled(window.scrollY > 40)
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    setMenuOpen(false)
  }, [location.pathname])

  return (
    <nav
      aria-label="Main navigation"
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-cream/95 backdrop-blur-md shadow-sm'
          : 'bg-transparent'
      }`}
    >
      <div className="max-w-6xl mx-auto px-5 flex items-center justify-between h-16 md:h-20">
        <Link to="/" className="font-display text-xl md:text-2xl text-ink tracking-tight">
          Nails For You
        </Link>

        {/* Desktop links */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              className={`text-sm font-medium tracking-wide transition-colors ${
                location.pathname === link.path
                  ? 'text-terra'
                  : 'text-ink-muted hover:text-terra'
              }`}
            >
              {link.label}
            </Link>
          ))}
          <a
            href="tel:+18642888058"
            className="inline-flex items-center gap-2 bg-terra text-white text-sm font-semibold px-5 py-2.5 rounded-full hover:bg-terra-dark transition-colors"
          >
            <Phone size={14} />
            (864) 288-8058
          </a>
        </div>

        {/* Mobile hamburger */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="md:hidden p-2 text-ink"
          aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={menuOpen}
        >
          {menuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div className="md:hidden bg-cream border-t border-ink/10">
          <div className="px-5 py-4 flex flex-col gap-3">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={`text-base py-2 font-medium ${
                  location.pathname === link.path
                    ? 'text-terra'
                    : 'text-ink-muted'
                }`}
              >
                {link.label}
              </Link>
            ))}
            <a
              href="tel:+18642888058"
              className="inline-flex items-center justify-center gap-2 bg-terra text-white font-semibold py-3 rounded-full mt-2"
            >
              <Phone size={16} />
              (864) 288-8058
            </a>
          </div>
        </div>
      )}
    </nav>
  )
}
