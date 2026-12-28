import { useEffect, useRef, useState } from 'react'

// Pins the footer behind the page so the content slides up off it on the way
// down. The spacer height it returns reserves the scroll room; it stays 0
// below lg, where a fixed full-height footer would fight the address bar.
export function useRevealFooter() {
  const ref = useRef(null)
  const [spacer, setSpacer] = useState(0)

  useEffect(() => {
    const el = ref.current
    if (!el) return

    const wide = window.matchMedia('(min-width: 1024px)')
    const measure = () => setSpacer(wide.matches ? el.offsetHeight : 0)

    measure()
    const observer = new ResizeObserver(measure)
    observer.observe(el)
    wide.addEventListener('change', measure)

    return () => {
      observer.disconnect()
      wide.removeEventListener('change', measure)
    }
  }, [])

  return { ref, spacer }
}
