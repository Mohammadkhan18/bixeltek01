'use client'

import { useState } from 'react'
import type { AppFitData } from '../../data/types'
import { ICONS } from '../../lib/icons'
import { Reveal, SectionHeading, cx } from '../ui/primitives'

export default function AppFitSection({ data }: { data: AppFitData }) {
  const [active, setActive] = useState(0)

  return (
    <section id="app-fit" className="relative overflow-hidden border-t border-bx-line bg-bx-tint py-20 lg:py-28">
      <div className="mx-auto w-full px-4 sm:px-6 lg:max-w-[90%] lg:px-8">
        <SectionHeading eyebrow={data.eyebrow} title={data.title} intro={data.intro} />

        {/* 5 Situation Cards (3 + 2 balanced responsive grid) */}
        <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-6">
          {data.items.map((item, i) => {
            const Icon = ICONS[item.icon]
            const isSelected = active === i
            const spanClass = i < 3 ? 'lg:col-span-2' : 'lg:col-span-3'

            return (
              <Reveal key={item.title} delay={i * 0.06} className={spanClass}>
                <button
                  type="button"
                  onClick={() => setActive(i)}
                  onMouseEnter={() => setActive(i)}
                  className={cx(
                    'group flex h-full w-full flex-col justify-between rounded-[28px] border p-7 text-left transition-all duration-300',
                    isSelected
                      ? '-translate-y-1 border-bx-primary bg-white shadow-[0_24px_50px_-24px_rgb(var(--bx-primary)/0.38)]'
                      : 'border-bx-primary/25 bg-white/85 hover:-translate-y-1 hover:border-bx-primary hover:bg-white'
                  )}
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <span
                        className={cx(
                          'grid h-12 w-12 place-items-center rounded-2xl transition-colors',
                          isSelected
                            ? 'bg-bx-primary text-white'
                            : 'bg-bx-soft text-bx-primary group-hover:bg-bx-primary group-hover:text-white'
                        )}
                      >
                        <Icon size={22} />
                      </span>
                      <span className="font-mono text-xs font-bold text-bx-muted/70">
                        0{i + 1}
                      </span>
                    </div>

                    <h3 className="mt-6 text-xl font-bold leading-snug text-bx-ink">
                      {item.title}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-bx-muted sm:text-[15px]">
                      {item.body}
                    </p>
                  </div>
                </button>
              </Reveal>
            )
          })}
        </div>

        {/* Honest Format Guidance Note */}
        <Reveal className="mt-10 rounded-2xl border border-bx-primary/25 bg-white px-6 py-5 text-center shadow-sm sm:px-8">
          <p className="mx-auto max-w-3xl text-sm font-medium leading-relaxed text-bx-ink sm:text-base">
            {data.closing}
          </p>
        </Reveal>
      </div>
    </section>
  )
}
