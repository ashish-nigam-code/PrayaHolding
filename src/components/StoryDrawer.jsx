import Overlay from './Overlay'
import { categories, companies, group } from '../data/groupData'

export default function StoryDrawer({ open, onClose }) {
  return (
    <Overlay open={open} onClose={onClose} title="Our Story" side="right">
      <h2 className="display text-[2.2rem] leading-[1.06] sm:text-[2.8rem]">
        One group, built around the people who run it.
      </h2>

      <div className="mt-7 space-y-5 text-[15px] leading-relaxed text-muted">
        <p>{group.about}</p>
        <p>
          Rather than folding everything into a single brand, the group keeps each company
          independent — its own name, its own leadership, its own clients. A recruitment firm and a
          real estate brokerage do not succeed on the same instincts, and the group&rsquo;s job is
          to provide the backing that lets specialists stay specialists.
        </p>
        <p>{group.uaeLine}</p>
      </div>

      <dl className="mt-10 divide-y divide-line border-t border-line">
        {[
          ['Registered', 'ADGM — Abu Dhabi Global Market'],
          ['Structure', 'Parent holding group with independent operating companies'],
          ['Categories', categories.map((c) => c.short).join(' · ')],
          ['Companies', String(companies.length)],
          ['Headquarters', 'Dubai, United Arab Emirates'],
        ].map(([term, detail]) => (
          <div key={term} className="grid gap-1 py-4 sm:grid-cols-[130px_1fr] sm:gap-6">
            <dt className="text-[11px] uppercase tracking-label text-faint">{term}</dt>
            <dd className="text-sm text-mist">{detail}</dd>
          </div>
        ))}
      </dl>

      <p className="mt-9 display text-xl text-violet">{group.promise.join(' ')}</p>
    </Overlay>
  )
}
