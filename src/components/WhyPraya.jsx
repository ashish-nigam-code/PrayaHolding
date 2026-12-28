import { useRef } from 'react'
import { motion, useInView, useReducedMotion } from 'framer-motion'
import { differentiators, group } from '../data/groupData'
import ChapterHead from './ChapterHead'

const EASE = [0.16, 1, 0.3, 1]

// 01 anchors the grid as a wide image tile — it is the UAE Advantage, so the
// Dubai plate belongs to it rather than being decoration.
const SPANS = [
  'sm:col-span-2 lg:col-span-2 lg:row-span-2',
  'lg:col-span-1',
  'lg:col-span-1',
  'lg:col-span-1',
  'lg:col-span-1',
]

function Tile({ item, index }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, amount: 0.35 })
  const reduced = useReducedMotion()
  const featured = index === 0

  return (
    <motion.li
      ref={ref}
      className={`${SPANS[index]} group relative overflow-hidden rounded-[22px] border border-white/10 ${
        featured ? 'min-h-[20rem] lg:min-h-0' : 'bg-surface/50'
      }`}
      initial={reduced ? false : { opacity: 0, y: 26 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.7, delay: index * 0.07, ease: EASE }}
    >
      {featured && (
        <>
          <img
            src="/media/dubai-aerial.webp"
            alt=""
            width={1600}
            height={1600}
            loading="lazy"
            decoding="async"
            className="absolute inset-0 h-full w-full object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-105"
          />
          <span
            aria-hidden="true"
            className="absolute inset-0 bg-[linear-gradient(to_top,rgba(10,7,18,0.96)_0%,rgba(10,7,18,0.72)_42%,rgba(10,7,18,0.3)_100%)]"
          />
          <span
            aria-hidden="true"
            className="absolute inset-0 bg-[radial-gradient(70%_55%_at_18%_100%,rgba(123,77,235,0.5),transparent_70%)]"
          />
        </>
      )}

      {!featured && (
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(90%_70%_at_50%_0%,rgba(123,77,235,0.55),transparent_72%)] opacity-0 transition-opacity duration-500 group-hover:opacity-[0.16]"
        />
      )}

      {/* oversized ghost numeral */}
      <span
        aria-hidden="true"
        className={`pointer-events-none absolute display-xl leading-none text-white/[0.055] transition-all duration-700 group-hover:text-white/[0.09] ${
          featured ? 'right-5 top-2 text-[7rem] lg:text-[9rem]' : 'right-4 top-0 text-[5.5rem]'
        }`}
      >
        {item.number}
      </span>

      <div
        className={`relative flex h-full flex-col justify-end p-6 lg:p-7 ${
          featured ? 'min-h-[20rem] lg:min-h-[26rem]' : 'min-h-[13.5rem]'
        }`}
      >
        <span className="chapter-mark text-violet">{item.number}</span>

        <h3
          className={`mt-3 display leading-tight text-white ${
            featured ? 'text-[1.7rem] sm:text-[2.1rem]' : 'text-[1.25rem]'
          }`}
        >
          {item.title}
        </h3>

        <p
          className={`mt-3 font-light leading-relaxed text-white/60 ${
            featured ? 'max-w-md text-[14px] sm:text-[15px]' : 'text-[13px]'
          }`}
        >
          {item.body}
        </p>

        {/* rule draws out as the tile lands */}
        <motion.span
          aria-hidden="true"
          className="mt-5 block h-px bg-gradient-to-r from-violet to-transparent"
          initial={{ width: 0 }}
          animate={inView ? { width: featured ? '8rem' : '4rem' } : {}}
          transition={{ duration: reduced ? 0 : 0.8, delay: 0.3 + index * 0.07, ease: EASE }}
        />
      </div>
    </motion.li>
  )
}

export default function WhyPraya() {
  return (
    <section
      id="why-praya"
      aria-labelledby="why-heading"
      className="chapter overflow-hidden border-y border-line bg-void"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(55%_45%_at_85%_8%,rgba(123,77,235,0.14),transparent_70%)]"
      />

      <div className="shell relative">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <ChapterHead
            id="why-heading"
            mark="05 — Why Praya"
            eyebrow="What holds it together"
            title="Five standards every"
            accent="company is held to."
          />
          <p className="max-w-sm text-[14px] font-light leading-relaxed text-muted lg:pb-2">
            {group.whyIntro}
          </p>
        </div>

        <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:mt-14 lg:grid-cols-4">
          {differentiators.map((item, i) => (
            <Tile key={item.number} item={item} index={i} />
          ))}
        </ul>
      </div>
    </section>
  )
}
