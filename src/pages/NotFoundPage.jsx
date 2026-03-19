import { useNavigate } from 'react-router-dom'
import styles from './NotFoundPage.module.css'

export function NotFoundPage() {
  const navigate = useNavigate()

  return (
    <div className={styles.page}>
      <div className={styles.inner}>
        <p className={styles.code}>404</p>
        <h1 className={styles.title}>Page Not Found</h1>
        <p className={styles.sub}>
          The piece you're looking for has moved, or perhaps it never existed.
        </p>
        <div className={styles.actions}>
          <button className={styles.primaryBtn} onClick={() => navigate('/')}>
            Return Home
          </button>
          <button className={styles.secondaryBtn} onClick={() => navigate('/catalog')}>
            Browse Collection →
          </button>
        </div>
        <div className={styles.deco} aria-hidden>◇</div>
      </div>
    </div>
  )
}
