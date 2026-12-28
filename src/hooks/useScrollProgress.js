import { useEffect, useState } from 'react'

// Returns 0–1 for how far the document has been scrolled, plus a flag for
// whether we've moved off the very top (used to condense the header).
export function useScrollProgress() {
  const [progress, setProgress] = useState(0)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    let frame = null

    const read = () => {
      frame = null
      const max = document.documentElement.scrollHeight - window.innerHeight
      const y = window.scrollY
      setProgress(max > 0 ? Math.min(y / max, 1) : 0)
      setScrolled(y > 24)
    }

    const onScroll = () => {
      if (frame === null) frame = requestAnimationFrame(read)
    }

    read()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      if (frame !== null) cancelAnimationFrame(frame)
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [])

  return { progress, scrolled }
}
