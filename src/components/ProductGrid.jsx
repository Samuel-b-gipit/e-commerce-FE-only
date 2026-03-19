import { useState, useEffect } from 'react'
import { ProductCard } from './ProductCard'
import styles from './ProductGrid.module.css'

export function ProductGrid({ products, onAddToCart, onWishlistToggle, isWishlisted, title, subtitle }) {
  const [sort, setSort] = useState('featured')
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    setLoading(true)
    const t = setTimeout(() => setLoading(false), 650)
    return () => clearTimeout(t)
  }, [products])

  const sorted = [...products].sort((a, b) => {
    if (sort === 'price-asc')  return a.price - b.price
    if (sort === 'price-desc') return b.price - a.price
    if (sort === 'rating')     return b.rating - a.rating
    return (b.featured ? 1 : 0) - (a.featured ? 1 : 0)
  })

  return (
    <section className={styles.section}>
      {/* Header */}
      <div className={styles.header}>
        <div>
          {subtitle && <p className={styles.subtitle}>{subtitle}</p>}
          <h2 className={styles.title}>{title || `${products.length} Piece${products.length !== 1 ? 's' : ''}`}</h2>
        </div>
        <select
          value={sort}
          onChange={(e) => setSort(e.target.value)}
          className={styles.sortSelect}
        >
          <option value="featured">Featured</option>
          <option value="price-asc">Price: Low to High</option>
          <option value="price-desc">Price: High to Low</option>
          <option value="rating">Highest Rated</option>
        </select>
      </div>

      {/* Grid */}
      {loading ? (
        <div className={styles.grid}>
          {Array.from({ length: 6 }).map((_, i) => (
            <div key={i} className={styles.skeletonCard}>
              <div className={`skeleton ${styles.skeletonImage}`} />
              <div className={styles.skeletonInfo}>
                <div className={`skeleton ${styles.skeletonLine}`} style={{ width: '40%', height: 10 }} />
                <div className={`skeleton ${styles.skeletonLine}`} style={{ width: '70%', height: 20 }} />
                <div className={`skeleton ${styles.skeletonLine}`} style={{ width: '30%', height: 14 }} />
              </div>
            </div>
          ))}
        </div>
      ) : sorted.length === 0 ? (
        <div className={styles.empty}>
          <span className={styles.emptyIcon}>◇</span>
          <p className={styles.emptyTitle}>Nothing here yet</p>
          <p className={styles.emptySub}>Check back soon for new arrivals.</p>
        </div>
      ) : (
        <div className={styles.grid}>
          {sorted.map((product, i) => (
            <div
              key={product.id}
              style={{ animation: `fadeUp 0.6s var(--ease) ${Math.min(i * 0.08, 0.4)}s both` }}
            >
              <ProductCard
                product={product}
                onAddToCart={onAddToCart}
                onWishlistToggle={onWishlistToggle}
                isWishlisted={isWishlisted?.(product.id)}
              />
            </div>
          ))}
        </div>
      )}
    </section>
  )
}
