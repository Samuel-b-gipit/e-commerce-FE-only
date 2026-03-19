import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { PRODUCTS } from '../data/products'
import { ProductCard } from '../components/ProductCard'
import styles from './HomePage.module.css'

/* ── Hero slides ─────────────────────────────────────────────────────────── */
const SLIDES = [
  {
    img: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=1600&q=80',
    eyebrow: 'New Atelier Collection',
    headline: 'Crafted for\nthe Considered',
    sub: 'Objects of enduring beauty for the intentional life',
    cta: 'Explore Collection',
    ctaPath: '/catalog',
  },
  {
    img: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=1600&q=80',
    eyebrow: 'Horological Excellence',
    headline: 'Time,\nMasterfully Kept',
    sub: 'Swiss mechanical watches for those who appreciate precision',
    cta: 'Shop Watches',
    ctaPath: '/catalog?category=Watches',
  },
  {
    img: 'https://images.unsplash.com/photo-1596755389378-c31d21fd1273?w=1600&q=80',
    eyebrow: 'Olfactory Artistry',
    headline: 'Scent as\nSignature',
    sub: 'Rare ingredients, exceptional craftsmanship',
    cta: 'Discover Fragrances',
    ctaPath: '/catalog?category=Fragrance',
  },
]

/* ── Category showcase ───────────────────────────────────────────────────── */
const SHOWCASE_CATS = [
  {
    label: 'Fragrance',
    tag: '12 pieces',
    img: 'https://images.unsplash.com/photo-1541643600914-78b084683702?w=700&q=80',
    path: '/catalog?category=Fragrance',
  },
  {
    label: 'Leather Goods',
    tag: '8 pieces',
    img: 'https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=700&q=80',
    path: '/catalog?category=Leather+Goods',
  },
  {
    label: 'Watches',
    tag: '5 pieces',
    img: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=700&q=80',
    path: '/catalog?category=Watches',
  },
]

const MARQUEE_ITEMS = [
  'Free Shipping Over $200', '•',
  'New Arrivals Weekly', '•',
  'Handcrafted Quality', '•',
  'Lifetime Warranty on Watches', '•',
  'Certified Sustainable Materials', '•',
]

/* ─────────────────────────────────────────────────────────────────────────── */
function HeroBanner() {
  const [slide, setSlide] = useState(0)
  const [animKey, setAnimKey] = useState(0)
  const navigate = useNavigate()

  useEffect(() => {
    const t = setInterval(() => {
      setSlide((i) => (i + 1) % SLIDES.length)
      setAnimKey((k) => k + 1)
    }, 6000)
    return () => clearInterval(t)
  }, [])

  const s = SLIDES[slide]

  return (
    <section className={styles.hero}>
      {/* Background */}
      <div
        key={slide}
        className={styles.heroBg}
        style={{ backgroundImage: `url(${s.img})` }}
      >
        <div className={styles.heroOverlay} />
      </div>

      {/* Content */}
      <div className={styles.heroContent}>
        <div key={animKey} className={`${styles.heroText} anim-fade-up`}>
          <div className={styles.heroEyebrow}>
            <span className={styles.heroEyebrowDot} />
            <span>{s.eyebrow}</span>
          </div>
          <h1 className={styles.heroHeadline}>{s.headline}</h1>
          <p className={styles.heroSub}>{s.sub}</p>
          <button
            className={styles.heroCta}
            onClick={() => navigate(s.ctaPath)}
          >
            {s.cta} <span>→</span>
          </button>
        </div>

        {/* Dots */}
        <div className={styles.heroDots}>
          {SLIDES.map((_, i) => (
            <button
              key={i}
              className={`${styles.heroDot} ${i === slide ? styles.heroDotActive : ''}`}
              onClick={() => { setSlide(i); setAnimKey((k) => k + 1) }}
              aria-label={`Slide ${i + 1}`}
            />
          ))}
        </div>
      </div>

      {/* Scroll hint */}
      <div className={styles.scrollHint} aria-hidden>
        <span>Scroll</span>
        <div className={styles.scrollLine} />
      </div>
    </section>
  )
}

