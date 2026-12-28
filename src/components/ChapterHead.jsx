import { useRef } from 'react'
import { motion, useInView, useReducedMotion } from 'framer-motion'
import { FlipReveal } from './AnimatedText'

// Shared chapter opener. A badge carrying the chapter number and a pulsing
// dot, a headline whose words flip up into place, and an accent rule that
// draws itself underneath — so every section opens the same way.
export default function ChapterHead({
  mark,
  eyebrow,
  title,
  accent,
  lede,
  id,
  align = 'left',
  className = '',
}) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, amount: 0.35 })
  const reduced = useReducedMotion()
  const centred = align === 'center'
  const titleWords = title.split(' ').length

  return (
    <div ref={ref} className={`${centred ? 'mx-auto max-w-3xl text-center' : 'max-w-3xl'} ${className}`}>
      <motion.div
        className={`flex items-center gap-3 ${centred ? 'justify-center' : ''}`}
        initial={reduced ? false : { opacity: 0, y: 10 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.5 }}
      >
        <span className="inline-flex items-center gap-2.5 rounded-full border border-white/12 bg-white/[0.04] py-1.5 pl-3 pr-4 backdrop-blur-sm">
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
          <span className="chapter-mark text-white/70">{mark}</span>
        </span>

        {eyebrow && (
          <span className="hidden text-[10.5px] font-semibold uppercase tracking-label text-faint sm:inline">
            {eyebrow}
          </span>
        )}
      </motion.div>

      <h2
        id={id}
        className="mt-6 display text-[2rem] leading-[1.08] sm:text-[2.8rem] lg:text-[3.3rem]"
      >
        <FlipReveal text={title} inView={inView} />
        {accent && (
          <span className="block text-violet">
            <FlipReveal text={accent} inView={inView} delay={titleWords * 0.06} />
          </span>
        )}
      </h2>

      {/* rule draws out from under the heading once the words have landed */}
      <motion.span
        aria-hidden="true"
        className={`mt-6 block h-px bg-gradient-to-r from-violet to-transparent ${
          centred ? 'mx-auto' : ''
        }`}
        initial={{ width: 0 }}
        animate={inView ? { width: '7rem' } : {}}
        transition={{
          duration: reduced ? 0 : 0.8,
          delay: reduced ? 0 : (titleWords + (accent ? accent.split(' ').length : 0)) * 0.06 + 0.2,
          ease: [0.16, 1, 0.3, 1],
        }}
      />

      {lede && (
        <motion.p
          className={`mt-6 text-[14.5px] font-light leading-relaxed text-muted sm:text-[15.5px] ${
            centred ? 'mx-auto' : ''
          } max-w-xl`}
          initial={reduced ? false : { opacity: 0, y: 16 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.35 }}
        >
          {lede}
        </motion.p>
      )}
    </div>
  )
}
