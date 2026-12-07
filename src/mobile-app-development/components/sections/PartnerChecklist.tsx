'use client'

import { CheckCircle2, Globe } from 'lucide-react'
import type { PartnerChecklistData } from '../../data/types'
import { Reveal, SectionHeading } from '../ui/primitives'

export default function PartnerChecklist({ data }: { data: PartnerChecklistData }) {
  return (
    <section id="partner-checklist" className="relative overflow-hidden border-t border-bx-line bg-bx-tint py-20 lg:py-28">
      <div className="mx-auto w-full px-4 sm:px-6 lg:max-w-[90%] lg:px-8">
        <SectionHeading eyebrow={data.eyebrow} title={data.title} intro={data.intro} />

        <div className="mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {data.items.map((item, i) => (
            <Reveal
              key={item.title}
              delay={i * 0.06}
              className={i === data.items.length - 1 ? 'md:col-span-2 lg:col-span-1' : ''}
            >
              <article className="flex h-full flex-col justify-between rounded-[26px] border border-bx-line bg-white p-7 shadow-sm transition hover:border-bx-primary/40 hover:shadow-md">
                <div>
                  <div className="flex items-center justify-between">
                    <span className="grid h-10 w-10 place-items-center rounded-xl bg-bx-soft text-bx-primary">
                      <CheckCircle2 size={20} />
                    </span>
                    <span className="font-mono text-xs font-bold text-bx-muted">
                      Q{String(i + 1).padStart(2, '0')}
                    </span>
                  </div>
                  <h3 className="mt-5 text-lg font-bold leading-snug text-bx-ink">
                    {item.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-bx-muted sm:text-[15px]">
                    {item.body}
                  </p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>

        {/* Remote Collaboration Note */}
        <Reveal className="mt-10 rounded-3xl bg-bx-night p-6 text-white sm:p-8">
          <div className="flex flex-col items-start gap-4 sm:flex-row sm:items-center">
            <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-bx-primary text-white">
              <Globe size={20} />
            </span>
            <p className="text-sm leading-relaxed text-white/85 sm:text-base">
              {data.closing}
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