function MarqueeBar() {
  const doubled = [...MARQUEE_ITEMS, ...MARQUEE_ITEMS]
  return (
    <div className={styles.marqueeBar}>
      <div className={styles.marqueeTrack}>
        {doubled.map((t, i) => (
          <span key={i} className={`${styles.marqueeItem} ${t === '•' ? styles.marqueeDot : ''}`}>
            {t}
          </span>
        ))}
      </div>
    </div>
  )
}

function FeaturedCategories() {
  const navigate = useNavigate()
  return (
    <section className={styles.catSection}>
      <div className={styles.catHeader}>
        <p className={styles.eyebrow}>Curated for You</p>
        <h2 className={styles.sectionTitle}>Shop by Category</h2>
      </div>
      <div className={styles.catGrid}>
        {SHOWCASE_CATS.map((cat, i) => (
          <button
            key={cat.label}
            className={styles.catCard}
            onClick={() => navigate(cat.path)}
            style={{ animationDelay: `${i * 0.15}s` }}
          >
            <img src={cat.img} alt={cat.label} className={styles.catImg} />
            <div className={styles.catCardOverlay} />
            <div className={styles.catCardInfo}>
              <p className={styles.catTag}>{cat.tag}</p>
              <p className={styles.catLabel}>{cat.label}</p>
            </div>
            <div className={styles.catArrow}>→</div>
          </button>
        ))}
      </div>
    </section>
  )
}

function EditorialBanner() {
  const navigate = useNavigate()
  return (
    <section className={styles.editorialWrap}>
      <div className={styles.editorial}>
        <div className={styles.editorialCopy}>
          <p className={styles.eyebrow}>New Season</p>
          <h2 className={styles.editorialHeadline}>
            Spring Atelier<br /><em>Collection '26</em>
          </h2>
          <p className={styles.editorialDesc}>
            Inspired by the light of the Amalfi Coast. Natural linens,
            warm metals, and the scent of bergamot.
          </p>
          <button className={styles.editorialCta} onClick={() => navigate('/catalog')}>
            Shop Now
          </button>
        </div>
        <div className={styles.editorialImageWrap}>
          <img
            src="https://images.unsplash.com/photo-1441984904996-e0b6ba687e04?w=900&q=85"
            alt="Spring Collection"
            className={styles.editorialImage}
          />
        </div>
      </div>
    </section>
  )
}

/* ── Page ──────────────────────────────────────────────────────────────────── */
export function HomePage({ onAddToCart, onWishlistToggle, isWishlisted }) {
  const navigate = useNavigate()
  const featured = PRODUCTS.filter((p) => p.featured)

  return (
    <>
      <HeroBanner />
      <MarqueeBar />
      <FeaturedCategories />

      {/* Featured products */}
      <section className={styles.featuredSection}>
        <div className={styles.featuredHeader}>
          <p className={styles.eyebrow}>Handpicked</p>
          <h2 className={styles.sectionTitle}>Featured Pieces</h2>
        </div>
        <div className={styles.featuredGrid}>
          {featured.map((p, i) => (
            <div key={p.id} style={{ animation: `fadeUp 0.6s var(--ease) ${i * 0.12}s both` }}>
              <ProductCard
                product={p}
                onAddToCart={onAddToCart}
                onWishlistToggle={onWishlistToggle}
                isWishlisted={isWishlisted?.(p.id)}
              />
            </div>
          ))}
        </div>
        <div className={styles.viewAll}>
          <button className={styles.viewAllBtn} onClick={() => navigate('/catalog')}>
            View Full Collection →
          </button>
        </div>
      </section>

      <EditorialBanner />
    </>
  )
}
