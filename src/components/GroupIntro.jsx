import { useRef, useState } from 'react'
import { AnimatePresence, motion, useInView, useReducedMotion } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import { group } from '../data/groupData'
import { FlipReveal, Rise } from './AnimatedText'

// The group's promise, told as three acts. Each line is a claim about how the
// holding company actually works, paraphrased from its own About copy — the
// section's job per the brief is to explain the parent-group role.
const ACTS = [
  {
    id: 'build',
    title: 'Building Businesses.',
    body: 'Praya Holding owns and funds a portfolio of independent operating companies. The group supplies the capital, governance and standards — each business runs itself.',
    note: 'The group owns. The companies operate.',
    image: '/media/dubai-marina.webp',
    alt: 'Dubai Marina skyline',
    accent: '#7B4DEB',
  },
  {
    id: 'people',
    title: 'Empowering People.',
    body: 'Every offering in the group is led by industry and domain specialists. We back operators who already know their market rather than flattening them into a single brand.',
    note: 'Specialists stay specialists.',
    image: '/media/cat-hr.webp',
    alt: 'Desk with documents and notes',
    accent: '#D8A848',
  },
  {
    id: 'value',
    title: 'Creating Value.',
    body: 'A client can come to one group for a wide range of requirements and be matched with the right expertise — across six industries and seven companies.',
    note: 'One relationship, the whole portfolio.',
    image: '/media/dubai-aerial.webp',
    alt: 'Aerial view of Dubai at night',
    accent: '#19A3BE',
  },
]

