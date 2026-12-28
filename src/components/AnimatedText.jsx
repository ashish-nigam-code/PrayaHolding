import { motion, useReducedMotion } from 'framer-motion'

const EASE = [0.16, 1, 0.3, 1]

// Words lift out of a clipped line. Used for headings.
export function WordReveal({ text, className = '', delay = 0, step = 0.055, inView = true }) {
  const reduced = useReducedMotion()
  if (reduced) return <span className={className}>{text}</span>

  const animate = inView ? { y: '0%', opacity: 1 } : {}

  return (
    <span className={className} aria-label={text}>
      {text.split(' ').map((word, i) => (
        <span key={`${word}-${i}`} aria-hidden="true" className="inline-block overflow-hidden pb-[0.12em] align-bottom">
          <motion.span
            className="inline-block"
            initial={{ y: '110%', opacity: 0 }}
            animate={animate}
            transition={{ duration: 0.85, delay: delay + i * step, ease: EASE }}
          >
            {word}
            {' '}
          </motion.span>
        </span>
      ))}
    </span>
  )
}

// Characters fade up out of a blur. Used for short accent lines.
export function CharReveal({ text, className = '', delay = 0, step = 0.02, inView = true }) {
  const reduced = useReducedMotion()
  if (reduced) return <span className={className}>{text}</span>

  return (
    <span className={className} aria-label={text}>
      {text.split('').map((char, i) => (
        <motion.span
          key={`${char}-${i}`}
          aria-hidden="true"
          className="inline-block whitespace-pre"
          initial={{ opacity: 0, y: '0.4em', filter: 'blur(5px)' }}
          animate={inView ? { opacity: 1, y: 0, filter: 'blur(0px)' } : {}}
          transition={{ duration: 0.5, delay: delay + i * step, ease: EASE }}
        >
          {char}
        </motion.span>
      ))}
    </span>
  )
}

// Plain block that rises into place — paragraphs, buttons, panels.
export function Rise({ children, className = '', delay = 0, y = 22, as = 'div' }) {
  const reduced = useReducedMotion()
  const Tag = motion[as] || motion.div
  return (
    <Tag
      className={className}
      initial={reduced ? false : { opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 'some' }}
      transition={{ duration: 0.7, delay, ease: EASE }}
    >
      {children}
    </Tag>
  )
}

// Words flip up out of a clipped line on an X axis, so the heading reads as
// type turning into place rather than simply fading. Used for chapter titles.
export function FlipReveal({ text, className = '', delay = 0, step = 0.06, inView = true }) {
  const reduced = useReducedMotion()
  if (reduced) return <span className={className}>{text}</span>

  return (
    <span className={className} aria-label={text}>
      {text.split(' ').map((word, i) => (
        <span
          key={`${word}-${i}`}
          aria-hidden="true"
          className="inline-block overflow-hidden pb-[0.14em] align-bottom"
          style={{ perspective: 600 }}
        >
          <motion.span
            className="inline-block origin-bottom"
            initial={{ y: '100%', rotateX: -75, opacity: 0 }}
            animate={inView ? { y: '0%', rotateX: 0, opacity: 1 } : {}}
            transition={{ duration: 0.9, delay: delay + i * step, ease: EASE }}
          >
            {word}
            {' '}
          </motion.span>
        </span>
      ))}
    </span>
  )
}
