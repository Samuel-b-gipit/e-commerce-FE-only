import { useState, useEffect, useCallback } from 'react'

const STORAGE_KEY = 'atelier_cart'

export function useCart() {
  const [cart, setCart] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]')
    } catch {
      return []
    }
  })

  const [cartBounce, setCartBounce] = useState(false)

  // Persist to localStorage on every change
  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(cart))
  }, [cart])

  const addToCart = useCallback((product, qty = 1) => {
    setCart((prev) => {
      const existing = prev.find((i) => i.id === product.id)
      if (existing) {
        return prev.map((i) =>
          i.id === product.id ? { ...i, qty: i.qty + qty } : i
        )
      }
      return [...prev, { ...product, qty }]
    })
    // Trigger badge bounce animation
    setCartBounce(true)
    setTimeout(() => setCartBounce(false), 500)
  }, [])

  const removeFromCart = useCallback((id) => {
    setCart((prev) => prev.filter((i) => i.id !== id))
  }, [])

  const updateQty = useCallback(
    (id, qty) => {
      if (qty <= 0) {
        removeFromCart(id)
        return
      }
      setCart((prev) => prev.map((i) => (i.id === id ? { ...i, qty } : i)))
    },
    [removeFromCart]
  )

  const clearCart = useCallback(() => setCart([]), [])

  const cartCount = cart.reduce((sum, i) => sum + i.qty, 0)
  const cartTotal = cart.reduce((sum, i) => sum + i.price * i.qty, 0)

  return {
    cart,
    cartCount,
    cartTotal,
    cartBounce,
    addToCart,
    removeFromCart,
    updateQty,
    clearCart,
  }
}
