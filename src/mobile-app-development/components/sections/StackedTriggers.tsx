'use client'
import type { TimingData } from '../../data/types'
import { ICONS } from '../../lib/icons'
import { Reveal, Section, EyebrowPill } from '../ui/primitives'

/**
 * Simple card grid: 1 column on mobile, 2 on tablet, 3 on desktop.
 * Icon colours run from --bx-primary to --bx-pink across the cards, so it stays in the site theme.
 */
export default function TimingPath({ data }: { data: TimingData }) {
  const n = data.items.length
  const colour = (i: number) => `color-mix(in srgb, rgb(var(--bx-pink)) ${n > 1 ? Math.round((i / (n - 1)) * 100) : 0}%, rgb(var(--bx-primary)))`

  return (
    <Section id="timing">
      <div className="relative left-1/2 w-[min(90vw,1440px)] -translate-x-1/2">
        <Reveal>
          <EyebrowPill e={data.eyebrow} />
          <h2 className="mt-5 max-w-4xl text-3xl font-bold leading-[1.2] tracking-tight text-bx-ink sm:text-4xl lg:text-[48px]">{data.title}</h2>
        </Reveal>

        <div className="mt-12 grid gap-5 md:grid-cols-2 lg:mt-14 lg:grid-cols-3">
          {data.items.map((it, i) => {
            const Icon = ICONS[it.icon]
            return (
              <Reveal key={it.lead} delay={(i % 3) * 0.06} className="h-full">
                <article
                  style={{ '--c': colour(i) } as React.CSSProperties}
                  className="flex h-full flex-col rounded-[28px] border border-[color-mix(in_srgb,var(--c)_40%,white)] bg-white p-7 transition duration-300 hover:-translate-y-1 hover:border-[var(--c)] hover:shadow-[0_24px_50px_-28px_rgb(var(--bx-ink)/0.3)]"
                >
                  <span className="grid h-12 w-12 place-items-center rounded-2xl bg-[color-mix(in_srgb,var(--c)_12%,white)] text-[var(--c)]">
                    <Icon size={22} strokeWidth={1.8} />
                  </span>
                  <h3 className="mt-6 text-xl font-bold leading-snug text-bx-ink">{it.lead}</h3>
                  <p className="mt-3 text-[15px] leading-relaxed text-bx-muted">{it.body}</p>
                </article>
              </Reveal>
            )
          })}
        </div>
      </div>
    </Section>
  )
}
