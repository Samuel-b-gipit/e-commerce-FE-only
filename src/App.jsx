import { useState } from 'react'
import { Routes, Route } from 'react-router-dom'

import { useCart } from './hooks/useCart'
import { useWishlist } from './hooks/useWishlist'
import { ToastProvider, useToast } from './components/Toast'
import { ScrollToTop } from './components/ScrollToTop'

import { AnnouncementBar } from './components/AnnouncementBar'
import { Navbar } from './components/Navbar'
import { CartOverlay } from './components/CartOverlay'
import { Footer } from './components/Footer'

import { HomePage } from './pages/HomePage'
import { CatalogPage } from './pages/CatalogPage'
import { ProductDetailPage } from './pages/ProductDetailPage'
import { WishlistPage } from './pages/WishlistPage'
import { CheckoutPage } from './pages/CheckoutPage'
import { NotFoundPage } from './pages/NotFoundPage'

/* Inner app has access to ToastContext */
function Inner() {
  const { addToast } = useToast()

  const {
    cart,
    cartCount,
    cartBounce,
    addToCart,
    removeFromCart,
    updateQty,
    clearCart,
  } = useCart()

  const { wishlist, toggleWishlist, isWishlisted } = useWishlist()

  const [cartOpen, setCartOpen] = useState(false)

  /* Wrapped addToCart that fires a toast */
  const handleAddToCart = (product, qty = 1) => {
    addToCart(product, qty)
    addToast({ message: `${product.name} added to cart`, type: 'success' })
  }

  /* Wrapped wishlist toggle that fires a toast */
  const handleWishlistToggle = (product) => {
    const wasWishlisted = isWishlisted(product.id)
    toggleWishlist(product)
    addToast({
      message: wasWishlisted
        ? `${product.name} removed from wishlist`
        : `${product.name} saved to wishlist`,
      type: 'wishlist',
    })
  }

  const sharedProps = {
    onAddToCart: handleAddToCart,
    onWishlistToggle: handleWishlistToggle,
    isWishlisted,
  }

  return (
    <>
      <ScrollToTop />
      <AnnouncementBar />

      <Navbar
        cartCount={cartCount}
        cartBounce={cartBounce}
        wishlistCount={wishlist.length}
        onCartOpen={() => setCartOpen(true)}
      />

      <main>
        <Routes>
          <Route path="/"            element={<HomePage       {...sharedProps} />} />
          <Route path="/catalog"     element={<CatalogPage    {...sharedProps} />} />
          <Route path="/product/:id" element={<ProductDetailPage {...sharedProps} />} />
          <Route path="/wishlist"    element={
            <WishlistPage
              wishlist={wishlist}
              {...sharedProps}
            />}
          />
          <Route path="/checkout"    element={
            <CheckoutPage
              cart={cart}
              onClearCart={clearCart}
            />}
          />
          <Route path="*"            element={<NotFoundPage />} />
        </Routes>
      </main>

      <Footer />

      <CartOverlay
        cart={cart}
        isOpen={cartOpen}
        onClose={() => setCartOpen(false)}
        onRemove={removeFromCart}
        onUpdateQty={updateQty}
      />
    </>
  )
}

export default function App() {
  return (
    <ToastProvider>
      <Inner />
    </ToastProvider>
  )
}
