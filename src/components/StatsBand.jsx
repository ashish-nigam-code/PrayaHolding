import { useEffect, useRef, useState } from 'react'
import { animate, motion, useInView, useReducedMotion } from 'framer-motion'
import { stats } from '../data/groupData'
import ChapterHead from './ChapterHead'

// Counts up to the real figure once the tile scrolls into view, keeping the
// two-digit padding so "07" never flashes as "7".
function Counter({ value, display, suffix, inView }) {
  const [n, setN] = useState(0)
  const reduced = useReducedMotion()
  const pad = display.length

  useEffect(() => {
    if (!inView) return
    if (reduced) {
      setN(value)
      return
    }
    const controls = animate(0, value, {
      duration: 1.5,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: (v) => setN(Math.round(v)),
    })
    return () => controls.stop()
  }, [inView, value, reduced])

  return (
    <span className="tabular-nums">
      {String(n).padStart(pad, '0')}
      <span className="text-violet">{suffix}</span>
    </span>
  )
}

function StatTile({ stat, index }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, amount: 0.5 })
  const reduced = useReducedMotion()

  return (
    <motion.li
      ref={ref}
      style={{ '--accent': stat.accent }}
      className="group relative overflow-hidden bg-void p-8 transition-colors duration-500 hover:bg-surface lg:p-10"
      initial={reduced ? false : { opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 'some' }}
      transition={{ duration: 0.6, delay: index * 0.08, ease: [0.22, 0.61, 0.36, 1] }}
    >
      {/* the tile's own colour, washed in on hover */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(85%_70%_at_50%_100%,var(--accent),transparent_72%)] opacity-0 transition-opacity duration-500 group-hover:opacity-[0.16]"
      />

      <span className="relative block display-xl text-[3.4rem] leading-[0.85] text-white sm:text-[4.2rem] lg:text-[4.8rem]">
        <Counter value={stat.value} display={stat.display} suffix={stat.suffix} inView={inView} />
      </span>

      {/* rule fills in behind the number as the count lands */}
      <span className="relative mt-7 block h-px w-full bg-white/10">
        <motion.span
          className="block h-full bg-[var(--accent)]"
          initial={{ width: '0%' }}
          animate={inView ? { width: '100%' } : undefined}
          transition={{ duration: reduced ? 0 : 1.5, ease: [0.16, 1, 0.3, 1] }}
        />
      </span>

      <span className="relative mt-5 block text-[12px] font-semibold uppercase tracking-label text-white">
        {stat.label}
      </span>
      <span className="relative mt-2 block text-sm leading-relaxed text-muted">{stat.detail}</span>
    </motion.li>
  )
}

export default function StatsBand() {
  const reduced = useReducedMotion()

  return (
    <section
      aria-labelledby="stats-heading"
      className="chapter overflow-hidden border-y border-line bg-void"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(55%_60%_at_80%_0%,rgba(123,77,235,0.16),transparent_70%)]"
      />

      <div className="shell relative">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <ChapterHead
            id="stats-heading"
            mark="02 — In Numbers"
            eyebrow="The group, measured"
            title="One structure."
            accent="Counted in businesses."
          />
          <p className="max-w-xs text-[14.5px] leading-relaxed text-muted lg:pb-2">
            Every figure here describes how the group is built. None of them is a performance claim.
          </p>
        </div>

        <motion.ul
          className="mt-14 grid gap-px overflow-hidden rounded-[28px] border border-line bg-line sm:grid-cols-2 lg:grid-cols-4"
          initial={reduced ? false : { opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, amount: 'some' }}
          transition={{ duration: 0.5 }}
        >
          {stats.map((stat, i) => (
            <StatTile key={stat.label} stat={stat} index={i} />
          ))}
        </motion.ul>
      </div>
    </section>
  )
}
