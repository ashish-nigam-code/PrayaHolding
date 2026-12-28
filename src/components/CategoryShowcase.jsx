import { useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { ArrowUpRight, Check, Minus, Plus } from 'lucide-react'
import { categories, companies } from '../data/groupData'
import ChapterHead from './ChapterHead'
import { Rise } from './AnimatedText'
import { scrollToSection } from '../lib/scroll'

const companiesIn = (id) => companies.filter((c) => c.categoryId === id)

const EASE = [0.16, 1, 0.3, 1]

export default function CategoryShowcase({ activeCategory, onSelect }) {
  const reduced = useReducedMotion()
  // Opening an industry is a click, not a hover. First one starts open so the
  // section shows what the interaction does.
  const [openId, setOpenId] = useState(categories[0].id)

  const toggle = (id) => setOpenId((current) => (current === id ? null : id))

  const filterTo = (id) => {
    onSelect(activeCategory === id ? null : id)
    if (activeCategory !== id) scrollToSection('portfolio')
  }

  return (
    <section
      id="categories"
      aria-labelledby="categories-heading"
      className="chapter overflow-hidden bg-void"
    >
      <div className="shell relative">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <ChapterHead
            id="categories-heading"
            mark="03 — Categories"
            eyebrow="What the group does"
            title="Six industries."
            accent="One governing group."
            lede="Six separate markets, six separate teams — all operating under Praya Holding’s capital, governance and standards. Open an industry to see who runs it."
          />
          {activeCategory && (
            <button
              type="button"
              onClick={() => onSelect(null)}
              className="self-start rounded-full border border-white/15 px-5 py-2.5 text-[10.5px] font-semibold uppercase tracking-label text-white/65 transition-colors hover:border-violet hover:text-white lg:self-auto"
            >
              Reset filter
            </button>
          )}
        </div>

        <ul className="mt-12 border-t border-white/10 lg:mt-14">
          {categories.map((category) => {
            const isOpen = openId === category.id
            const selected = activeCategory === category.id
            const inside = companiesIn(category.id)

            return (
              <li
                key={category.id}
                style={{ '--accent': category.accent }}
                className="relative border-b border-white/10"
              >
                {/* the industry's own colour bleeds in while it is open */}
                <span
                  aria-hidden="true"
                  className={`pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,var(--accent),transparent_60%)] transition-opacity duration-700 ${
                    isOpen ? 'opacity-[0.11]' : 'opacity-0'
                  }`}
                />

                <h3 className="relative">
                  <button
                    type="button"
                    onClick={() => toggle(category.id)}
                    aria-expanded={isOpen}
                    aria-controls={`cat-panel-${category.id}`}
                    className="group flex w-full items-center gap-4 py-6 pl-4 pr-1 text-left sm:gap-7 sm:pl-6 lg:py-7 lg:pl-8"
                  >
                    <span className="flex w-7 shrink-0 flex-col gap-1 sm:w-24">
                      <span
                        className={`chapter-mark transition-colors duration-300 ${
                          isOpen ? 'text-[var(--accent)]' : 'text-faint'
                        }`}
                      >
                        {category.number}
                      </span>
                      <span className="hidden text-[10px] font-semibold uppercase tracking-label text-white/35 sm:block">
                        {inside.length} {inside.length === 1 ? 'Company' : 'Companies'}
                      </span>
                    </span>

                    <span
                      className={`min-w-0 flex-1 display text-[1.3rem] leading-[1.1] transition-all duration-500 sm:text-[1.9rem] lg:text-[2.3rem] ${
                        isOpen
                          ? 'text-white lg:translate-x-2'
                          : 'text-white/55 group-hover:text-white/85'
                      }`}
                    >
                      {category.title}
                    </span>

                    {selected && (
                      <span className="hidden shrink-0 items-center gap-1.5 rounded-full bg-[var(--accent)] px-3 py-1 text-[9.5px] font-bold uppercase tracking-label text-void sm:inline-flex">
                        <Check size={10} strokeWidth={3.4} />
                        Filtering
                      </span>
                    )}

                    {/* plus / minus says plainly that this opens */}
                    <span
                      className={`grid h-10 w-10 shrink-0 place-items-center rounded-full border transition-all duration-500 ${
                        isOpen
                          ? 'rotate-180 border-[var(--accent)] bg-[var(--accent)] text-void'
                          : 'border-white/15 text-white/55 group-hover:border-white/40 group-hover:text-white'
                      }`}
                    >
                      {isOpen ? <Minus size={16} strokeWidth={2.6} /> : <Plus size={16} strokeWidth={2.6} />}
                    </span>
                  </button>
                </h3>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      key="panel"
                      id={`cat-panel-${category.id}`}
                      className="relative overflow-hidden"
                      initial={reduced ? { height: 'auto' } : { height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={reduced ? { height: 'auto' } : { height: 0, opacity: 0 }}
                      transition={{ duration: reduced ? 0 : 0.55, ease: EASE }}
                    >
                      <div className="grid gap-6 px-4 pb-9 sm:gap-8 sm:px-6 lg:grid-cols-[0.8fr_1.2fr] lg:gap-10 lg:pb-11 lg:pl-[9.75rem]">
                        {/* the visual, full brightness — one at a time */}
                        <motion.figure
                          className="relative overflow-hidden rounded-[20px] border border-white/10"
                          initial={reduced ? false : { opacity: 0, y: 16 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ duration: 0.5, delay: 0.1, ease: EASE }}
                        >
                          <div className="aspect-[16/10] sm:aspect-[16/9] lg:aspect-[4/3]">
                            <img
                              src={category.image}
                              alt=""
                              width={1400}
                              height={1054}
                              loading="lazy"
                              decoding="async"
                              className="h-full w-full object-cover"
                            />
                          </div>
                          <span
                            aria-hidden="true"
                            className="absolute inset-0 bg-[linear-gradient(to_top,var(--accent),transparent_65%)] opacity-40"
                          />
                        </motion.figure>

                        <div>
                          <motion.p
                            className="text-[14px] font-light leading-relaxed text-white/75 sm:text-[15px]"
                            initial={reduced ? false : { opacity: 0, y: 14 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5, delay: 0.16, ease: EASE }}
                          >
                            {category.description}
                          </motion.p>

                          {/* the payoff: which group companies run this industry */}
                          <motion.div
                            className="mt-7"
                            initial={reduced ? false : { opacity: 0, y: 14 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5, delay: 0.24, ease: EASE }}
                          >
                            <p className="flex items-center gap-3 text-[10px] font-semibold uppercase tracking-label text-white/40">
                              <span className="block h-px w-6 bg-[var(--accent)]" />
                              Run in the group by
                            </p>

                            <ul className="mt-4 flex flex-wrap gap-3">
                              {inside.map((company, i) => (
                                <motion.li
                                  key={company.id}
                                  initial={reduced ? false : { opacity: 0, y: 10 }}
                                  animate={{ opacity: 1, y: 0 }}
                                  transition={{ duration: 0.4, delay: 0.3 + i * 0.07 }}
                                  className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/[0.03] p-2.5 pr-5"
                                >
                                  <span className="grid h-11 w-20 shrink-0 place-items-center rounded-xl bg-mist px-2.5">
                                    <img
                                      src={company.logo}
                                      alt={`${company.name} logo`}
                                      width={560}
                                      height={229}
                                      loading="lazy"
                                      decoding="async"
                                      className="max-h-7 w-auto max-w-full object-contain"
                                    />
                                  </span>
                                  <span className="min-w-0">
                                    <span className="block text-[13px] font-medium text-white">
                                      {company.name}
                                    </span>
                                    <span className="mt-0.5 block text-[11px] font-light text-white/45">
                                      {company.url ? 'Operating company' : 'Group company'}
                                    </span>
                                  </span>
                                </motion.li>
                              ))}
                            </ul>

                            <button
                              type="button"
                              onClick={() => filterTo(category.id)}
                              className="group mt-7 inline-flex items-center gap-3 rounded-full border border-[var(--accent)] px-6 py-3 text-[12.5px] font-semibold text-[var(--accent)] transition-colors duration-300 hover:bg-[var(--accent)] hover:text-void"
                            >
                              {selected
                                ? 'Clear this filter'
                                : `Show ${inside.length === 1 ? 'this company' : 'these companies'} in the portfolio`}
                              <ArrowUpRight
                                size={15}
                                strokeWidth={2.4}
                                className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                              />
                            </button>
                          </motion.div>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </li>
            )
          })}
        </ul>

        <Rise delay={0.1}>
          <p className="mt-6 text-[11px] font-light text-white/35 lg:text-[12px]">
            <span className="font-semibold uppercase tracking-label text-faint">Tip</span>
            <span className="ml-3">Open an industry to read it and see the companies behind it.</span>
          </p>
        </Rise>
      </div>
    </section>
  )
}
