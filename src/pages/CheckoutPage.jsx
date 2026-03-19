import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { formatPrice } from '../utils/helpers'
import { Stars } from '../components/Stars'
import styles from './CheckoutPage.module.css'

const SHIPPING_OPTIONS = [
  { id: 'standard', label: 'Standard Shipping', time: '5–7 business days', price: 0 },
  { id: 'express',  label: 'Express Shipping',  time: '2–3 business days', price: 18 },
  { id: 'overnight',label: 'Overnight Delivery', time: 'Next business day',  price: 42 },
]

export function CheckoutPage({ cart, onClearCart }) {
  const navigate = useNavigate()
  const [shipping, setShipping] = useState('standard')
  const [step, setStep] = useState(1) // 1: details, 2: payment, 3: confirmation
  const [form, setForm] = useState({
    firstName: '', lastName: '', email: '',
    address: '', city: '', postcode: '', country: '',
    cardNumber: '', expiry: '', cvv: '',
  })

  const selectedShipping = SHIPPING_OPTIONS.find((o) => o.id === shipping)
  const subtotal  = cart.reduce((s, i) => s + i.price * i.qty, 0)
  const shippingCost = subtotal >= 200 ? 0 : selectedShipping.price
  const tax       = Math.round(subtotal * 0.08)
  const total     = subtotal + shippingCost + tax

  const updateForm = (field) => (e) =>
    setForm((prev) => ({ ...prev, [field]: e.target.value }))

  const handleConfirm = () => {
    setStep(3)
    onClearCart?.()
  }

  // ── Confirmation screen ─────────────────────────────────────────────────
  if (step === 3) {
    return (
      <div className={styles.page}>
        <div className={styles.confirmation}>
          <div className={styles.confirmCheck}>✓</div>
          <h1 className={styles.confirmTitle}>Order Confirmed</h1>
          <p className={styles.confirmSub}>
            Thank you for your order. A confirmation has been sent to{' '}
            <strong>{form.email || 'your email'}</strong>.
          </p>
          <div className={styles.confirmRef}>
            Order #{Math.random().toString(36).slice(2, 10).toUpperCase()}
          </div>
          <button className={styles.confirmBtn} onClick={() => navigate('/')}>
            Return to Home
          </button>
        </div>
      </div>
    )
  }

  // ── Empty cart guard ────────────────────────────────────────────────────
  if (cart.length === 0 && step !== 3) {
    return (
      <div className={styles.page}>
        <div className={styles.emptyState}>
          <p className={styles.emptyTitle}>Your cart is empty</p>
          <button className={styles.emptyBtn} onClick={() => navigate('/catalog')}>
            Continue Shopping →
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className={styles.page}>
      <div className={styles.inner}>

        {/* ── Left column ── */}
        <div className={styles.formCol}>
          {/* Steps */}
          <div className={styles.steps}>
            {['Details', 'Payment'].map((label, i) => (
              <div key={label} className={`${styles.step} ${step === i + 1 ? styles.stepActive : step > i + 1 ? styles.stepDone : ''}`}>
                <span className={styles.stepNum}>{step > i + 1 ? '✓' : i + 1}</span>
                <span className={styles.stepLabel}>{label}</span>
                {i < 1 && <div className={styles.stepLine} />}
              </div>
            ))}
          </div>

          {/* Step 1: Shipping details */}
          {step === 1 && (
            <div className={styles.formSection} key="details">
              <h2 className={styles.sectionTitle}>Shipping Information</h2>

              <div className={styles.fieldRow}>
                <Field label="First Name"   value={form.firstName} onChange={updateForm('firstName')} />
                <Field label="Last Name"    value={form.lastName}  onChange={updateForm('lastName')} />
              </div>
              <Field label="Email Address" value={form.email}     onChange={updateForm('email')} type="email" full />
              <Field label="Address"       value={form.address}   onChange={updateForm('address')} full />
              <div className={styles.fieldRow}>
                <Field label="City"        value={form.city}      onChange={updateForm('city')} />
                <Field label="Postcode"    value={form.postcode}  onChange={updateForm('postcode')} />
              </div>
              <Field label="Country"       value={form.country}   onChange={updateForm('country')} full />

              {/* Shipping options */}
              <h3 className={styles.subTitle}>Delivery Method</h3>
              <div className={styles.shippingOptions}>
                {SHIPPING_OPTIONS.map((opt) => (
                  <label
                    key={opt.id}
                    className={`${styles.shippingOption} ${shipping === opt.id ? styles.shippingOptionActive : ''}`}
                  >
                    <input
                      type="radio"
                      name="shipping"
                      value={opt.id}
                      checked={shipping === opt.id}
                      onChange={() => setShipping(opt.id)}
                      className={styles.radioInput}
                    />
                    <div className={styles.shippingInfo}>
                      <span className={styles.shippingLabel}>{opt.label}</span>
                      <span className={styles.shippingTime}>{opt.time}</span>
                    </div>
                    <span className={styles.shippingPrice}>
                      {subtotal >= 200 && opt.id === 'standard'
                        ? 'Free'
                        : opt.price === 0
                        ? 'Free'
                        : formatPrice(opt.price)}
                    </span>
                  </label>
                ))}
              </div>

              <button className={styles.nextBtn} onClick={() => setStep(2)}>
                Continue to Payment →
              </button>
            </div>
          )}

          {/* Step 2: Payment */}
          {step === 2 && (
            <div className={styles.formSection} key="payment">
              <button className={styles.backLink} onClick={() => setStep(1)}>
                ← Back to Details
              </button>
              <h2 className={styles.sectionTitle}>Payment</h2>
              <div className={styles.cardIcons}>
                {['VISA', 'MC', 'AMEX', 'PAYPAL'].map((c) => (
                  <span key={c} className={styles.cardIcon}>{c}</span>
                ))}
              </div>
              <Field label="Card Number" value={form.cardNumber} onChange={updateForm('cardNumber')} placeholder="1234 5678 9012 3456" full />
              <div className={styles.fieldRow}>
                <Field label="Expiry Date" value={form.expiry} onChange={updateForm('expiry')} placeholder="MM / YY" />
                <Field label="CVV"         value={form.cvv}    onChange={updateForm('cvv')}    placeholder="•••" />
              </div>
              <div className={styles.secureNote}>
                <span>🔒</span> Your payment details are encrypted and secure. This is a demo — no real charge occurs.
              </div>
              <button className={styles.confirmBtn2} onClick={handleConfirm}>
                Place Order · {formatPrice(total)}
              </button>
            </div>
          )}
        </div>

        {/* ── Right column: order summary ── */}
        <div className={styles.summaryCol}>
          <h2 className={styles.summaryTitle}>Order Summary</h2>

          <div className={styles.summaryItems}>
            {cart.map((item) => (
              <div key={item.id} className={styles.summaryItem}>
                <div className={styles.summaryItemImg}>
                  <img src={item.img} alt={item.name} />
                  <span className={styles.summaryQtyBadge}>{item.qty}</span>
                </div>
                <div className={styles.summaryItemInfo}>
                  <p className={styles.summaryItemCategory}>{item.category}</p>
                  <p className={styles.summaryItemName}>{item.name}</p>
                  <div className={styles.summaryRating}>
                    <Stars rating={item.rating} />
                  </div>
                </div>
                <p className={styles.summaryItemPrice}>{formatPrice(item.price * item.qty)}</p>
              </div>
            ))}
          </div>

          {/* Promo */}
          <div className={styles.promoRow}>
            <input
              className={styles.promoInput}
              placeholder="Promo code"
            />
            <button className={styles.promoBtn}>Apply</button>
          </div>

          <div className={styles.summaryTotals}>
            <div className={styles.totalLine}>
              <span>Subtotal</span>
              <span>{formatPrice(subtotal)}</span>
            </div>
            <div className={styles.totalLine}>
              <span>Shipping</span>
              <span>{shippingCost === 0 ? 'Free' : formatPrice(shippingCost)}</span>
            </div>
            <div className={styles.totalLine}>
              <span>Estimated Tax (8%)</span>
              <span>{formatPrice(tax)}</span>
            </div>
            <div className={`${styles.totalLine} ${styles.totalLineFinal}`}>
              <span>Total</span>
              <span>{formatPrice(total)}</span>
            </div>
          </div>

          <div className={styles.guarantees}>
            {['Free returns within 30 days', 'Authenticity guaranteed', 'Secure checkout'].map((g) => (
              <div key={g} className={styles.guarantee}>
                <span className={styles.guaranteeIcon}>✦</span>
                <span>{g}</span>
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  )
}

/* ── Reusable field ── */
function Field({ label, value, onChange, type = 'text', placeholder, full }) {
  return (
    <div className={`${styles.field} ${full ? styles.fieldFull : ''}`}>
      <label className={styles.fieldLabel}>{label}</label>
      <input
        type={type}
        value={value}
        onChange={onChange}
        placeholder={placeholder || label}
        className={styles.fieldInput}
      />
    </div>
  )
}
