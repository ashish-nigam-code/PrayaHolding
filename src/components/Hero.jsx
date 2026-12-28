import { useCallback, useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion, useScroll, useTransform } from 'framer-motion'
import { ArrowDown, ChevronLeft, ChevronRight, Pause, Play } from 'lucide-react'
import { group, heroSlides } from '../data/groupData'
import { CharReveal } from './AnimatedText'
import { scrollToSection } from '../lib/scroll'

const SLIDE_MS = 6500

export default function Hero() {
  const ref = useRef(null)
  const reduced = useReducedMotion()
  const [index, setIndex] = useState(0)
  const [paused, setPaused] = useState(false)

  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const mediaScale = useTransform(scrollYProgress, [0, 1], [1.04, 1.14])
  const copyY = useTransform(scrollYProgress, [0, 1], ['0%', '22%'])
  const copyFade = useTransform(scrollYProgress, [0, 0.7], [1, 0])

  const go = useCallback((next) => {
    setIndex(((next % heroSlides.length) + heroSlides.length) % heroSlides.length)
  }, [])

  useEffect(() => {
    if (reduced || paused) return
    const t = setTimeout(() => go(index + 1), SLIDE_MS)
    return () => clearTimeout(t)
  }, [index, paused, reduced, go])

  const slide = heroSlides[index]

  return (
    <section
      id="overview"
      ref={ref}
      aria-label="Praya Holding introduction"
      aria-roledescription="carousel"
      className="relative isolate flex h-[100svh] min-h-[600px] flex-col justify-center overflow-hidden pt-[88px] sm:pt-24"
    >
      <motion.div
        className="absolute inset-0 -z-10"
        style={reduced ? undefined : { scale: mediaScale }}
        aria-hidden="true"
      >
        <AnimatePresence initial={false}>
          <motion.img
            key={slide.id}
            src={slide.image}
            alt=""
            className="absolute inset-0 h-full w-full object-cover"
            initial={reduced ? { opacity: 1 } : { opacity: 0, scale: 1.06 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: reduced ? 0 : 1.2, ease: [0.22, 0.61, 0.36, 1] }}
          />
        </AnimatePresence>

        <div className="absolute inset-0 bg-ink/45" />
        <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(7,5,13,0.9)_0%,rgba(7,5,13,0.74)_34%,rgba(7,5,13,0.4)_60%,transparent_86%)]" />
        <div className="absolute inset-0 bg-[linear-gradient(to_top,#0E0A18_0%,rgba(14,10,24,0.86)_15%,rgba(14,10,24,0.48)_45%,rgba(14,10,24,0.4)_72%,rgba(14,10,24,0.64)_100%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(80%_70%_at_8%_75%,rgba(85,45,177,0.4),transparent_68%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(130%_100%_at_50%_50%,transparent_34%,rgba(7,5,13,0.7)_100%)]" />
      </motion.div>

      <motion.div
        className="shell relative w-full lg:pr-24 xl:pr-28"
        style={reduced ? undefined : { y: copyY, opacity: copyFade }}
      >
        <div className="max-w-3xl">
          {/* On small screens the kicker stays above the headline; from lg it
              moves to the vertical rail on the right. */}
          <AnimatePresence mode="wait">
            <motion.p
              key={slide.kicker}
              className="eyebrow lg:hidden"
              initial={reduced ? false : { opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              exit={reduced ? undefined : { opacity: 0, x: 10 }}
              transition={{ duration: 0.45 }}
            >
              {slide.kicker}
            </motion.p>
          </AnimatePresence>

          <h1 className="mt-7 display-hero text-[2.2rem] sm:text-[3.2rem] lg:text-[4.4rem] lg:mt-0">
            {group.headline.map((line, i) => (
              <span key={line} className="block overflow-hidden pb-[0.09em]">
                <motion.span
                  className={`block ${i === 0 ? 'line-a text-white/90' : 'line-b text-white'}`}
                  initial={reduced ? false : { y: '112%' }}
                  animate={{ y: 0 }}
                  transition={{ duration: 1, delay: 0.2 + i * 0.12, ease: [0.16, 1, 0.3, 1] }}
                  style={{ textShadow: '0 2px 30px rgba(7,5,13,0.6)' }}
                >
                  {line}
                </motion.span>
              </span>
            ))}
          </h1>

          <div className="mt-8 min-h-[136px] sm:min-h-[116px]">
            <AnimatePresence mode="wait">
              <motion.div
                key={slide.id}
                initial={reduced ? false : { opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={reduced ? undefined : { opacity: 0, y: -10 }}
                transition={{ duration: 0.35 }}
              >
                <CharReveal
                  text={slide.focus}
                  className="block display text-[1.15rem] leading-snug text-white sm:text-[1.5rem]"
                />
                <motion.p
                  className="mt-3 max-w-xl text-[14.5px] font-light leading-relaxed text-white/70 sm:text-[15.5px]"
                  initial={reduced ? false : { opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.25 }}
                >
                  {slide.copy}
                </motion.p>
              </motion.div>
            </AnimatePresence>
          </div>

          <motion.div
            className="mt-8 flex flex-wrap items-center gap-6"
            initial={reduced ? false : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.7 }}
          >
            <button
              type="button"
              onClick={() => scrollToSection('categories')}
              className="group inline-flex items-center gap-3 rounded-full bg-mist px-7 py-3.5 text-[13.5px] font-semibold text-ink transition-colors duration-300 hover:bg-violet hover:text-white"
            >
              Explore Our Businesses
              <ArrowDown size={15} strokeWidth={2.2} className="transition-transform duration-300 group-hover:translate-y-0.5" />
            </button>
            <button
              type="button"
              onClick={() => scrollToSection('portfolio')}
              className="text-[13.5px] font-medium text-white/80 underline decoration-white/25 underline-offset-[7px] transition-colors hover:text-white hover:decoration-violet"
            >
              See the companies
            </button>
          </motion.div>
        </div>
      </motion.div>

      {/* The slide's kicker, set vertically up the right edge — a running
          margin note rather than a label stacked on the headline. */}
      <div className="pointer-events-none absolute right-0 top-1/2 hidden -translate-y-1/2 flex-col items-center gap-5 pr-6 lg:flex xl:pr-10">
        <span aria-hidden="true" className="h-20 w-px bg-gradient-to-b from-transparent to-violet/70" />

        <span className="relative flex h-56 items-center justify-center">
          <AnimatePresence mode="wait">
            <motion.span
              key={slide.kicker}
              className="absolute whitespace-nowrap text-[11px] font-semibold uppercase tracking-[0.42em] text-white/75 [writing-mode:vertical-rl]"
              initial={reduced ? false : { opacity: 0, y: -18, filter: 'blur(5px)' }}
              animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
              exit={reduced ? undefined : { opacity: 0, y: 18, filter: 'blur(5px)' }}
              transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
            >
              {slide.kicker}
            </motion.span>
          </AnimatePresence>
        </span>

        <span aria-hidden="true" className="h-20 w-px bg-gradient-to-t from-transparent to-violet/70" />

        <span className="chapter-mark rotate-90 text-white/35">
          {String(index + 1).padStart(2, '0')}
        </span>
      </div>

      {/* Slider navigation, bottom-right: a progress ring wrapped around the
          slide counter. */}
      <div className="absolute bottom-7 right-5 z-10 sm:right-8 lg:bottom-10 lg:right-12">
        <SliderControls
          index={index}
          paused={paused}
          reduced={reduced}
          onGo={go}
          onTogglePause={() => setPaused((p) => !p)}
        />
      </div>
    </section>
  )
}

const R = 21
const C = 2 * Math.PI * R

function SliderControls({ index, paused, reduced, onGo, onTogglePause }) {
  const btn =
    'grid h-10 w-10 place-items-center rounded-full border border-white/20 bg-ink/40 text-white/90 backdrop-blur-md transition-colors hover:border-violet hover:bg-violet/30 hover:text-white'

  return (
    <div className="flex items-center gap-3 sm:gap-4">
      <button type="button" onClick={() => onGo(index - 1)} aria-label="Previous slide" className={btn}>
        <ChevronLeft size={16} strokeWidth={2.2} />
      </button>

      {/* counter ring — the stroke sweeps for the slide's lifetime */}
      <button
        type="button"
        onClick={onTogglePause}
        aria-label={paused ? 'Resume slideshow' : 'Pause slideshow'}
        className="group relative grid h-12 w-12 place-items-center"
      >
        <svg viewBox="0 0 48 48" className="absolute inset-0 h-full w-full -rotate-90">
          <circle cx="24" cy="24" r={R} fill="none" stroke="rgba(255,255,255,0.18)" strokeWidth="2" />
          <motion.circle
            key={index}
            cx="24"
            cy="24"
            r={R}
            fill="none"
            stroke="#7B4DEB"
            strokeWidth="2"
            strokeLinecap="round"
            strokeDasharray={C}
            initial={{ strokeDashoffset: reduced || paused ? 0 : C }}
            animate={{ strokeDashoffset: 0 }}
            transition={{ duration: reduced || paused ? 0 : SLIDE_MS / 1000, ease: 'linear' }}
          />
        </svg>
        <span className="relative text-[11px] font-semibold tabular-nums text-white opacity-100 transition-opacity duration-200 group-hover:opacity-0">
          {String(index + 1).padStart(2, '0')}
        </span>
        {!reduced && (
          <span className="absolute inset-0 grid place-items-center text-white opacity-0 transition-opacity duration-200 group-hover:opacity-100">
            {paused ? <Play size={13} strokeWidth={2.4} /> : <Pause size={13} strokeWidth={2.4} />}
          </span>
        )}
      </button>

      <button type="button" onClick={() => onGo(index + 1)} aria-label="Next slide" className={btn}>
        <ChevronRight size={16} strokeWidth={2.2} />
      </button>
    </div>
  )
}
