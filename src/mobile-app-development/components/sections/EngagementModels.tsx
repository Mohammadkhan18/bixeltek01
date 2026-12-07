'use client'

import type { EngagementData } from '../../data/types'
import { ICONS } from '../../lib/icons'
import { Reveal, SectionHeading, cx } from '../ui/primitives'

export default function EngagementModels({ data }: { data: EngagementData }) {
  return (
    <section id="engagement" className="relative overflow-hidden border-t border-bx-line bg-white py-20 lg:py-28">
      <div className="mx-auto w-full px-4 sm:px-6 lg:max-w-[90%] lg:px-8">
        <SectionHeading eyebrow={data.eyebrow} title={data.title} />

        <div className="mt-14 grid gap-6 lg:grid-cols-3 lg:gap-7">
          {data.items.map((item, i) => {
            const Icon = ICONS[item.icon]
            const featured = i === 0
            return (
              <Reveal key={item.title} delay={i * 0.08} className="h-full">
                <article
                  className={cx(
                    'flex h-full flex-col justify-between rounded-[28px] border p-7 transition-all duration-300 sm:p-8',
                    featured
                      ? 'border-bx-primary bg-bx-primary text-white shadow-xl shadow-bx-primary/20'
                      : 'border-bx-primary/25 bg-bx-tint/60 text-bx-ink hover:border-bx-primary hover:bg-white'
                  )}
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <span
                        className={cx(
                          'grid h-12 w-12 place-items-center rounded-2xl',
                          featured ? 'bg-white/15 text-white' : 'bg-bx-soft text-bx-primary'
                        )}
                      >
                        <Icon size={22} />
                      </span>
                      <span
                        className={cx(
                          'font-mono text-2xl font-extrabold tabular-nums',
                          featured ? 'text-white/35' : 'text-bx-ink/15'
                        )}
                      >
                        0{i + 1}
                      </span>
                    </div>

                    <h3 className="mt-6 text-xl font-bold leading-snug sm:text-2xl">
                      {item.title}
                    </h3>
                    <p
                      className={cx(
                        'mt-3 text-sm leading-relaxed sm:text-[15px]',
                        featured ? 'text-white/85' : 'text-bx-muted'
                      )}
                    >
                      {item.body}
                    </p>
                  </div>
                </article>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}
