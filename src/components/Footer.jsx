import { useState } from 'react'
import { Link } from 'react-router-dom'
import styles from './Footer.module.css'

const FOOTER_COLS = [
  {
    title: 'Collection',
    links: ['Fragrance', 'Leather Goods', 'Watches', 'Home & Living', 'Wellness'],
  },
  {
    title: 'Atelier',
    links: ['Our Story', 'Craftsmanship', 'Sustainability', 'Press', 'Careers'],
  },
  {
    title: 'Customer Care',
    links: ['Shipping & Returns', 'Care Instructions', 'Sizing Guide', 'Gift Wrapping', 'Contact Us'],
  },
]

const SOCIALS = ['ig', 'pt', 'tw', 'yt']

export function Footer() {
  const [email, setEmail] = useState('')
  const [subscribed, setSubscribed] = useState(false)

  const handleSubscribe = () => {
    if (email.trim()) setSubscribed(true)
  }

  return (
    <footer className={styles.footer}>
      {/* Newsletter */}
      <div className={styles.newsletter}>
        <div className={styles.newsletterInner}>
          <div className={styles.newsletterCopy}>
            <p className={styles.newsletterEyebrow}>Join the Atelier</p>
            <h3 className={styles.newsletterHeadline}>
              Early access, rare arrivals,<br />
              <em>and stories from the craft.</em>
            </h3>
          </div>
          <div className={styles.newsletterForm}>
            {subscribed ? (
              <p className={styles.subscribeSuccess}>✓ Welcome to the Atelier.</p>
            ) : (
              <div className={styles.inputRow}>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && handleSubscribe()}
                  placeholder="Your email address"
                  className={styles.emailInput}
                />
                <button className={styles.subscribeBtn} onClick={handleSubscribe}>
                  Subscribe
                </button>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Links */}
      <div className={styles.links}>
        <div className={styles.linksInner}>
          {/* Brand column */}
          <div className={styles.brandCol}>
            <Link to="/" className={styles.brandLogo}>Atelier</Link>
            <p className={styles.brandDesc}>
              Objects of enduring beauty, crafted with intention. For the considered life.
            </p>
            <div className={styles.socials}>
              {SOCIALS.map((s) => (
                <button key={s} className={styles.socialBtn}>{s}</button>
              ))}
            </div>
          </div>

          {/* Link columns */}
          {FOOTER_COLS.map((col) => (
            <div key={col.title} className={styles.linkCol}>
              <p className={styles.colTitle}>{col.title}</p>
              <ul className={styles.colLinks}>
                {col.links.map((l) => (
                  <li key={l}>
                    <button className={styles.colLink}>{l}</button>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom bar */}
      <div className={styles.bottom}>
        <div className={styles.bottomInner}>
          <p className={styles.copyright}>© 2026 Atelier. All rights reserved.</p>
          <div className={styles.legal}>
            {['Privacy Policy', 'Terms of Use', 'Cookie Settings'].map((l) => (
              <button key={l} className={styles.legalLink}>{l}</button>
            ))}
          </div>
        </div>
      </div>
    </footer>
  )
}
