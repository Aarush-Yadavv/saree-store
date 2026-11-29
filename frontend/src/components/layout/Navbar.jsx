import { useEffect, useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { Heart, Menu, Search, ShoppingBag, User, X } from 'lucide-react'
import Container from '../common/Container'
import { BRAND, NAV_LINKS } from '../../utils/constants'

function IconLink({ to, label, count = 0, className = '', children }) {
  return (
    <Link
      to={to}
      aria-label={label}
      className={`relative rounded-full p-2 text-ink transition-colors hover:bg-cream hover:text-maroon ${className}`}
    >
      {children}
      {count > 0 && (
        <span className="absolute -right-0.5 -top-0.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-maroon px-1 text-[10px] font-medium text-ivory">
          {count}
        </span>
      )}
    </Link>
  )
}

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [searchOpen, setSearchOpen] = useState(false)
  const [query, setQuery] = useState('')
  const navigate = useNavigate()
  const { pathname } = useLocation()

  // Placeholders. These become real counts in Phase 5 (cart and wishlist).
  const cartCount = 0
  const wishlistCount = 0

  // Close the drawer and search bar whenever the page changes
  useEffect(() => {
    setMenuOpen(false)
    setSearchOpen(false)
  }, [pathname])

  // Lock page scroll while the drawer is open; close panels with Escape
  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : ''

    const onKeyDown = (event) => {
      if (event.key === 'Escape') {
        setMenuOpen(false)
        setSearchOpen(false)
      }
    }
    window.addEventListener('keydown', onKeyDown)

    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [menuOpen])

  const handleSearch = (event) => {
    event.preventDefault()
    const trimmed = query.trim()
    if (!trimmed) return
    navigate(`/shop?search=${encodeURIComponent(trimmed)}`)
    setQuery('')
    setSearchOpen(false)
  }

  return (
    <>
      <header className="sticky top-0 z-40 border-b border-gold-light/60 bg-ivory/90 backdrop-blur">
        <Container>
          <div className="grid h-16 grid-cols-[1fr_auto_1fr] items-center lg:flex lg:h-20 lg:justify-between">
            {/* Mobile menu button */}
            <button
              type="button"
              onClick={() => setMenuOpen(true)}
              aria-label="Open menu"
              className="justify-self-start rounded-full p-2 transition-colors hover:bg-cream lg:hidden"
            >
              <Menu size={22} />
            </button>

            {/* Logo */}
            <Link
              to="/"
              className="font-display text-2xl font-semibold tracking-wide text-maroon lg:text-3xl"
            >
              {BRAND.name}
            </Link>

            {/* Desktop navigation */}
            <nav aria-label="Main" className="hidden items-center gap-6 lg:flex xl:gap-8">
              {NAV_LINKS.map((link) => (
                <Link
                  key={link.label}
                  to={link.to}
                  className="text-sm tracking-wide text-ink transition-colors hover:text-maroon"
                >
                  {link.label}
                </Link>
              ))}
            </nav>

            {/* Action icons */}
            <div className="flex items-center justify-end gap-1">
              <button
                type="button"
                onClick={() => setSearchOpen((open) => !open)}
                aria-label="Search"
                aria-expanded={searchOpen}
                className="rounded-full p-2 text-ink transition-colors hover:bg-cream hover:text-maroon"
              >
                <Search size={20} />
              </button>
              <IconLink to="/account" label="Account" className="hidden sm:block">
                <User size={20} />
              </IconLink>
              <IconLink to="/wishlist" label="Wishlist" count={wishlistCount}>
                <Heart size={20} />
              </IconLink>
              <IconLink to="/cart" label="Cart" count={cartCount}>
                <ShoppingBag size={20} />
              </IconLink>
            </div>
          </div>
        </Container>

        {/* Search panel */}
        {searchOpen && (
          <div className="border-t border-gold-light/60 bg-ivory">
            <Container className="py-3">
              <form onSubmit={handleSearch} className="relative">
                <input
                  type="search"
                  autoFocus
                  value={query}
                  onChange={(event) => setQuery(event.target.value)}
                  placeholder="Search sarees, fabrics, occasions..."
                  className="w-full rounded-full border border-gold-light bg-white py-3 pl-5 pr-12 text-sm outline-none transition-colors focus:border-gold"
                />
                <button
                  type="submit"
                  aria-label="Submit search"
                  className="absolute right-2 top-1/2 -translate-y-1/2 rounded-full p-2 text-maroon hover:bg-cream"
                >
                  <Search size={18} />
                </button>
              </form>
            </Container>
          </div>
        )}
      </header>

      {/*
        The drawer sits OUTSIDE <header> on purpose: the header's backdrop-blur
        would otherwise trap a fixed-position child inside the header's box.
      */}
      <div
        inert={!menuOpen}
        className={`fixed inset-0 z-50 lg:hidden ${menuOpen ? '' : 'pointer-events-none'}`}
      >
        <div
          onClick={() => setMenuOpen(false)}
          className={`absolute inset-0 bg-ink/50 transition-opacity duration-300 ${
            menuOpen ? 'opacity-100' : 'opacity-0'
          }`}
        />
        <aside
          aria-label="Menu"
          className={`absolute inset-y-0 left-0 flex w-80 max-w-[85%] flex-col bg-ivory shadow-2xl transition-transform duration-300 ${
            menuOpen ? 'translate-x-0' : '-translate-x-full'
          }`}
        >
          <div className="flex items-center justify-between border-b border-gold-light/60 px-5 py-4">
            <span className="font-display text-2xl font-semibold text-maroon">{BRAND.name}</span>
            <button
              type="button"
              onClick={() => setMenuOpen(false)}
              aria-label="Close menu"
              className="rounded-full p-2 hover:bg-cream"
            >
              <X size={22} />
            </button>
          </div>

          <nav aria-label="Mobile" className="flex-1 overflow-y-auto px-5 py-6">
            <ul className="space-y-1">
              {NAV_LINKS.map((link) => (
                <li key={link.label}>
                  <Link
                    to={link.to}
                    onClick={() => setMenuOpen(false)}
                    className="block rounded-lg px-3 py-3 font-display text-2xl text-ink transition-colors hover:bg-cream hover:text-maroon"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>

            <div className="my-6 h-px bg-gold-light/60" />

            <ul className="space-y-1 text-sm">
              {[
                { label: 'My Account', to: '/account' },
                { label: 'Wishlist', to: '/wishlist' },
                { label: 'Cart', to: '/cart' },
              ].map((link) => (
                <li key={link.label}>
                  <Link
                    to={link.to}
                    onClick={() => setMenuOpen(false)}
                    className="block rounded-lg px-3 py-2.5 text-muted transition-colors hover:bg-cream hover:text-maroon"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </aside>
      </div>
    </>
  )
}