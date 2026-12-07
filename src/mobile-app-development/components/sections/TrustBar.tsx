'use client'
import { motion } from 'framer-motion'
import type { TrustData } from '../../data/types'
import { ICONS } from '../../lib/icons'
import { PlaceholderTag, Reveal, cx } from '../ui/primitives'

/** Sits directly under the hero. Your existing <ClientLogoMarquee/> can go right below it. */
export default function TrustBar({ data }: { data: TrustData }) {
  return (
    <section className="relative z-10 bg-white px-4 pb-6 pt-10 sm:px-6">
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <p className="mb-6 text-center text-xs font-semibold uppercase tracking-[0.2em] text-bx-muted">{data.heading}</p>
          {data.stats.length > 0 && (
            <div className="grid gap-px overflow-hidden rounded-3xl border border-bx-line bg-bx-line sm:grid-cols-2 lg:grid-cols-4">
              {data.stats.map((s) => {
                const Icon = ICONS[s.icon]
                return (
                  <motion.div key={s.label} whileHover={{ backgroundColor: 'rgb(var(--bx-tint))' }} className="relative flex items-center gap-4 bg-white p-6">
                    <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-bx-soft text-bx-primary"><Icon size={22} /></span>
                    <div>
                      <div className="text-3xl font-extrabold tracking-tight text-bx-ink">{s.value}</div>
                      <div className="text-xs leading-snug text-bx-muted">{s.label}</div>
                    </div>
                    <PlaceholderTag show={s.placeholder} className="absolute right-3 top-3" />
                  </motion.div>
                )
              })}
            </div>
          )}
          {data.badges.length > 0 && (
            <div className="mt-5 flex flex-wrap items-center justify-center gap-3">
              {data.badges.map((b) => {
                const Icon = ICONS[b.icon]
                return (
                  <div key={b.label} className={cx('relative flex items-center gap-3 rounded-full border border-bx-line bg-white py-2 pl-2 pr-5 shadow-sm')}>
                    <span className="grid h-9 w-9 place-items-center rounded-full bg-bx-ink text-white"><Icon size={16} /></span>
                    <span className="leading-tight"><b className="block text-[13px] text-bx-ink">{b.label}</b><span className="text-[11px] text-bx-muted">{b.sub}</span></span>
                    <PlaceholderTag show={b.placeholder} className="absolute -top-2 right-3" />
                  </div>
                )
              })}
            </div>
          )}
        </Reveal>
      </div>
    </section>
  )
}
