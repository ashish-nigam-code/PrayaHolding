import { motion, useReducedMotion } from 'framer-motion'
import { ArrowUpRight, Linkedin, Mail, MapPin } from 'lucide-react'
import { companies, contact, group, headquarters, navLinks } from '../data/groupData'
import { useRevealFooter } from '../hooks/useRevealFooter'
import { scrollToSection } from '../lib/scroll'

const SOCIALS = [
  { id: 'linkedin', label: 'Praya Holding on LinkedIn', href: contact.linkedin, Icon: Linkedin, external: true },
  { id: 'email', label: `Email ${contact.email}`, href: `mailto:${contact.email}`, Icon: Mail },
  { id: 'map', label: 'Head office on Google Maps', href: headquarters.mapsUrl, Icon: MapPin, external: true },
]

export default function Footer() {
  const { ref, spacer } = useRevealFooter()
  const reduced = useReducedMotion()
  const year = new Date().getFullYear()

  return (
    <>
      {/* reserves the scroll room the pinned footer occupies */}
      <div aria-hidden="true" style={{ height: spacer }} />

      <footer
        ref={ref}
        className="relative overflow-hidden border-t border-line bg-void lg:fixed lg:inset-x-0 lg:bottom-0 lg:z-0"
      >
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(60%_70%_at_12%_0%,rgba(85,45,177,0.28),transparent_70%)]"
        />

        <div className="shell relative pb-6 pt-10 lg:pb-7 lg:pt-12">
          <div className="grid gap-10 lg:grid-cols-[1.4fr_0.8fr_1fr] lg:gap-14">
            <div>
              <img
                src="/logos/praya-holding-mark.webp"
                alt="Praya Holding"
                width={560}
                height={222}
                loading="lazy"
                className="h-11 w-auto"
              />
              <p className="mt-6 max-w-sm text-[13.5px] font-light leading-relaxed text-white/55">
                {group.footerLine}
              </p>

              <ul className="mt-7 flex items-center gap-3">
                {SOCIALS.map(({ id, label, href, Icon, external }, i) => (
                  <motion.li
                    key={id}
                    initial={reduced ? false : { opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 'some' }}
                    transition={{ duration: 0.4, delay: i * 0.08 }}
                  >
                    <a
                      href={href}
                      aria-label={label}
                      {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                      className="group grid h-11 w-11 place-items-center rounded-full border border-white/15 text-white/65 transition-all duration-300 hover:-translate-y-0.5 hover:border-violet hover:bg-violet hover:text-white"
                    >
                      <Icon size={16} strokeWidth={1.9} />
                    </a>
                  </motion.li>
                ))}
              </ul>
            </div>

            <nav aria-label="Footer">
              <h2 className="text-[10px] font-semibold uppercase tracking-label text-faint">
                Quick Links
              </h2>
              <ul className="mt-6 space-y-3">
                {navLinks.map((link) => (
                  <li key={link.id}>
                    <a
                      href={`#${link.id}`}
                      onClick={(e) => {
                        e.preventDefault()
                        scrollToSection(link.id)
                      }}
                      className="group inline-flex items-center gap-2 text-[13.5px] text-white/60 transition-colors hover:text-white"
                    >
                      <span className="h-px w-0 bg-violet transition-all duration-300 group-hover:w-4" />
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>

            <div>
              <h2 className="text-[10px] font-semibold uppercase tracking-label text-faint">
                Our Companies
              </h2>
              <ul className="mt-6 space-y-3">
                {companies.map((company) => (
                  <li key={company.id}>
                    {company.url ? (
                      <a
                        href={company.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group inline-flex items-center gap-2 text-[13.5px] text-white/60 transition-colors hover:text-white"
                      >
                        <span
                          className="h-1.5 w-1.5 shrink-0 rounded-full opacity-40 transition-opacity duration-300 group-hover:opacity-100"
                          style={{ backgroundColor: company.accent }}
                        />
                        {company.name}
                        <ArrowUpRight
                          size={12}
                          strokeWidth={2.4}
                          className="opacity-0 transition-opacity duration-300 group-hover:opacity-70"
                        />
                      </a>
                    ) : (
                      <a
                        href="#portfolio"
                        onClick={(e) => {
                          e.preventDefault()
                          scrollToSection('portfolio')
                        }}
                        className="group inline-flex items-center gap-2 text-[13.5px] text-white/60 transition-colors hover:text-white"
                      >
                        <span
                          className="h-1.5 w-1.5 shrink-0 rounded-full opacity-40 transition-opacity duration-300 group-hover:opacity-100"
                          style={{ backgroundColor: company.accent }}
                        />
                        {company.name}
                      </a>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="mt-8 flex flex-col gap-2.5 border-t border-white/10 pt-5 sm:flex-row sm:items-center sm:justify-between">
            <p className="flex items-start gap-2 text-[12px] font-light leading-relaxed text-white/40">
              <MapPin size={13} strokeWidth={1.9} className="mt-0.5 shrink-0" />
              {headquarters.lines.join(' ')}
            </p>
            <p className="text-[12px] font-light text-white/40">
              © {year} Praya Holding Limited. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </>
  )
}