export default function GroupIntro({ onReadStory }) {
  const headRef = useRef(null)
  const inView = useInView(headRef, { once: true, amount: 0.4 })
  const reduced = useReducedMotion()
  const [active, setActive] = useState(0)
  const act = ACTS[active]

  return (
    <section id="group" aria-labelledby="group-heading" className="chapter overflow-hidden">
      <div className="shell">
        {/* ---- Opening claim ---- */}
        <div ref={headRef} className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr] lg:items-end">
          <div>
            <div className="flex items-center gap-3">
              <span className="inline-flex items-center gap-2.5 rounded-full border border-white/12 bg-white/[0.04] py-1.5 pl-3 pr-4">
                <span className="relative flex h-1.5 w-1.5">
                  {!reduced && (
                    <motion.span
                      className="absolute inset-0 rounded-full bg-violet"
                      animate={{ scale: [1, 2.6], opacity: [0.7, 0] }}
                      transition={{ duration: 2, repeat: Infinity, ease: 'easeOut' }}
                    />
                  )}
                  <span className="relative h-1.5 w-1.5 rounded-full bg-violet" />
                </span>
                <span className="chapter-mark text-white/70">01 — The Group</span>
              </span>
              <span className="hidden text-[10.5px] font-semibold uppercase tracking-label text-faint sm:inline">
                Who we are
              </span>
            </div>

            <h2
              id="group-heading"
              className="mt-6 display text-[1.9rem] leading-[1.08] sm:text-[2.6rem] lg:text-[3.1rem]"
            >
              <FlipReveal text="We don’t sell services." inView={inView} />
              <span className="block text-violet">
                <FlipReveal text="We build the businesses that do." inView={inView} delay={0.22} />
              </span>
            </h2>
          </div>

          <Rise delay={0.2}>
            <p className="max-w-md text-[14.5px] font-light leading-relaxed text-muted sm:text-[15.5px] lg:pb-2">
              {group.about}
            </p>
          </Rise>
        </div>

        {/* ---- Three acts: the promise, as a walkthrough ---- */}
        <div className="mt-14 grid gap-8 lg:mt-16 lg:grid-cols-[1.05fr_0.95fr] lg:gap-12">
          <ol className="order-2 lg:order-1">
            {ACTS.map((item, i) => {
              const isActive = i === active
              return (
                <motion.li
                  key={item.id}
                  style={{ '--accent': item.accent }}
                  className="border-t border-white/10 last:border-b"
                  initial={reduced ? false : { opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 'some' }}
                  transition={{ duration: 0.6, delay: i * 0.1, ease: [0.16, 1, 0.3, 1] }}
                >
                  <button
                    type="button"
                    onMouseEnter={() => setActive(i)}
                    onFocus={() => setActive(i)}
                    onClick={() => setActive(i)}
                    aria-expanded={isActive}
                    className="group w-full py-6 text-left lg:py-7"
                  >
                    <span className="flex items-baseline gap-5">
                      <span
                        className={`chapter-mark shrink-0 transition-colors duration-300 ${
                          isActive ? 'text-[var(--accent)]' : 'text-faint'
                        }`}
                      >
                        {String(i + 1).padStart(2, '0')}
                      </span>

                      <span className="min-w-0 flex-1">
                        <span
                          className={`block display text-[1.4rem] leading-tight transition-colors duration-300 sm:text-[1.9rem] ${
                            isActive ? 'text-white' : 'text-white/45 group-hover:text-white/75'
                          }`}
                        >
                          {item.title}
                        </span>

                        {/* body opens for the act you are on */}
                        <motion.span
                          className="block overflow-hidden"
                          initial={false}
                          animate={{
                            height: isActive ? 'auto' : 0,
                            opacity: isActive ? 1 : 0,
                          }}
                          transition={{ duration: reduced ? 0 : 0.45, ease: [0.16, 1, 0.3, 1] }}
                        >
                          <span className="block max-w-lg pt-4 text-[14px] font-light leading-relaxed text-muted">
                            {item.body}
                          </span>
                          <span className="mt-4 flex items-center gap-2.5 text-[10.5px] font-semibold uppercase tracking-label text-[var(--accent)]">
                            <span className="block h-px w-6 bg-[var(--accent)]" />
                            {item.note}
                          </span>
                        </motion.span>
                      </span>
                    </span>
                  </button>
                </motion.li>
              )
            })}

            <Rise delay={0.2}>
              <button
                type="button"
                onClick={onReadStory}
                className="group mt-9 inline-flex items-center gap-3 rounded-full border border-white/15 px-6 py-3.5 text-[13.5px] font-medium text-white transition-colors duration-300 hover:border-violet hover:bg-violet/15"
              >
                Read our story
                <ArrowUpRight
                  size={15}
                  strokeWidth={2.2}
                  className="text-violet transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                />
              </button>
            </Rise>
          </ol>

          {/* ---- Visual that answers whichever act you are reading ---- */}
          <div className="order-1 lg:order-2 lg:sticky lg:top-28 lg:self-start">
            <motion.div
              className="relative overflow-hidden rounded-[26px] border border-white/10"
              style={{ '--accent': act.accent }}
              initial={reduced ? false : { opacity: 0, scale: 0.97 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, amount: 'some' }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            >
              <div className="relative aspect-[4/3] overflow-hidden sm:aspect-[16/10] lg:aspect-[4/3]">
                <AnimatePresence initial={false}>
                  <motion.img
                    key={act.id}
                    src={act.image}
                    alt={act.alt}
                    width={1600}
                    height={1200}
                    loading="lazy"
                    decoding="async"
                    className="absolute inset-0 h-full w-full object-cover"
                    initial={reduced ? { opacity: 1 } : { opacity: 0, scale: 1.05 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: reduced ? 0 : 0.7, ease: [0.22, 0.61, 0.36, 1] }}
                  />
                </AnimatePresence>

                <span
                  aria-hidden="true"
                  className="absolute inset-0 bg-[linear-gradient(to_top,rgba(10,7,18,0.95)_0%,rgba(10,7,18,0.5)_38%,rgba(10,7,18,0.15)_70%)]"
                />
                <span
                  aria-hidden="true"
                  className="absolute inset-0 bg-[radial-gradient(80%_60%_at_15%_100%,var(--accent),transparent_70%)] opacity-25 transition-opacity duration-700"
                />

                {/* the act number, large, over the image */}
                <AnimatePresence mode="wait">
                  <motion.span
                    key={act.id}
                    className="absolute left-6 top-5 display-xl text-[3.4rem] leading-none text-white/15 lg:left-7 lg:top-6 lg:text-[4.2rem]"
                    initial={reduced ? false : { opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={reduced ? undefined : { opacity: 0, y: -12 }}
                    transition={{ duration: 0.4 }}
                  >
                    {String(active + 1).padStart(2, '0')}
                  </motion.span>
                </AnimatePresence>

                <div className="absolute inset-x-0 bottom-0 p-6 lg:p-7">
                  <AnimatePresence mode="wait">
                    <motion.p
                      key={act.id}
                      className="display text-[1.15rem] leading-snug text-white sm:text-[1.35rem]"
                      initial={reduced ? false : { opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={reduced ? undefined : { opacity: 0, y: -8 }}
                      transition={{ duration: 0.4 }}
                    >
                      {act.note}
                    </motion.p>
                  </AnimatePresence>

                  {/* which act of three you are on */}
                  <div className="mt-5 flex items-center gap-2">
                    {ACTS.map((a, i) => (
                      <span
                        key={a.id}
                        className={`block h-[3px] rounded-full transition-all duration-500 ${
                          i === active ? 'w-10 bg-[var(--accent)]' : 'w-4 bg-white/25'
                        }`}
                      />
                    ))}
                    <span className="ml-auto text-[10px] font-semibold tabular-nums tracking-label text-white/45">
                      {String(active + 1).padStart(2, '0')} / {String(ACTS.length).padStart(2, '0')}
                    </span>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* grounding facts, below the visual rather than floating over it */}
            <Rise delay={0.15}>
              <dl className="mt-4 grid grid-cols-2 gap-px overflow-hidden rounded-[20px] border border-white/10 bg-white/10">
                <div className="bg-ink px-5 py-4">
                  <dt className="text-[10px] font-semibold uppercase tracking-label text-faint">
                    Registered
                  </dt>
                  <dd className="mt-1.5 text-[13px] text-white">ADGM, Abu Dhabi</dd>
                </div>
                <div className="bg-ink px-5 py-4">
                  <dt className="text-[10px] font-semibold uppercase tracking-label text-faint">
                    Head office
                  </dt>
                  <dd className="mt-1.5 text-[13px] text-white">Dubai, UAE</dd>
                </div>
              </dl>
            </Rise>
          </div>
        </div>
      </div>
    </section>
  )
}
