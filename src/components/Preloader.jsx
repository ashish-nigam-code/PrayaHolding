import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'

const SEEN_KEY = 'praya:visited'

// Brief page-entry curtain: ~550ms, first visit of the session only, and
// skipped entirely for reduced-motion visitors.
export default function Preloader() {
  const [visible, setVisible] = useState(() => {
    if (typeof window === 'undefined') return false
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return false
    try {
      return sessionStorage.getItem(SEEN_KEY) !== '1'
    } catch {
      return true
    }
  })

  useEffect(() => {
    if (!visible) return
    try {
      sessionStorage.setItem(SEEN_KEY, '1')
    } catch {
      /* private mode — show it once and move on */
    }
    const t = setTimeout(() => setVisible(false), 550)
    return () => clearTimeout(t)
  }, [visible])

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          className="fixed inset-0 z-[80] grid place-items-center bg-ink"
          exit={{ opacity: 0 }}
          transition={{ duration: 0.45, ease: [0.22, 0.61, 0.36, 1] }}
        >
          <motion.img
            src="/logos/praya-holding-mark.webp"
            alt="Praya Holding"
            width={560}
            height={222}
            className="h-10 w-auto"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
          />
          <motion.span
            className="absolute bottom-0 left-0 h-px bg-violet"
            initial={{ width: '0%' }}
            animate={{ width: '100%' }}
            transition={{ duration: 0.55, ease: 'easeInOut' }}
          />
        </motion.div>
      )}
    </AnimatePresence>
  )
}
