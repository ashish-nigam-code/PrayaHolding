import { useRef } from 'react'
import { motion, useInView, useReducedMotion } from 'framer-motion'
import { ArrowUpRight, Mail, MapPin } from 'lucide-react'
import { companies, contact, group, headquarters } from '../data/groupData'
import { WordReveal, Rise } from './AnimatedText'

export default function ClosingCTA({ onEnquire }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, amount: 0.3 })
  const reduced = useReducedMotion()

  return (
    <section
      ref={ref}
      aria-labelledby="closing-heading"
      className="relative isolate flex min-h-[100svh] flex-col justify-center overflow-hidden border-t border-line pt-20"
    >
      <span
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-[radial-gradient(75%_60%_at_18%_40%,rgba(85,45,177,0.4),transparent_70%)]"
      />
      <span
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-[radial-gradient(55%_50%_at_88%_85%,rgba(123,77,235,0.18),transparent_70%)]"
      />

      <div className="shell relative">
        <div className="grid gap-12 lg:grid-cols-[1.15fr_0.85fr] lg:items-center lg:gap-16">
          <div>
            <span className="chapter-mark">07 — Get in touch</span>

            <h2
              id="closing-heading"
              className="mt-6 display-xl text-[2.1rem] leading-[1.05] sm:text-[3rem] lg:text-[3.7rem]"
            >
              <WordReveal text={group.closing[0]} inView={inView} />
              <span className="block text-violet">
                <WordReveal text={group.closing[1]} inView={inView} delay={0.2} />
              </span>
            </h2>

            <Rise delay={0.3}>
              <p className="mt-7 max-w-lg text-[14.5px] font-light leading-relaxed text-white/70 sm:text-[15.5px]">
                {group.closingCopy}
              </p>
            </Rise>

            <Rise delay={0.4}>
              <div className="mt-9 flex flex-wrap items-center gap-5">
                <button
                  type="button"
                  onClick={onEnquire}
                  className="group inline-flex items-center gap-3 rounded-full bg-violet px-8 py-4 text-[13.5px] font-semibold text-white transition-colors duration-300 hover:bg-mist hover:text-ink"
                >
                  Enquire Now
                  <ArrowUpRight
                    size={16}
                    strokeWidth={2.4}
                    className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                  />
                </button>
                <a
                  href={`mailto:${contact.email}`}
                  className="text-[13.5px] font-medium text-white/75 underline decoration-white/25 underline-offset-[7px] transition-colors hover:text-white hover:decoration-violet"
                >
                  {contact.email}
                </a>
              </div>
            </Rise>
          </div>

          {/* Two routes in, stated plainly — the footer repeats neither. */}
          <Rise delay={0.2}>
            <ul className="grid gap-px overflow-hidden rounded-[22px] border border-white/12 bg-white/10">
              <li>
                <a
                  href={headquarters.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-start gap-4 bg-ink/80 p-6 backdrop-blur-sm transition-colors duration-300 hover:bg-surface lg:p-7"
                >
                  <MapPin size={18} strokeWidth={1.9} className="mt-0.5 shrink-0 text-violet" />
                  <span className="min-w-0 flex-1">
                    <span className="block text-[10px] font-semibold uppercase tracking-label text-faint">
                      Visit the head office
                    </span>
                    <span className="mt-2 block text-[13.5px] font-medium text-white">
                      {headquarters.company}
                    </span>
                    <span className="mt-1 block text-[13px] font-light leading-relaxed text-white/55">
                      {headquarters.lines.join(' ')}
                    </span>
                  </span>
                  <ArrowUpRight
                    size={15}
                    strokeWidth={2.2}
                    className="mt-0.5 shrink-0 text-faint transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-violet"
                  />
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${contact.email}`}
                  className="group flex items-start gap-4 bg-ink/80 p-6 backdrop-blur-sm transition-colors duration-300 hover:bg-surface lg:p-7"
                >
                  <Mail size={18} strokeWidth={1.9} className="mt-0.5 shrink-0 text-violet" />
                  <span className="min-w-0 flex-1">
                    <span className="block text-[10px] font-semibold uppercase tracking-label text-faint">
                      Write to the group
                    </span>
                    <span className="mt-2 block text-[13.5px] font-medium text-white">
                      {contact.email}
                    </span>
                    <span className="mt-1 block text-[13px] font-light text-white/55">
                      We route enquiries to the right company.
                    </span>
                  </span>
                  <ArrowUpRight
                    size={15}
                    strokeWidth={2.2}
                    className="mt-0.5 shrink-0 text-faint transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-violet"
                  />
                </a>
              </li>
            </ul>
          </Rise>
        </div>
      </div>

      {/* Full-bleed roll call of the group, right before the footer. */}
      <div className="relative mt-auto pt-16 lg:pt-20">
        <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-20 bg-gradient-to-r from-ink to-transparent sm:w-32" />
        <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-20 bg-gradient-to-l from-ink to-transparent sm:w-32" />
        <div className="flex overflow-hidden border-y border-white/10 py-6">
          {[0, 1].map((copy) => (
            <div
              key={copy}
              aria-hidden={copy === 1}
              className={`flex shrink-0 items-center gap-10 pr-10 sm:gap-14 sm:pr-14 ${
                reduced ? '' : 'animate-marquee'
              }`}
            >
              {companies.map((company) => (
                <span key={company.id} className="flex shrink-0 items-center gap-3">
                  <span
                    className="h-1.5 w-1.5 shrink-0 rounded-full"
                    style={{ backgroundColor: company.accent }}
                  />
                  <span className="whitespace-nowrap display text-[1.05rem] text-white/35 sm:text-[1.3rem]">
                    {company.name}
                  </span>
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
