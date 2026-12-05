'use client'
import { ArrowRight } from 'lucide-react'
import type { ConnectedData } from '../../data/types'
import { ICONS } from '../../lib/icons'
import { Reveal, Section, SectionHeading } from '../ui/primitives'

/** Hub card on the left, ecosystem needs fan out to contextual service links on the right. */
export default function ConnectedRail({ data }: { data: ConnectedData }) {
  const Hub = ICONS.smartphone
  return (
    <Section id="connected" tone="tint">
      <SectionHeading eyebrow={data.eyebrow} title={data.title} />
      <div className="mt-14 grid items-center gap-8 lg:grid-cols-[280px_1fr]">
        <Reveal>
          <div className="relative mx-auto w-full max-w-[280px] rounded-[28px] bg-gradient-to-br from-bx-primary to-bx-deep p-8 text-center text-white shadow-[0_30px_60px_-20px_rgb(var(--bx-primary)/.7)]">
            <span className="absolute inset-0 animate-pulseRing rounded-[28px] border border-bx-primary/50" />
            <span className="mx-auto grid h-16 w-16 place-items-center rounded-2xl bg-white/15"><Hub size={30} /></span>
            <b className="mt-4 block text-xl">{data.centre?.label}</b><span className="text-sm text-white/70">{data.centre?.sub}</span>
          </div>
        </Reveal>
        <ul className="relative space-y-3 lg:pl-10">
          <span aria-hidden className="absolute bottom-6 left-0 top-6 hidden w-px bg-gradient-to-b from-transparent via-bx-primary/50 to-transparent lg:block" />
          {(data.items ?? []).map((it, i) => {
            const Icon = ICONS[it.icon]
            return (
              <Reveal key={it.need} delay={i * 0.06}>
                <li className="group relative flex flex-col gap-3 rounded-2xl border border-bx-line bg-white p-4 pr-5 transition hover:border-bx-primary/50 hover:shadow-lg sm:flex-row sm:items-center sm:gap-5">
                  <span aria-hidden className="absolute -left-10 top-1/2 hidden h-px w-10 bg-bx-primary/40 lg:block" />
                  <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-bx-soft text-bx-primary transition group-hover:bg-bx-primary group-hover:text-white"><Icon size={20} /></span>
                  <span className="flex-1 font-semibold text-bx-ink">{it.need}</span>
                  <span className="flex flex-wrap items-center gap-2">
                    {it.links.map((l) => <a key={l.href} href={l.href} className="inline-flex items-center gap-1.5 rounded-full bg-bx-tint px-4 py-2 text-sm font-semibold text-bx-deep transition hover:bg-bx-primary hover:text-white">{l.label}<ArrowRight size={14} /></a>)}
                  </span>
                </li>
              </Reveal>
            )
          })}
        </ul>
      </div>
    </Section>
  )
}
