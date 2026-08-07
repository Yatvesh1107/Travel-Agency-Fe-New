import { useEffect, useRef } from 'react'
import { useLocation } from 'react-router-dom'

const DURATION = 600

function easeOutCubic(t) {
  return 1 - Math.pow(1 - t, 3)
}

export default function ScrollToTop() {
  const { pathname } = useLocation()
  const rafRef = useRef(null)

  useEffect(() => {
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const startY = window.scrollY
    if (startY === 0) return

    if (reduceMotion) {
      window.scrollTo(0, 0)
      return
    }

    const startTime = performance.now()

    const step = (now) => {
      const elapsed = now - startTime
      const progress = Math.min(elapsed / DURATION, 1)
      window.scrollTo({ top: startY * (1 - easeOutCubic(progress)), behavior: 'instant' })
      if (progress < 1) {
        rafRef.current = requestAnimationFrame(step)
      }
    }

    rafRef.current = requestAnimationFrame(step)

    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current)
    }
  }, [pathname])

  return null
}
