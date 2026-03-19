import { useState } from 'react'
import { useParams, useNavigate, Link } from 'react-router-dom'
import { PRODUCTS } from '../data/products'
import { Stars } from '../components/Stars'
import { ProductCard } from '../components/ProductCard'
import { WishlistButton } from '../components/WishlistButton'
import { formatPrice, discountPercent } from '../utils/helpers'
import styles from './ProductDetailPage.module.css'

export function ProductDetailPage({ onAddToCart, onWishlistToggle, isWishlisted }) {
  const { id } = useParams()
  const navigate = useNavigate()
  const product = PRODUCTS.find((p) => p.id === Number(id))

  const [galleryIdx, setGalleryIdx] = useState(0)
  const [zoomed, setZoomed] = useState(false)
  const [selectedColor, setSelectedColor] = useState(0)
  const [qty, setQty] = useState(1)
  const [added, setAdded] = useState(false)

  // Related products (same category, excluding current)
  const related = PRODUCTS.filter(
    (p) => p.category === product?.category && p.id !== product?.id
  ).slice(0, 3)

  if (!product) {
    return (
      <div className={styles.notFound}>
        <p className={styles.notFoundTitle}>Product not found</p>
        <button className={styles.backBtn} onClick={() => navigate('/catalog')}>
          ← Back to Catalog
        </button>
      </div>
    )
  }

  const handleAdd = () => {
    if (!product.inStock) return
    onAddToCart(product, qty)
    setAdded(true)
    setTimeout(() => setAdded(false), 2000)
  }

  return (
    <div className={styles.page}>
      {/* Breadcrumb */}
      <div className={styles.breadcrumb}>
        <Link to="/">Home</Link>
        <span>/</span>
        <Link to="/catalog">Catalog</Link>
        <span>/</span>
        <Link to={`/catalog?category=${encodeURIComponent(product.category)}`}>
          {product.category}
        </Link>
        <span>/</span>
        <span className={styles.breadcrumbCurrent}>{product.name}</span>
      </div>

      {/* Main layout */}
      <div className={styles.layout}>
        {/* Gallery */}
        <div className={styles.galleryCol}>
          {/* Main image */}
          <div
            className={`${styles.mainImage} ${zoomed ? styles.mainImageZoomed : ''}`}
            onClick={() => setZoomed((z) => !z)}
            title={zoomed ? 'Click to zoom out' : 'Click to zoom in'}
          >
            <img
              src={product.gallery[galleryIdx]}
              alt={product.name}
              className={styles.mainImg}
            />
            {zoomed && (
              <div className={styles.zoomHint}>Click to zoom out</div>
            )}
            {!product.inStock && (
              <div className={styles.soldOutBadge}>Sold Out</div>
            )}
          </div>

          {/* Thumbnails */}
          <div className={styles.thumbnails}>
            {product.gallery.map((img, i) => (
              <button
                key={i}
                className={`${styles.thumb} ${i === galleryIdx ? styles.thumbActive : ''}`}
                onClick={() => { setGalleryIdx(i); setZoomed(false) }}
                aria-label={`Image ${i + 1}`}
              >
                <img src={img} alt="" />
              </button>
            ))}
          </div>
        </div>

        {/* Product info */}
        <div className={styles.infoCol}>
          {/* Category + badge */}
          <div className={styles.topMeta}>
            <Link
              to={`/catalog?category=${encodeURIComponent(product.category)}`}
              className={styles.categoryLink}
            >
              {product.category}
            </Link>
            {product.badge && (
              <span className={styles.badge}>{product.badge}</span>
            )}
          </div>

          <h1 className={styles.productName}>{product.name}</h1>

          {/* Rating */}
          <div className={styles.ratingRow}>
            <Stars rating={product.rating} size="md" />
            <span className={styles.ratingText}>
              {product.rating} · {product.reviews} reviews
            </span>
          </div>

          {/* Price */}
          <div className={styles.priceRow}>
            <span className={styles.price}>{formatPrice(product.price)}</span>
            {product.originalPrice && (
              <>
                <span className={styles.originalPrice}>
                  {formatPrice(product.originalPrice)}
                </span>
                <span className={styles.saveBadge}>
                  Save {discountPercent(product.originalPrice, product.price)}%
                </span>
              </>
            )}
          </div>

          <div className={styles.divider} />

          <p className={styles.description}>{product.description}</p>

          {/* Color selector */}
          {product.colors?.length > 0 && (
            <div className={styles.colorSelector}>
              <p className={styles.selectorLabel}>Finish</p>
              <div className={styles.colorSwatches}>
                {product.colors.map((c, i) => (
                  <button
                    key={i}
                    className={`${styles.swatch} ${i === selectedColor ? styles.swatchActive : ''}`}
                    style={{ background: c }}
                    onClick={() => setSelectedColor(i)}
                    aria-label={`Color option ${i + 1}`}
                  />
                ))}
              </div>
            </div>
          )}

          {/* Quantity */}
          <div className={styles.qtySelector}>
            <p className={styles.selectorLabel}>Quantity</p>
            <div className={styles.qtyControl}>
              <button onClick={() => setQty((q) => Math.max(1, q - 1))}>−</button>
              <span>{qty}</span>
              <button onClick={() => setQty((q) => q + 1)}>+</button>
            </div>
          </div>

          {/* Add to cart + wishlist row */}
          <div className={styles.ctaRow}>
            <button
              className={`${styles.addToCart} ${added ? styles.addToCartAdded : ''} ${!product.inStock ? styles.addToCartDisabled : ''}`}
              onClick={handleAdd}
              disabled={!product.inStock}
            >
              {added
                ? '✓ Added to Cart'
                : product.inStock
                ? `Add to Cart · ${formatPrice(product.price * qty)}`
                : 'Sold Out'}
            </button>
            {onWishlistToggle && (
              <div className={styles.wishlistWrap}>
                <WishlistButton
                  product={product}
                  isWishlisted={isWishlisted?.(product.id)}
                  onToggle={onWishlistToggle}
                />
              </div>
            )}
          </div>

          {/* Product details */}
          <div className={styles.detailsList}>
            <p className={styles.selectorLabel}>Product Details</p>
            <ul>
              {product.details.map((d, i) => (
                <li key={i} className={styles.detailItem}>
                  <span className={styles.detailDot} />
                  {d}
                </li>
              ))}
            </ul>
          </div>

          {/* Trust badges */}
          <div className={styles.trustBadges}>
            {['Free Shipping', 'Easy Returns', 'Authenticity Guarantee'].map((b) => (
              <div key={b} className={styles.trustBadge}>
                <span className={styles.trustIcon}>✦</span>
                <span>{b}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Related */}
      {related.length > 0 && (
        <section className={styles.related}>
          <div className={styles.relatedHeader}>
            <p className={styles.relatedEyebrow}>From the same collection</p>
            <h2 className={styles.relatedTitle}>You May Also Like</h2>
          </div>
          <div className={styles.relatedGrid}>
            {related.map((p) => (
              <ProductCard
                key={p.id}
                product={p}
                onAddToCart={onAddToCart}
                onWishlistToggle={onWishlistToggle}
                isWishlisted={isWishlisted?.(p.id)}
              />
            ))}
          </div>
        </section>
      )}
    </div>
  )
}
