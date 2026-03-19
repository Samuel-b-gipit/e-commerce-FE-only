import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Stars } from './Stars'
import { WishlistButton } from './WishlistButton'
import { formatPrice } from '../utils/helpers'
import { useInView } from '../hooks/useInView'
import styles from './ProductCard.module.css'

export function ProductCard({ product, onAddToCart, onWishlistToggle, isWishlisted }) {
  const [hovered, setHovered] = useState(false)
  const [adding, setAdding] = useState(false)
  const navigate = useNavigate()
  const [ref, inView] = useInView({ threshold: 0.1 })

  const handleQuickAdd = (e) => {
    e.stopPropagation()
    if (!product.inStock) return
    setAdding(true)
    onAddToCart(product)
    setTimeout(() => setAdding(false), 1400)
  }

  return (
    <article
      ref={ref}
      className={`${styles.card} ${hovered ? styles.hovered : ''} ${inView ? styles.visible : styles.hidden}`}
      onClick={() => navigate(`/product/${product.id}`)}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      aria-label={product.name}
    >
      {/* Image */}
      <div className={styles.imageWrap}>
        <img
          src={product.img}
          alt={product.name}
          className={`${styles.image} ${hovered ? styles.imageZoomed : ''}`}
          loading="lazy"
        />

        {/* Top-right wishlist */}
        {onWishlistToggle && (
          <div className={`${styles.wishlistBtn} ${hovered ? styles.wishlistBtnVisible : ''}`}>
            <WishlistButton
              product={product}
              isWishlisted={isWishlisted}
              onToggle={onWishlistToggle}
            />
          </div>
        )}

        {/* Badge */}
        {product.badge && (
          <span className={`${styles.badge} ${styles[`badge--${product.badge.toLowerCase().replace(/[^a-z]/g, '')}`]}`}>
            {product.badge}
          </span>
        )}

        {/* Out of stock overlay */}
        {!product.inStock && (
          <div className={styles.soldOutOverlay}>
            <span>Sold Out</span>
          </div>
        )}

        {/* Quick add */}
        <div className={`${styles.quickAdd} ${hovered ? styles.quickAddVisible : ''}`}>
          <button
            className={`${styles.quickAddBtn} ${adding ? styles.quickAddAdded : ''}`}
            onClick={handleQuickAdd}
            disabled={!product.inStock}
          >
            {adding ? '✓ Added to Cart' : product.inStock ? 'Quick Add' : 'Sold Out'}
          </button>
        </div>
      </div>

      {/* Info */}
      <div className={styles.info}>
        <p className={styles.category}>{product.category}</p>
        <h3 className={styles.name}>{product.name}</h3>
        <div className={styles.ratingRow}>
          <Stars rating={product.rating} />
          <span className={styles.reviewCount}>({product.reviews})</span>
        </div>
        <div className={styles.priceRow}>
          <span className={styles.price}>{formatPrice(product.price)}</span>
          {product.originalPrice && (
            <span className={styles.originalPrice}>{formatPrice(product.originalPrice)}</span>
          )}
        </div>
      </div>
    </article>
  )
}
