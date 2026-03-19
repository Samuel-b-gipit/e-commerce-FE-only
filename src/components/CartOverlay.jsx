import { useNavigate } from 'react-router-dom'
import { formatPrice } from '../utils/helpers'
import styles from './CartOverlay.module.css'

export function CartOverlay({ cart, isOpen, onClose, onRemove, onUpdateQty }) {
  const total = cart.reduce((s, i) => s + i.price * i.qty, 0)
  const count = cart.reduce((s, i) => s + i.qty, 0)
  const navigate = useNavigate()

  const handleCheckout = () => {
    onClose()
    navigate('/checkout')
  }

  return (
    <>
      {/* Backdrop */}
      <div
        className={`${styles.backdrop} ${isOpen ? styles.backdropOpen : ''}`}
        onClick={onClose}
      />

      {/* Panel */}
      <aside className={`${styles.panel} ${isOpen ? styles.panelOpen : ''}`} aria-label="Shopping cart">
        {/* Header */}
        <div className={styles.header}>
          <div>
            <h2 className={styles.title}>Your Cart</h2>
            <p className={styles.count}>{count} item{count !== 1 ? 's' : ''}</p>
          </div>
          <button className={styles.closeBtn} onClick={onClose} aria-label="Close cart">
            ×
          </button>
        </div>

        {/* Items */}
        <div className={styles.items}>
          {cart.length === 0 ? (
            <div className={styles.empty}>
              <span className={styles.emptyIcon}>◇</span>
              <p className={styles.emptyTitle}>Your cart is empty</p>
              <p className={styles.emptySub}>Discover pieces worth keeping.</p>
            </div>
          ) : (
            cart.map((item) => (
              <div key={item.id} className={styles.item}>
                <div className={styles.itemImage}>
                  <img src={item.img} alt={item.name} />
                </div>
                <div className={styles.itemInfo}>
                  <p className={styles.itemCategory}>{item.category}</p>
                  <p className={styles.itemName}>{item.name}</p>
                  <div className={styles.itemBottom}>
                    <div className={styles.qtyControl}>
                      <button onClick={() => onUpdateQty(item.id, item.qty - 1)}>−</button>
                      <span>{item.qty}</span>
                      <button onClick={() => onUpdateQty(item.id, item.qty + 1)}>+</button>
                    </div>
                    <div className={styles.itemPriceGroup}>
                      <p className={styles.itemPrice}>{formatPrice(item.price * item.qty)}</p>
                      <button
                        className={styles.removeBtn}
                        onClick={() => onRemove(item.id)}
                      >
                        Remove
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Footer */}
        {cart.length > 0 && (
          <div className={styles.footer}>
            <div className={styles.totalRow}>
              <span className={styles.totalLabel}>Subtotal</span>
              <span className={styles.totalAmount}>{formatPrice(total)}</span>
            </div>
            <p className={styles.shippingNote}>
              Shipping and taxes calculated at checkout
            </p>
            <button className={styles.checkoutBtn} onClick={handleCheckout}>Proceed to Checkout</button>
            <button className={styles.continueBtn} onClick={onClose}>
              Continue Shopping
            </button>
          </div>
        )}
      </aside>
    </>
  )
}
