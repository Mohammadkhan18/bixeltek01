'use client'

import { ArrowRight, Check, TriangleAlert } from 'lucide-react'
import { SiApple, SiGoogleplay } from 'react-icons/si'
import type { LaunchData } from '../../data/types'
import { ICONS } from '../../lib/icons'
import { Reveal, SectionHeading, cx } from '../ui/primitives'

type Item = LaunchData['items'][number]

function Card({
  it,
  index,
  featured,
}: {
  it: Item
  index: number
  featured: boolean
}) {
  const Icon = ICONS[it.icon]
  const stepNum = String(index + 1).padStart(2, '0')
  const iconClass = featured ? 'text-white' : 'text-bx-primary'
  const renderTagIcon = () => {
    if (it.icon === 'apple') return <SiApple size={14} className={iconClass} />
    if (it.icon === 'play') return <SiGoogleplay size={13} className={iconClass} />
    return <Icon size={14} className={iconClass} />
  }

  return (
    <article
      className={cx(
        'group relative flex h-full flex-col justify-between rounded-[28px] border p-7 transition-all duration-300 md:p-9',
        featured
          ? 'border-bx-primary bg-bx-primary text-white shadow-xl shadow-bx-primary/20'
          : 'border-bx-line bg-white text-bx-ink hover:border-bx-primary/40 hover:shadow-lg hover:shadow-bx-ink/[0.03]'
      )}
    >
      <div>
        {/* Top Row: Pill Tag + Index Number */}
        <div
          className={cx(
            'flex items-center justify-between border-b pb-6',
            featured ? 'border-white/20' : 'border-bx-line'
          )}
        >
          <span
            className={cx(
              'inline-flex items-center gap-2 rounded-full border px-3.5 py-1 text-xs font-bold uppercase tracking-wider',
              featured
                ? 'border-white/25 bg-white/15 text-white'
                : 'border-bx-line bg-white text-bx-deep'
            )}
          >
            {renderTagIcon()}
            {it.tag}
          </span>

          <span
            aria-hidden
            className={cx(
              'text-3xl font-extrabold tracking-tight tabular-nums select-none',
              featured ? 'text-white/30' : 'text-bx-ink/15'
            )}
          >
            {stepNum}
          </span>
        </div>

        {/* Title & Description */}
        <div className="mt-7">
          <h3 className="text-2xl font-bold leading-tight tracking-tight md:text-[26px]">
            {it.title}
          </h3>

          <p
            className={cx(
              'mt-3.5 text-[15px] leading-relaxed',
              featured ? 'text-white/85' : 'text-bx-muted'
            )}
          >
            {it.body}
          </p>
        </div>

        {/* Divider + Checkmark Facts List */}
        <div
          className={cx(
            'mt-7 border-t pt-6',
            featured ? 'border-white/20' : 'border-bx-line'
          )}
        >
          <ul className="space-y-3.5">
            {it.facts.map((f, k) => (
              <li key={k} className="flex items-start gap-3 text-[15px]">
                <Check
                  size={16}
                  strokeWidth={2.5}
                  className={cx(
                    'mt-1 shrink-0',
                    featured ? 'text-white' : 'text-bx-primary'
                  )}
                />
                <span className={featured ? 'text-white/95' : 'text-bx-ink'}>
                  <span className={featured ? 'text-white/75' : 'text-bx-muted'}>
                    {f.k}:{' '}
                  </span>
                  <strong className="font-semibold">{f.v}</strong>
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Card Footer: Source Link */}
      {it.source && (
        <div className="mt-9 pt-2">
          <a
            href={it.source.href}
            target="_blank"
            rel="noopener noreferrer"
            className={cx(
              'inline-flex items-center gap-2 text-sm font-bold transition-opacity hover:opacity-80',
              featured ? 'text-white' : 'text-bx-ink hover:text-bx-primary'
            )}
          >
            <span>{it.source.label}</span>
            <ArrowRight size={15} className="transition-transform group-hover:translate-x-0.5" />
          </a>
        </div>
      )}
    </article>
  )
}

export default function LaunchChecklist({ data }: { data: LaunchData }) {
  const featuredIndex = data.featuredIndex ?? 1

  return (
    <section id="launch" className="relative overflow-hidden bg-white py-20 lg:py-28">
      <div className="w-full lg:max-w-[90%] mx-auto px-4 md:px-6 lg:px-8">
        <SectionHeading eyebrow={data.eyebrow} title={data.title} />

        {/* 3-Column Card Grid */}
        <div role="list" className="mt-14 grid grid-cols-1 gap-6 lg:grid-cols-3 lg:gap-7">
          {data.items.map((it, i) => (
            <Reveal key={it.title} delay={i * 0.08} className="h-full">
              <Card
                it={it}
                index={i}
                featured={i === featuredIndex}
              />
            </Reveal>
          ))}
        </div>

        {/* Footer Tagline & Legal Recheck Note (data-driven) */}
        {(data.recheck || data.tagline) && (
          <Reveal className="mt-10 flex flex-col items-center justify-between gap-4 border-t border-bx-line pt-6 text-center md:flex-row md:text-left">
            {data.recheck && (
              <p className="flex items-start gap-2.5 text-xs leading-relaxed text-amber-800 md:max-w-2xl">
                <TriangleAlert size={16} className="mt-0.5 shrink-0 text-amber-500" />
                <span>{data.recheck}</span>
              </p>
            )}
            {data.tagline && (
              <p className="shrink-0 text-[11px] font-semibold uppercase tracking-[0.16em] text-bx-muted">
                {data.tagline}
              </p>
            )}
          </Reveal>
        )}
      </div>
    </section>
  )
}
