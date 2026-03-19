import { useEffect, useRef, useState } from 'react'

/**
 * Returns [ref, isInView].
 * Attach `ref` to any element; `isInView` becomes true once it enters the viewport.
 *
 * @param {Object} options
 * @param {string}  options.threshold  - 0–1, how much of element must be visible (default 0.15)
 * @param {boolean} options.once       - if true, stays true after first trigger (default true)
 */
export function useInView({ threshold = 0.15, once = true } = {}) {
  const ref = useRef(null)
  const [inView, setInView] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true)
          if (once) observer.disconnect()
        } else if (!once) {
          setInView(false)
        }
      },
      { threshold }
    )

    observer.observe(el)
    return () => observer.disconnect()
  }, [threshold, once])

  return [ref, inView]
}
