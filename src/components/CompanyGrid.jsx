import { useMemo } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { ArrowUpRight, X } from 'lucide-react'
import { categories, companies } from '../data/groupData'
import ChapterHead from './ChapterHead'

const categoryName = (id) => categories.find((c) => c.id === id)?.title ?? ''

const EASE = [0.16, 1, 0.3, 1]

export default function CompanyGrid({ activeCategory, onSelect, onEnquire }) {
  const reduced = useReducedMotion()

  const visible = useMemo(
    () => (activeCategory ? companies.filter((c) => c.categoryId === activeCategory) : companies),
    [activeCategory]
  )

  return (
    <section id="portfolio" aria-labelledby="portfolio-heading" className="chapter">
      <div className="shell">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <ChapterHead
            id="portfolio-heading"
            mark="04 — Portfolio"
            eyebrow="Our businesses"
            title="Seven companies."
            accent="One parent group."
            lede="Each company operates independently in its own market, wholly within Praya Holding."
          />

          <div className="flex items-center gap-4">
            <span className="text-[10.5px] font-semibold uppercase tracking-label text-faint">
              {activeCategory
                ? `${visible.length} of ${companies.length} — ${categoryName(activeCategory)}`
                : `All ${companies.length}`}
            </span>
            <AnimatePresence>
              {activeCategory && (
                <motion.button
                  type="button"
                  onClick={() => onSelect(null)}
                  initial={reduced ? false : { opacity: 0, x: 8 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 8 }}
                  transition={{ duration: 0.25 }}
                  className="inline-flex items-center gap-1.5 rounded-full border border-white/15 px-4 py-1.5 text-[10.5px] font-semibold uppercase tracking-label text-white/65 transition-colors hover:border-violet hover:text-white"
                >
                  <X size={11} strokeWidth={2.6} />
                  Reset
                </motion.button>
              )}
            </AnimatePresence>
          </div>
        </div>

        <motion.ul
          layout
          className="mt-12 grid gap-px overflow-hidden rounded-[22px] border border-line bg-line sm:grid-cols-2 lg:mt-14 lg:grid-cols-4"
        >
          {/* The parent sits in the grid with its companies, inverted, so the
              ownership reads without a caption explaining it. */}
          <motion.li layout className="relative bg-violet-deep">
            <div className="flex h-full min-h-[15rem] flex-col p-6 lg:min-h-[16.5rem] lg:p-7">
              <div className="flex flex-1 items-center justify-center py-4">
                <img
                  src="/logos/praya-holding-mark.webp"
                  alt="Praya Holding"
                  width={560}
                  height={222}
                  className="max-h-14 w-auto max-w-[78%] object-contain"
                />
              </div>
              <div>
                <p className="text-[13.5px] font-semibold text-white">Praya Holding</p>
                <p className="mt-1 text-[12px] font-light text-white/65">The parent group</p>
              </div>
            </div>
          </motion.li>

          <AnimatePresence mode="popLayout">
            {visible.map((company, i) => {
              const Tag = company.url ? motion.a : motion.button

              return (
                <motion.li
                  key={company.id}
                  layout
                  style={{ '--accent': company.accent }}
                  initial={reduced ? false : { opacity: 0, y: 22 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={reduced ? { opacity: 0 } : { opacity: 0, y: -14 }}
                  transition={{ duration: 0.5, delay: reduced ? 0 : i * 0.06, ease: EASE }}
                  className="relative bg-mist"
                >
                  <Tag
                    {...(company.url
                      ? { href: company.url, target: '_blank', rel: 'noopener noreferrer' }
                      : { type: 'button', onClick: onEnquire })}
                    className="group relative flex h-full min-h-[15rem] w-full flex-col overflow-hidden p-6 text-left lg:min-h-[16.5rem] lg:p-7"
                  >
                    {/* the company's own colour draws across the top edge */}
                    <span
                      aria-hidden="true"
                      className="absolute inset-x-0 top-0 h-[3px] origin-left scale-x-0 bg-[var(--accent)] transition-transform duration-500 ease-out group-hover:scale-x-100 group-focus-visible:scale-x-100"
                    />
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 bg-[radial-gradient(85%_60%_at_50%_0%,var(--accent),transparent_70%)] opacity-0 transition-opacity duration-500 group-hover:opacity-[0.1] group-focus-visible:opacity-[0.1]"
                    />

                    <span className="relative flex flex-1 items-center justify-center py-4">
                      <img
                        src={company.logo}
                        alt={`${company.name} logo`}
                        width={560}
                        height={229}
                        loading="lazy"
                        decoding="async"
                        className="max-h-14 w-auto max-w-[82%] object-contain transition-transform duration-500 ease-out group-hover:scale-[1.06]"
                      />
                    </span>

                    <span className="relative block">
                      <span className="block text-[13.5px] font-semibold text-ink">
                        {company.name}
                      </span>
                      <span className="mt-1 block text-[12px] font-light leading-relaxed text-ink/55">
                        {company.tagline}
                      </span>

                      <span className="mt-3.5 inline-flex items-center gap-1.5 text-[11.5px] font-medium text-ink/70 transition-colors duration-300 group-hover:text-[var(--accent)]">
                        <span className="border-b border-ink/25 pb-0.5 transition-colors duration-300 group-hover:border-[var(--accent)]">
                          {company.url ? 'Visit website' : 'Contact the group'}
                        </span>
                        <ArrowUpRight
                          size={13}
                          strokeWidth={2.4}
                          className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                        />
                      </span>
                    </span>
                  </Tag>
                </motion.li>
              )
            })}
          </AnimatePresence>
        </motion.ul>
      </div>
    </section>
  )
}
