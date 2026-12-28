import { useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { ArrowUpRight, Menu, X } from 'lucide-react'
import { navLinks } from '../data/groupData'
import { useScrollProgress } from '../hooks/useScrollProgress'
import { useActiveSection } from '../hooks/useActiveSection'
import { useLockBodyScroll } from '../hooks/useLockBodyScroll'
import { scrollToSection } from '../lib/scroll'

const sectionIds = navLinks.map((l) => l.id)

export default function Navbar({ onEnquire }) {
  const [menuOpen, setMenuOpen] = useState(false)
  const { progress, scrolled } = useScrollProgress()
  const active = useActiveSection(sectionIds)
  const reduced = useReducedMotion()

  useLockBodyScroll(menuOpen)

  const go = (id) => {
    setMenuOpen(false)
    setTimeout(() => scrollToSection(id), menuOpen ? 260 : 0)
  }

  const activeIndex = Math.max(sectionIds.indexOf(active), 0)

  return (
    <header className="pointer-events-none fixed inset-x-0 top-0 z-50">
      {/* A soft scrim instead of a hard border: the page stops reading through
          the logo once you scroll, with no line across the hero on load. */}
      <div
        aria-hidden="true"
        className={`absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-ink via-ink/85 to-transparent transition-opacity duration-500 ${
          scrolled ? 'opacity-100' : 'opacity-0'
        }`}
      />

      <div className="shell pointer-events-auto relative flex items-center justify-between gap-6 py-5">
        <a
          href="#overview"
          onClick={(e) => {
            e.preventDefault()
            window.scrollTo({ top: 0, behavior: reduced ? 'auto' : 'smooth' })
          }}
          aria-label="Praya Holding — home"
          className="shrink-0"
        >
          <img
            src="/logos/praya-holding-mark.webp"
            alt="Praya Holding"
            width={560}
            height={222}
            className={`w-auto transition-all duration-500 ${scrolled ? 'h-10' : 'h-12 sm:h-14'}`}
          />
        </a>

        {/* Floating nav capsule: it detaches from the page edge and only grows
            a surface once you start scrolling. */}
        <nav
          aria-label="Primary"
          className={`hidden rounded-full border px-2 py-2 transition-all duration-500 lg:block ${
            scrolled ? 'border-white/12 bg-ink/70 backdrop-blur-xl' : 'border-transparent bg-transparent'
          }`}
        >
          <ul className="flex items-center gap-1">
            {navLinks.map((link, i) => {
              const isActive = active === link.id
              return (
                <li key={link.id}>
                  <a
                    href={`#${link.id}`}
                    onClick={(e) => {
                      e.preventDefault()
                      go(link.id)
                    }}
                    className={`group relative flex items-center gap-2 rounded-full px-4 py-2 text-[13.5px] font-medium transition-colors duration-300 ${
                      isActive ? 'text-white' : 'text-white/70 hover:text-white'
                    }`}
                  >
                    {/* a dot that only the active item shows */}
                    <span
                      aria-hidden="true"
                      className={`h-1.5 w-1.5 shrink-0 rounded-full transition-all duration-300 ${
                        isActive ? 'scale-100 bg-violet' : 'scale-0 bg-white/40 group-hover:scale-100'
                      }`}
                    />
                    <span className="relative">
                      {link.label}
                      <span
                        aria-hidden="true"
                        className={`absolute -bottom-1 left-0 h-px bg-violet transition-all duration-300 ${
                          isActive ? 'w-0' : 'w-0 group-hover:w-full'
                        }`}
                      />
                    </span>
                  </a>
                </li>
              )
            })}
          </ul>
        </nav>

        <div className="flex items-center gap-3">
          {/* Chapter counter doubles as the scroll indicator on desktop. */}
          <div className="hidden items-center gap-3 lg:flex">
            <span className="chapter-mark text-white/60">
              {String(activeIndex + 1).padStart(2, '0')}
              <span className="text-white/25"> / {String(sectionIds.length).padStart(2, '0')}</span>
            </span>
            <span className="relative h-8 w-px overflow-hidden bg-white/15">
              <motion.span
                className="absolute inset-x-0 top-0 bg-violet"
                style={{ height: '100%', scaleY: progress, transformOrigin: 'top' }}
                aria-hidden="true"
              />
            </span>
          </div>

          <button
            type="button"
            onClick={onEnquire}
            className="group hidden items-center gap-2 rounded-full bg-mist px-5 py-2.5 text-[13.5px] font-semibold text-ink transition-colors duration-300 hover:bg-violet hover:text-white sm:inline-flex"
          >
            Enquire
            <ArrowUpRight
              size={15}
              strokeWidth={2.2}
              className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
            />
          </button>

          <button
            type="button"
            onClick={() => setMenuOpen(true)}
            aria-expanded={menuOpen}
            aria-controls="nav-overlay"
            aria-label="Open menu"
            className="grid h-11 w-11 place-items-center rounded-full border border-white/20 bg-ink/50 text-white backdrop-blur-xl transition-colors hover:border-violet lg:hidden"
          >
            <Menu size={18} strokeWidth={1.8} />
          </button>
        </div>
      </div>

      {/* Full-screen menu on small screens — an index, not a dropdown. */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            id="nav-overlay"
            className="pointer-events-auto fixed inset-0 z-50 flex flex-col bg-ink lg:hidden"
            initial={reduced ? { opacity: 0 } : { clipPath: 'inset(0 0 100% 0)' }}
            animate={reduced ? { opacity: 1 } : { clipPath: 'inset(0 0 0% 0)' }}
            exit={reduced ? { opacity: 0 } : { clipPath: 'inset(0 0 100% 0)' }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="shell flex items-center justify-between py-5">
              <img src="/logos/praya-holding-mark.webp" alt="Praya Holding" width={560} height={222} className="h-12 w-auto" />
              <button
                type="button"
                onClick={() => setMenuOpen(false)}
                aria-label="Close menu"
                className="grid h-11 w-11 place-items-center rounded-full border border-white/20 text-white"
              >
                <X size={18} strokeWidth={1.8} />
              </button>
            </div>

            <nav aria-label="Mobile" className="shell flex flex-1 flex-col justify-center">
              <ul>
                {navLinks.map((link, i) => (
                  <motion.li
                    key={link.id}
                    initial={reduced ? false : { opacity: 0, y: 24 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.12 + i * 0.06, duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                    className="border-b border-white/10"
                  >
                    <a
                      href={`#${link.id}`}
                      onClick={(e) => {
                        e.preventDefault()
                        go(link.id)
                      }}
                      className="flex items-baseline gap-4 py-4"
                    >
                      <span className="chapter-mark text-violet">{String(i + 1).padStart(2, '0')}</span>
                      <span className="display text-[1.9rem] leading-none text-white">{link.label}</span>
                    </a>
                  </motion.li>
                ))}
              </ul>

              <motion.button
                type="button"
                onClick={() => {
                  setMenuOpen(false)
                  onEnquire()
                }}
                initial={reduced ? false : { opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.12 + navLinks.length * 0.06, duration: 0.5 }}
                className="mt-10 w-full rounded-full bg-violet px-5 py-4 text-sm font-semibold text-white"
              >
                Enquire Now
              </motion.button>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
