import { useMemo } from 'react'
import { useSearchParams } from 'react-router-dom'
import { PRODUCTS, CATEGORIES } from '../data/products'
import { ProductGrid } from '../components/ProductGrid'
import styles from './CatalogPage.module.css'

export function CatalogPage({ onAddToCart, onWishlistToggle, isWishlisted }) {
  const [searchParams, setSearchParams] = useSearchParams()
  const activeCategory = searchParams.get('category') || 'All'

  const filtered = useMemo(
    () =>
      activeCategory === 'All'
        ? PRODUCTS
        : PRODUCTS.filter((p) => p.category === activeCategory),
    [activeCategory]
  )

  const setCategory = (cat) => {
    if (cat === 'All') {
      setSearchParams({})
    } else {
      setSearchParams({ category: cat })
    }
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <div className={styles.page}>
      {/* Page header */}
      <div className={styles.pageHeader}>
        <div className={styles.pageHeaderInner}>
          <p className={styles.eyebrow}>Full Collection</p>
          <h1 className={styles.pageTitle}>The Atelier</h1>
          <p className={styles.pageDesc}>
            Every piece is selected for its craft, longevity, and quiet beauty.
          </p>
        </div>
      </div>

      {/* Category filter pills */}
      <div className={styles.filterBar}>
        <div className={styles.filterBarInner}>
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              className={`${styles.filterPill} ${activeCategory === cat ? styles.filterPillActive : ''}`}
              onClick={() => setCategory(cat)}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Grid */}
      <ProductGrid
        products={filtered}
        onAddToCart={onAddToCart}
        onWishlistToggle={onWishlistToggle}
        isWishlisted={isWishlisted}
        subtitle={activeCategory !== 'All' ? activeCategory : 'All Pieces'}
        title={`${filtered.length} Piece${filtered.length !== 1 ? 's' : ''}`}
      />
    </div>
  )
}
