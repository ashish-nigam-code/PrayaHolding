import { useEffect, useRef, useState } from 'react'
import { animate, motion, useInView, useReducedMotion } from 'framer-motion'
import { ArrowUpRight, MapPin } from 'lucide-react'
import { headquarters } from '../data/groupData'
import ChapterHead from './ChapterHead'

function Coordinate({ value, suffix, inView }) {
  const [display, setDisplay] = useState(0)
  const reduced = useReducedMotion()

  useEffect(() => {
    if (!inView) return
    if (reduced) {
      setDisplay(value)
      return
    }
    const controls = animate(0, value, {
      duration: 1.4,
      ease: [0.22, 0.61, 0.36, 1],
      onUpdate: setDisplay,
    })
    return () => controls.stop()
  }, [inView, value, reduced])

  return (
    <span className="display-xl text-[1.9rem] tabular-nums sm:text-[2.3rem]">
      {display.toFixed(4)}
      <span className="text-violet">{suffix}</span>
    </span>
  )
}

export default function Headquarters() {
  const ref = useRef(null)
  const videoRef = useRef(null)
  const reduced = useReducedMotion()
  const inView = useInView(ref, { once: true, amount: 0.3 })

  useEffect(() => {
    if (reduced || !inView) return
    videoRef.current?.play().catch(() => {})
  }, [inView, reduced])

  return (
    <section id="headquarters" ref={ref} aria-labelledby="hq-heading" className="chapter">
      <div className="shell">
        <div className="grid gap-14 lg:grid-cols-[0.95fr_1.05fr] lg:items-center lg:gap-20">
          <div>
            <ChapterHead
              id="hq-heading"
              mark="06 — Headquarters"
              eyebrow="Our head office"
              title="Headquartered in Dubai,"
              accent="United Arab Emirates."
            />

            <address className="mt-9 not-italic">
              <p className="text-sm font-medium text-mist">{headquarters.company}</p>
              {headquarters.lines.map((line) => (
                <p key={line} className="mt-1 text-[15px] leading-relaxed text-muted">
                  {line}
                </p>
              ))}
            </address>

            <a
              href={headquarters.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group mt-9 inline-flex items-center gap-3 rounded-full border border-line px-6 py-3.5 text-sm font-medium text-mist transition-colors duration-300 hover:border-violet hover:bg-violet/10"
            >
              View location on Google Maps
              <ArrowUpRight
                size={16}
                strokeWidth={1.8}
                className="text-violet transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              />
            </a>
          </div>

          <motion.div
            className="overflow-hidden rounded-[26px] border border-line bg-surface"
            initial={reduced ? false : { opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 'some' }}
            transition={{ duration: 0.75, ease: [0.22, 0.61, 0.36, 1] }}
          >
            <div className="relative aspect-[16/10] overflow-hidden">
              {reduced ? (
                <img
                  src="/media/hq-dubai-poster.webp"
                  alt="Dubai waterfront, where Praya Holding Limited is headquartered"
                  className="h-full w-full object-cover"
                />
              ) : (
                <video
                  ref={videoRef}
                  muted
                  loop
                  playsInline
                  preload="none"
                  poster="/media/hq-dubai-poster.webp"
                  aria-label="Dubai waterfront, where Praya Holding Limited is headquartered"
                  className="h-full w-full object-cover"
                >
                  <source src="/media/hq-dubai.mp4" type="video/mp4" />
                </video>
              )}
              <span aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-surface via-transparent to-transparent" />

              {/* location pin with a slow radar pulse */}
              <span className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
                {!reduced && (
                  <motion.span
                    aria-hidden="true"
                    className="absolute left-1/2 top-1/2 h-12 w-12 -translate-x-1/2 -translate-y-1/2 rounded-full border border-violet"
                    animate={{ scale: [1, 2.4], opacity: [0.6, 0] }}
                    transition={{ duration: 2.8, repeat: Infinity, ease: 'easeOut' }}
                  />
                )}
                <span className="relative grid h-12 w-12 place-items-center rounded-full bg-violet text-white shadow-lg shadow-violet/40">
                  <MapPin size={19} strokeWidth={1.8} />
                </span>
              </span>
            </div>

            <div className="grid grid-cols-2 divide-x divide-line border-t border-line">
              <div className="p-6 lg:p-7">
                <p className="text-[11px] uppercase tracking-label text-faint">Latitude</p>
                <p className="mt-2">
                  <Coordinate value={headquarters.coordinates.lat} suffix="° N" inView={inView} />
                </p>
              </div>
              <div className="p-6 lg:p-7">
                <p className="text-[11px] uppercase tracking-label text-faint">Longitude</p>
                <p className="mt-2">
                  <Coordinate value={headquarters.coordinates.lng} suffix="° E" inView={inView} />
                </p>
              </div>
            </div>

            <div className="flex items-center justify-between gap-4 border-t border-line px-6 py-5 lg:px-7">
              <div>
                <p className="text-[11px] uppercase tracking-label text-faint">District</p>
                <p className="mt-1.5 text-sm text-mist">
                  {headquarters.district}, {headquarters.city}
                </p>
              </div>
              <span className="rounded-full border border-violet/40 bg-violet/10 px-4 py-1.5 text-[10px] uppercase tracking-label text-violet">
                Group Headquarters
              </span>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
