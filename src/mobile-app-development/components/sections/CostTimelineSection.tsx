'use client'

import { CheckCircle2 } from 'lucide-react'
import type { CostTimelineData } from '../../data/types'
import { ICONS } from '../../lib/icons'
import { Button, Reveal, SectionHeading } from '../ui/primitives'

export default function CostTimelineSection({ data }: { data: CostTimelineData }) {
  return (
    <section id="cost-timeline" className="relative overflow-hidden border-t border-bx-line bg-white py-20 lg:py-28">
      <div className="mx-auto w-full px-4 sm:px-6 lg:max-w-[90%] lg:px-8">
        <SectionHeading eyebrow={data.eyebrow} title={data.title} intro={data.intro} />

        <div className="mt-14 grid items-start gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left: 6 Cost & Timeline Factors */}
          <div className="grid gap-5 sm:grid-cols-2 lg:col-span-7">
            {data.factors.map((f, i) => {
              const Icon = ICONS[f.icon]
              return (
                <Reveal key={f.title} delay={i * 0.05}>
                  <article className="h-full rounded-3xl border border-bx-line bg-bx-tint/60 p-6 transition hover:border-bx-primary/40 hover:bg-white hover:shadow-md">
                    <div className="flex items-center gap-3">
                      <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-bx-soft text-bx-primary">
                        <Icon size={18} />
                      </span>
                      <h3 className="text-lg font-bold text-bx-ink">{f.title}</h3>
                    </div>
                    <p className="mt-3 text-sm leading-relaxed text-bx-muted">
                      {f.body}
                    </p>
                  </article>
                </Reveal>
              )
            })}
          </div>

          {/* Right: Sticky Estimate Checklist Card */}
          <Reveal delay={0.1} className="lg:sticky lg:top-28 lg:col-span-5">
            <div className="relative overflow-hidden rounded-[32px] bg-bx-night p-7 text-white shadow-2xl sm:p-9">
              <div aria-hidden className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full bg-bx-primary/35 blur-3xl" />

              <h3 className="relative text-xl font-bold sm:text-2xl">
                {data.estimateChecklist.heading}
              </h3>

              <ul className="relative mt-6 space-y-3.5">
                {data.estimateChecklist.items.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-sm text-white/90 sm:text-[15px]">
                    <CheckCircle2 size={17} className="mt-0.5 shrink-0 text-bx-pink" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <p className="relative mt-6 border-t border-white/15 pt-5 text-xs leading-relaxed text-white/70 sm:text-sm">
                {data.closing}
              </p>

              <div className="relative mt-7">
                <Button cta={data.cta} variant="light" size="lg" className="w-full" />
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
