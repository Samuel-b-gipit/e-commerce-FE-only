import { useNavigate } from 'react-router-dom'
import { ProductCard } from '../components/ProductCard'
import styles from './WishlistPage.module.css'

export function WishlistPage({ wishlist, onAddToCart, onWishlistToggle, isWishlisted }) {
  const navigate = useNavigate()

  return (
    <div className={styles.page}>
      {/* Header */}
      <div className={styles.header}>
        <div className={styles.headerInner}>
          <p className={styles.eyebrow}>Your Curation</p>
          <h1 className={styles.title}>Wishlist</h1>
          {wishlist.length > 0 && (
            <p className={styles.count}>{wishlist.length} saved piece{wishlist.length !== 1 ? 's' : ''}</p>
          )}
        </div>
      </div>

      {/* Content */}
      {wishlist.length === 0 ? (
        <div className={styles.empty}>
          <div className={styles.emptyIcon}>♡</div>
          <h2 className={styles.emptyTitle}>Nothing saved yet</h2>
          <p className={styles.emptySub}>
            Browse the collection and save pieces that speak to you.
          </p>
          <button className={styles.emptyBtn} onClick={() => navigate('/catalog')}>
            Explore Collection →
          </button>
        </div>
      ) : (
        <div className={styles.grid}>
          {wishlist.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              onAddToCart={onAddToCart}
              onWishlistToggle={onWishlistToggle}
              isWishlisted={isWishlisted(product.id)}
            />
          ))}
        </div>
      )}
    </div>
  )
}
