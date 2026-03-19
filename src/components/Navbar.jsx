import { useState } from 'react'
import { Link, useNavigate, useLocation } from 'react-router-dom'
import { CATEGORIES } from '../data/products'
import { useScrolled } from '../hooks/useScrolled'
import styles from './Navbar.module.css'

const NAV_LINKS = [
  { label: 'Collection', path: '/catalog' },
  { label: 'Wishlist',   path: '/wishlist' },
  { label: 'Atelier',    path: '/' },
  { label: 'Journal',    path: '/' },
]

export function Navbar({ cartCount, cartBounce, wishlistCount, onCartOpen }) {
  const scrolled   = useScrolled(40)
  const navigate   = useNavigate()
  const { pathname, search } = useLocation()
  const activeCategory = new URLSearchParams(search).get('category') || 'All'

  const [searchOpen,     setSearchOpen]     = useState(false)
  const [searchQuery,    setSearchQuery]    = useState('')
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  const handleCategoryClick = (cat) => {
    navigate(cat === 'All' ? '/catalog' : `/catalog?category=${encodeURIComponent(cat)}`)
    setMobileMenuOpen(false)
  }

  const handleSearchSubmit = (e) => {
    e.preventDefault()
    if (searchQuery.trim()) {
      navigate(`/catalog?search=${encodeURIComponent(searchQuery.trim())}`)
      setSearchOpen(false)
      setSearchQuery('')
    }
  }

  return (
    <>
      {/* Search overlay */}
      {searchOpen && (
        <div className={styles.searchOverlay} onClick={() => setSearchOpen(false)}>
          <form
            className={styles.searchBox}
            onClick={(e) => e.stopPropagation()}
            onSubmit={handleSearchSubmit}
          >
            <span className={styles.searchIcon}>⌕</span>
            <input
              autoFocus
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search pieces, categories…"
              className={styles.searchInput}
            />
            <button type="submit" className={styles.searchSubmit}>→</button>
            <button type="button" className={styles.searchClose} onClick={() => setSearchOpen(false)}>×</button>
          </form>
        </div>
      )}

      <nav className={`${styles.nav} ${scrolled ? styles.scrolled : ''}`}>

        {/* Main bar */}
        <div className={styles.mainBar}>
          {/* Left */}
          <div className={styles.left}>
            <button
              className={`${styles.mobileMenuBtn} hide-desktop`}
              onClick={() => setMobileMenuOpen((o) => !o)}
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? '×' : '≡'}
            </button>
            <div className={`${styles.desktopLinks} hide-mobile`}>
              {NAV_LINKS.map((l) => (
                <Link
                  key={l.label}
                  to={l.path}
                  className={`${styles.navLink} ${pathname === l.path ? styles.navLinkActive : ''}`}
                >
                  {l.label}
                </Link>
              ))}
            </div>
          </div>

          {/* Logo */}
          <Link to="/" className={styles.logo}>Atelier</Link>

          {/* Right */}
          <div className={styles.right}>
            <button className={styles.iconBtn} onClick={() => setSearchOpen(true)} aria-label="Search">⌕</button>

            <Link to="/wishlist" className={styles.iconBtnLink} aria-label="Wishlist">
              <svg className={styles.heartIcon} viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/>
              </svg>
              {wishlistCount > 0 && <span className={styles.badge}>{wishlistCount}</span>}
            </Link>

            <button className={styles.cartBtn} onClick={onCartOpen} aria-label={`Cart, ${cartCount} items`}>
              <svg className={styles.bagIcon} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                <path d="M6 2 3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z"/>
                <line x1="3" y1="6" x2="21" y2="6"/>
                <path d="M16 10a4 4 0 01-8 0"/>
              </svg>
              {cartCount > 0 && (
                <span className={`${styles.badge} ${cartBounce ? 'cart-badge-bounce' : ''}`}>{cartCount}</span>
              )}
            </button>
          </div>
        </div>

        {/* Category strip */}
        <div className={styles.categoryStrip}>
          <div className={styles.categoryInner}>
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                className={`${styles.catBtn} ${pathname === '/catalog' && activeCategory === cat ? styles.catBtnActive : ''}`}
                onClick={() => handleCategoryClick(cat)}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Mobile menu */}
        {mobileMenuOpen && (
          <div className={`${styles.mobileMenu} hide-desktop`}>
            {NAV_LINKS.map((l) => (
              <Link key={l.label} to={l.path} className={styles.mobileLink} onClick={() => setMobileMenuOpen(false)}>
                {l.label}
              </Link>
            ))}
            <div className={styles.mobileDivider} />
            <p className={styles.mobileCatLabel}>Categories</p>
            {CATEGORIES.map((cat) => (
              <button key={cat} className={styles.mobileLink} onClick={() => handleCategoryClick(cat)}>
                {cat}
              </button>
            ))}
          </div>
        )}
      </nav>
    </>
  )
}
