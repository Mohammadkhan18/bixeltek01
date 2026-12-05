'use client'

import { ArrowRight, ArrowUpRight, Sparkles } from 'lucide-react'
import type { AppTypeVisual, AppTypesData, IconName } from '../../data/types'
import { ICONS } from '../../lib/icons'
import { usePage } from '../../lib/context'
import { Button, Reveal, SectionHeading, cx } from '../ui/primitives'

const VISUAL_META: Record<
  AppTypeVisual,
  { badge: string; stat: string; sub: string }
> = {
  ecommerce: {
    badge: 'Checkout Flow',
    stat: '1-Tap Pay',
    sub: 'Cart · UPI · Live Orders',
  },
  booking: {
    badge: 'Smart Calendar',
    stat: '12:00 PM',
    sub: 'Auto Reminders · Zero No-Shows',
  },
  delivery: {
    badge: 'Live Dispatch',
    stat: 'ETA 14m',
    sub: 'GPS Route · OTP Proof',
  },
  operations: {
    badge: 'Field Sync',
    stat: '100% Synced',
    sub: 'Offline Ready · Role Access',
  },
  education: {
    badge: 'Cohort Hub',
    stat: '78% Done',
    sub: 'Modules · Quizzes · Alerts',
  },
  marketplace: {
    badge: 'Multi-Vendor',
    stat: 'Split Payouts',
    sub: 'Buyers · Sellers · Escrow',
  },
}

