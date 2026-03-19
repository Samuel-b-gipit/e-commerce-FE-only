# Atelier — Premium Frontend E-Commerce

A production-quality, frontend-only luxury e-commerce store built with **React + Vite**.  
No backend. No authentication. All state (cart, wishlist) persists via `localStorage`.

---

## Quick Start

```bash
npm install
npm run dev        # → http://localhost:3000
npm run build      # production build → dist/
npm run preview    # preview production build
```

The site works immediately out of the box — all images load from Unsplash CDN.

---

## Bundle Images Locally (Optional)

If you want a fully self-contained repo with no external image dependencies (for offline use, strict CSPs, or production reliability), run:

```bash
node download-images.js
```

This will:
1. Download all 28 images into `/public/images/`
2. Automatically update `src/data/products.js` and `src/pages/HomePage.jsx` to use local paths

You only need to run this once. Requires internet access and Node 18+.

---

## Stack

| Layer          | Technology                            |
|---------------|---------------------------------------|
| Framework     | React 18                              |
| Bundler       | Vite 5                                |
| Routing       | React Router v6                       |
| Styling       | CSS Modules + CSS custom properties   |
| State         | React state + `localStorage`          |
| Notifications | Custom ToastProvider context          |
| Fonts         | Cormorant Garamond + DM Sans          |
| Images        | Unsplash CDN (or local via download-images.js) |

---

## Project Structure

```
atelier-store/
├── index.html
├── vite.config.js
├── package.json
├── download-images.js         ← run once to bundle images locally
├── public/
│   ├── favicon.svg
│   └── images/                ← populated by download-images.js
└── src/
    ├── main.jsx                Entry point
    ├── App.jsx                 Routes + ToastProvider + shared state
    ├── styles/
    │   └── global.css          Design tokens, resets, keyframes
    ├── data/
    │   └── products.js         Product catalogue + CATEGORIES + ANNOUNCEMENTS
    ├── hooks/
    │   ├── useCart.js          Cart state + localStorage sync
    │   ├── useWishlist.js      Wishlist state + localStorage sync
    │   ├── useScrolled.js      Navbar scroll detection
    │   └── useInView.js        IntersectionObserver scroll-reveal
    ├── utils/
    │   └── helpers.js          formatPrice, discountPercent, clamp
    ├── components/
    │   ├── AnnouncementBar     Rotating top banner
    │   ├── Navbar              Sticky nav, search overlay, wishlist + cart icons
    │   ├── CartOverlay         Slide-in cart panel → links to /checkout
    │   ├── ProductCard         Hover effects, quick-add, wishlist heart, scroll reveal
    │   ├── ProductGrid         Skeleton loaders, sort control, empty state
    │   ├── WishlistButton      Animated heart toggle
    │   ├── Toast               Global toast notifications (ToastProvider + useToast)
    │   ├── ScrollToTop         Auto-scrolls on route change
    │   ├── Footer              Newsletter, multi-column links, socials
    │   └── Stars               Star rating display
    └── pages/
        ├── HomePage            Hero slider, marquee, category showcase, editorial banner
        ├── CatalogPage         Filterable grid, URL-synced category state
        ├── ProductDetailPage   Gallery zoom, colour swatches, qty, wishlist, related
        ├── WishlistPage        Saved items grid + empty state
        ├── CheckoutPage        2-step checkout, shipping options, order confirmation
        └── NotFoundPage        404
```

---

## Features

- **Cart** — Add / remove / update qty, `localStorage` persistence, slide-in overlay, checkout link
- **Wishlist** — Heart toggle on every card + detail page, `localStorage` persistence, `/wishlist` page
- **Toasts** — Non-intrusive bottom notifications for every cart + wishlist action
- **Scroll reveal** — Cards animate in via `IntersectionObserver` (`useInView`)
- **Hero slider** — Auto-advancing with manual dot navigation + per-slide CTAs
- **Search overlay** — Full-screen search with keyboard submit, routes to catalog
- **Checkout** — Shipping tier selector (free shipping threshold), promo code field, tax calculation, confirmation screen
- **404** — Graceful not-found page with back navigation
- **Responsive** — Mobile menu, fluid grids, fluid typography throughout

---

## Adding Real Products

1. Drop images into `/public/images/`
2. Edit `src/data/products.js` — update `img` and `gallery` paths:

```js
img: '/images/product-cover.jpg',
gallery: ['/images/product-1.jpg', '/images/product-2.jpg', '/images/product-3.jpg'],
```

### Product schema

```js
{
  id: 1,                         // unique number
  name: 'Product Name',
  category: 'Fragrance',         // must match a value in CATEGORIES
  price: 320,                    // USD number
  originalPrice: 420,            // number | null  → shows "Save X%"
  rating: 4.9,                   // 0–5
  reviews: 214,
  badge: 'Bestseller',           // string | null  ('New', 'Limited', etc.)
  description: '...',
  details: ['Detail 1', '...'],
  colors: ['#hex1', '#hex2'],
  img: '/images/cover.jpg',
  gallery: ['/images/1.jpg', '/images/2.jpg', '/images/3.jpg'],
  inStock: true,
  featured: true,                // shown on homepage featured row
}
```

---

## Design Tokens (`src/styles/global.css`)

```css
--ink        #0e0c0a     primary text / backgrounds
--paper      #f5f2ed     page background
--cream      #ede9e1     subtle fills
--gold       #c9a84c     accent
--gold-light #e8d49a     hover / highlight
--gold-dim   #8b6f2e     dark accent
--blush      #d4a89a     wishlist accent
--slate      #5c5750     secondary text
--mist       #a39e97     placeholder / metadata

--font-display   'Cormorant Garamond', serif
--font-body      'DM Sans', sans-serif
--ease           cubic-bezier(0.23, 1, 0.32, 1)
--max-width      1280px
--gutter         32px
```

---

## Deploy to Vercel

```bash
npm i -g vercel && vercel
```

Or connect the repo in the Vercel dashboard — zero config needed for Vite.

---

© 2026 Atelier. Portfolio project — frontend only.
