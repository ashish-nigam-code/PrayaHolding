import { useEffect, useRef } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { X } from 'lucide-react'
import { useLockBodyScroll } from '../hooks/useLockBodyScroll'

const FOCUSABLE =
  'a[href], button:not([disabled]), input, textarea, select, [tabindex]:not([tabindex="-1"])'

// Shared shell for the story drawer and the inquiry modal: backdrop, Esc to
// close, focus moved in on open and returned to the trigger on close.
export default function Overlay({ open, onClose, title, children, side = 'right' }) {
  const panelRef = useRef(null)
  const triggerRef = useRef(null)
  const reduced = useReducedMotion()

  useLockBodyScroll(open)

  useEffect(() => {
    if (!open) {
      triggerRef.current?.focus?.()
      return
    }

    triggerRef.current = document.activeElement
    const panel = panelRef.current
    panel?.querySelector(FOCUSABLE)?.focus()

    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        onClose()
        return
      }
      if (e.key !== 'Tab' || !panel) return

      const items = Array.from(panel.querySelectorAll(FOCUSABLE))
      if (!items.length) return
      const first = items[0]
      const last = items[items.length - 1]

      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault()
        last.focus()
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault()
        first.focus()
      }
    }

    document.addEventListener('keydown', onKeyDown)
    return () => document.removeEventListener('keydown', onKeyDown)
  }, [open, onClose])

  const isDrawer = side === 'right'
  const hidden = reduced
    ? { opacity: 0 }
    : isDrawer
      ? { x: '100%' }
      : { opacity: 0, y: 24, scale: 0.98 }
  const shown = reduced ? { opacity: 1 } : isDrawer ? { x: 0 } : { opacity: 1, y: 0, scale: 1 }

  return (
    <AnimatePresence>
      {open && (
        <div
          className={`fixed inset-0 z-[60] ${
            isDrawer ? '' : 'flex items-center justify-center p-4 sm:p-6'
          }`}
        >
          <motion.div
            className="absolute inset-0 bg-void/80 backdrop-blur-md"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            onClick={onClose}
          />

          <motion.div
            ref={panelRef}
            role="dialog"
            aria-modal="true"
            aria-label={title}
            // Centring is done by the flex parent, not a translate class —
            // Framer's inline transform would otherwise overwrite it.
            className={
              isDrawer
                ? 'absolute inset-y-0 right-0 flex w-full max-w-xl flex-col border-l border-line bg-ink shadow-2xl'
                : 'relative flex max-h-[88vh] w-full max-w-lg flex-col rounded-3xl border border-line bg-ink shadow-2xl'
            }
            initial={hidden}
            animate={shown}
            exit={hidden}
            transition={{ duration: 0.42, ease: [0.22, 0.61, 0.36, 1] }}
          >
            <div className="flex items-center justify-between border-b border-line px-6 py-5 sm:px-8">
              <p className="eyebrow">{title}</p>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close"
                className="grid h-9 w-9 place-items-center rounded-full border border-line text-muted transition-colors hover:border-violet hover:text-mist"
              >
                <X size={16} strokeWidth={1.6} />
              </button>
            </div>

            <div className="overflow-y-auto px-6 py-7 sm:px-8">{children}</div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  )
}