/** Layered frosted-glass widget inside each glass card */
function CardArtwork({
  visual,
  iconName,
  position,
}: {
  visual: AppTypeVisual
  iconName: IconName
  position: 'bottom' | 'top'
}) {
  const Icon = ICONS[iconName]
  const meta = VISUAL_META[visual]

  return (
    <div
      aria-hidden
      className={cx(
        'relative flex h-44 w-full items-center justify-center select-none',
        position === 'bottom' ? 'mt-6' : 'mb-6'
      )}
    >
      {/* Soft Pastel Brand Aura behind the inner glass pill */}
      <div className="absolute h-36 w-36 rounded-full bg-bx-primary/15 blur-2xl transition-transform duration-500 group-hover:scale-125" />

      {/* Concentric Hairline Halo Rings */}
      <div className="absolute h-44 w-44 rounded-full border border-bx-primary/10" />
      <div className="absolute h-32 w-32 rounded-full border border-bx-primary/15" />

      {/* Main Layered Glass Composition */}
      <div className="relative w-full max-w-[250px] transition-transform duration-500 ease-out group-hover:-translate-y-1">
        {/* Back Tilted Frosted Plate */}
        <div
          className={cx(
            'absolute inset-x-4 -top-3 h-24 rounded-2xl border border-white/80 bg-white/45 shadow-sm backdrop-blur-md transition-transform duration-500',
            position === 'bottom'
              ? '-rotate-6 group-hover:-rotate-8'
              : 'rotate-6 group-hover:rotate-8'
          )}
        />

        {/* Front Specular Glass Card */}
        <div className="relative flex items-center gap-3.5 rounded-2xl border border-white/90 bg-gradient-to-br from-white/90 via-white/75 to-white/50 p-4 shadow-[0_18px_36px_-14px_rgb(var(--bx-primary)/0.18)] ring-1 ring-inset ring-white backdrop-blur-xl">
          {/* Primary Brand Icon Badge */}
          <div className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-gradient-to-br from-bx-primary to-bx-deep text-white shadow-md shadow-bx-primary/25">
            <Icon size={23} strokeWidth={2.2} />
          </div>

          {/* Crisp Feature Readout */}
          <div className="min-w-0 flex-1 text-left">
            <span className="inline-block rounded-full bg-bx-primary/10 px-2 py-0.5 text-[9px] font-bold uppercase tracking-wider text-bx-primary">
              {meta.badge}
            </span>
            <p className="mt-1 truncate text-base font-extrabold leading-tight text-bx-ink">
              {meta.stat}
            </p>
            <p className="mt-0.5 truncate text-[11px] font-medium text-bx-muted">
              {meta.sub}
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default function AppTypesShowcase({ data }: { data: AppTypesData }) {
  const { onBook } = usePage()
  return (
    <section id="app-types" className="relative overflow-hidden bg-white py-20 lg:py-28">
      {/* Subtle Ambient Mesh Blobs so the Frosted Glass Cards Refract Color */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        <div className="absolute left-[10%] top-40 h-[420px] w-[420px] rounded-full bg-bx-primary/[0.08] blur-[110px]" />
        <div className="absolute right-[8%] top-1/3 h-[460px] w-[460px] rounded-full bg-sky-400/[0.08] blur-[120px]" />
        <div className="absolute bottom-24 left-1/3 h-[380px] w-[380px] rounded-full bg-bx-pink/[0.07] blur-[110px]" />
      </div>

      <div className="relative mx-auto w-full px-4 md:px-6 lg:max-w-[90%] lg:px-8">
        <SectionHeading eyebrow={data.eyebrow} title={data.title} intro={data.intro} />

        {/* 3-Column Frosted Glass Card Grid */}
        <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3 lg:gap-7">
          {data.items.map((item, i) => {
            const isFlipped = i % 3 === 1
            const chips = item.audience.split('·').map((s) => s.trim())

            return (
              <Reveal key={item.title} delay={i * 0.06} className="h-full">
                <article className="group relative flex h-full min-h-[450px] flex-col justify-between overflow-hidden rounded-[28px] border border-bx-primary/35 bg-gradient-to-br from-white/90 via-white/75 to-bx-tint/60 p-7 text-bx-ink shadow-[0_24px_50px_-24px_rgb(var(--bx-primary)/0.18)] ring-1 ring-inset ring-white/90 backdrop-blur-xl transition-all duration-300 hover:-translate-y-1.5 hover:border-bx-primary hover:from-bx-primary/[0.12] hover:via-bx-primary/[0.06] hover:to-white/75 hover:shadow-[0_32px_64px_-20px_rgb(var(--bx-primary)/0.38)] hover:backdrop-blur-2xl md:p-8">
                  {/* Top-Left Specular Glass Sheen */}
                  <div
                    aria-hidden
                    className="pointer-events-none absolute -left-16 -top-16 h-52 w-52 rounded-full bg-gradient-to-br from-white via-white/60 to-transparent opacity-80 blur-xl"
                  />

                  {/* Bottom-Right Subtle Iridescent Tint */}
                  <div
                    aria-hidden
                    className="pointer-events-none absolute -bottom-16 -right-12 h-52 w-52 rounded-full bg-bx-primary/[0.06] blur-2xl transition-opacity duration-300 group-hover:opacity-100"
                  />

                  {/* Top Artwork on Middle-Column Cards */}
                  {isFlipped && (
                    <CardArtwork
                      visual={item.visual}
                      iconName={item.icon}
                      position="top"
                    />
                  )}

                  {/* Editorial Content Block */}
                  <div className="relative z-10">
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono text-xs font-bold tracking-widest text-bx-primary">
                        0{i + 1}
                      </span>
                      <div className="flex flex-wrap justify-end gap-1.5">
                        {chips.slice(0, 2).map((chip) => (
                          <span
                            key={chip}
                            className="rounded-full border border-bx-line/80 bg-white/75 px-2.5 py-0.5 text-[10px] font-semibold text-bx-deep shadow-2xs backdrop-blur-md"
                          >
                            {chip}
                          </span>
                        ))}
                      </div>
                    </div>

                    <h3 className="mt-4 text-2xl font-bold leading-tight tracking-tight text-bx-ink md:text-[26px]">
                      {item.title}
                    </h3>

                    <p className="mt-2.5 text-sm leading-relaxed text-bx-muted">
                      {item.body}
                    </p>

                    {/* Frosted Pill Action Button (opens modal) */}
                    <button
                      type="button"
                      onClick={() => onBook('app-types-card')}
                      className="mt-5 inline-flex items-center gap-2 rounded-full border border-bx-primary/30 bg-white/80 px-4 py-2 text-[11px] font-bold uppercase tracking-wider text-bx-ink shadow-2xs backdrop-blur-md transition-all hover:border-bx-primary hover:bg-bx-primary hover:text-white"
                    >
                      <span>Discuss Scope</span>
                      <ArrowRight
                        size={13}
                        className="transition-transform duration-300 group-hover:translate-x-0.5"
                      />
                    </button>
                  </div>

                  {/* Bottom Artwork on Left & Right Column Cards */}
                  {!isFlipped && (
                    <CardArtwork
                      visual={item.visual}
                      iconName={item.icon}
                      position="bottom"
                    />
                  )}
                </article>
              </Reveal>
            )
          })}
        </div>

        {/* Frosted Custom Build Callout Strip */}
        <Reveal className="mt-10">
          <div className="flex flex-col items-start justify-between gap-6 rounded-[28px] border border-bx-line/90 bg-white/70 px-6 py-8 shadow-[0_20px_45px_-25px_rgba(15,23,42,0.1)] ring-1 ring-inset ring-white backdrop-blur-xl md:px-10 lg:flex-row lg:items-center">
            <div className="max-w-2xl">
              <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-bx-primary">
                <Sparkles size={14} />
                Custom Build
              </span>
              <h3 className="mt-2 text-xl font-extrabold tracking-tight text-bx-ink md:text-2xl">
                {data.closing.title}
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-bx-muted">
                {data.closing.body}
              </p>
            </div>
            <div className="shrink-0">
              <Button cta={data.cta} />
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}