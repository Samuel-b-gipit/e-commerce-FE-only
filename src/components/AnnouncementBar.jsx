import { useState, useEffect } from 'react'
import { ANNOUNCEMENTS } from '../data/products'
import styles from './AnnouncementBar.module.css'

export function AnnouncementBar() {
  const [idx, setIdx] = useState(0)
  const [visible, setVisible] = useState(true)

  useEffect(() => {
    const interval = setInterval(() => {
      setVisible(false)
      setTimeout(() => {
        setIdx((i) => (i + 1) % ANNOUNCEMENTS.length)
        setVisible(true)
      }, 300)
    }, 3800)
    return () => clearInterval(interval)
  }, [])

  return (
    <div className={styles.bar}>
      <span className={`${styles.text} ${visible ? styles.visible : styles.hidden}`}>
        {ANNOUNCEMENTS[idx]}
      </span>
    </div>
  )
}
