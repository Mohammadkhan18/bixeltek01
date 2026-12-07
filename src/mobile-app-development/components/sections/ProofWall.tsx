'use client'

import Link from 'next/link'
import { ArrowUpRight, Quote, TriangleAlert } from 'lucide-react'
import type { ProofData, Testimonial } from '../../data/types'
import { usePage } from '../../lib/context'
import { PlaceholderTag, Reveal, SectionHeading, cx } from '../ui/primitives'

const initials = (c: string) => c.split(' ').slice(0, 2).map((w) => w[0]).join('')

function TCard({ t }: { t: Testimonial }) {
  return (
    <figure className="relative flex w-[320px] shrink-0 flex-col justify-between rounded-3xl border border-bx-line bg-white p-6 shadow-sm md:w-[370px]">
      <PlaceholderTag show={t.placeholder} className="absolute right-4 top-4" />
      <div>
        <Quote size={22} className="text-bx-primary" />
        <blockquote className="mt-3 text-[15px] font-medium leading-relaxed text-bx-ink">
          “{t.quote}”
        </blockquote>
      </div>
      <figcaption className="mt-5 flex items-center gap-3 border-t border-bx-line/60 pt-4">
        <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-gradient-to-br from-bx-primary to-bx-deep text-xs font-bold text-white">
          {initials(t.company)}
        </span>
        <span className="min-w-0 text-sm leading-tight">
          <b className="block truncate text-bx-ink">{t.name}, {t.role}</b>
          <span className="block truncate text-xs text-bx-muted">{t.company}</span>
        </span>
        {t.metric && (
          <span className="ml-auto shrink-0 rounded-xl bg-bx-soft px-3 py-1.5 text-center leading-none">
            <b className="block text-sm text-bx-deep">{t.metric.value}</b>
            <span className="text-[9px] text-bx-muted">{t.metric.label}</span>
          </span>
        )}
      </figcaption>
    </figure>
  )
}

export default function ProofWall({ data }: { data: ProofData }) {
  const { showPlaceholders } = usePage()
  const c = data.caseStudy
  const loop = [...data.testimonials, ...data.testimonials]

  return (
    <section id="proof" className="relative overflow-hidden bg-white py-20 lg:py-28">
      <div className="mx-auto w-full px-4 md:px-6 lg:max-w-[90%] lg:px-8">
        {data.hold && showPlaceholders && (
          <div className="mx-auto mb-10 flex max-w-3xl items-start gap-3 rounded-2xl border-2 border-dashed border-amber-400 bg-amber-50 p-4 text-sm font-semibold text-amber-900">
            <TriangleAlert size={18} className="mt-0.5 shrink-0" />
            HOLD (dev only): do not publish this section until real mobile app evidence is supplied. Everything below is temp content.
          </div>
        )}

        <SectionHeading eyebrow={data.eyebrow} title={data.title} />

        {/* Featured Case Study Card (90% width) */}
        <Reveal className="mt-14">
          <article className="relative grid overflow-hidden rounded-[32px] bg-bx-night text-white shadow-2xl lg:grid-cols-[1.15fr_0.85fr]">
            <div aria-hidden className="absolute -left-24 -top-24 h-80 w-80 rounded-full bg-bx-primary/35 blur-3xl" />
            <div aria-hidden className="absolute -bottom-24 right-10 h-72 w-72 rounded-full bg-bx-pink/20 blur-3xl" />

            {/* Left Column: Case Study Story & Outcomes */}
            <div className="relative flex flex-col justify-between p-8 md:p-12">
              <div>
                <PlaceholderTag show={c.placeholder} className="mb-4 inline-block" />
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-white/55">
                  Case study · {c.platforms.join(' + ')}
                </p>
                <h3 className="mt-3 text-2xl font-bold md:text-3xl lg:text-4xl">{c.client}</h3>

                <dl className="mt-6 space-y-4 text-sm md:text-[15px]">
                  <div>
                    <dt className="font-semibold text-bx-pink">The problem</dt>
                    <dd className="mt-1 leading-relaxed text-white/80">{c.context}</dd>
                  </div>
                  <div>
                    <dt className="font-semibold text-bx-pink">What we built</dt>
                    <dd className="mt-1 leading-relaxed text-white/80">{c.built}</dd>
                  </div>
                </dl>

                <p className="mt-6 border-l-2 border-bx-primary pl-4 text-base italic leading-relaxed text-white/90 md:text-lg">
                  “{c.quote}”
                </p>
              </div>

              <div className="mt-8 space-y-6">
                {/* 3 Outcome / Architecture Badges */}
                <div className="grid grid-cols-3 gap-3 rounded-2xl border border-white/10 bg-white/[0.04] p-4">
                  {c.outcome.map((o) => (
                    <div key={o.label} className="text-center md:text-left">
                      <b className="block bg-gradient-to-r from-white to-bx-pink bg-clip-text text-xl font-extrabold text-transparent md:text-2xl">
                        {o.value}
                      </b>
                      <span className="mt-0.5 block text-[11px] text-white/65 md:text-xs">
                        {o.label}
                      </span>
                    </div>
                  ))}
                </div>

                <Link
                  href={c.link.href}
                  className="group inline-flex items-center gap-2 rounded-full bg-white px-6 py-3.5 text-sm font-semibold text-bx-deep transition hover:-translate-y-0.5 hover:bg-white/95"
                >
                  <span>{c.link.label}</span>
                  <ArrowUpRight size={16} className="transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </Link>
              </div>
            </div>

            {/* Right Column: Visual Media Showcase (Video or App Screen + Brand Visual) */}
            <div className="relative flex min-h-[340px] items-center justify-center overflow-hidden border-t border-white/10 bg-gradient-to-br from-white/[0.04] to-transparent p-8 lg:border-l lg:border-t-0 lg:p-10">
              {c.media?.videoSrc ? (
                <video
                  src={c.media.videoSrc}
                  autoPlay
                  loop
                  muted
                  playsInline
                  className="h-full max-h-[440px] w-full rounded-2xl object-cover shadow-2xl ring-1 ring-white/15"
                />
              ) : (
                <div className="relative flex w-full items-center justify-center">
                  {c.media?.image && (
                    /* eslint-disable-next-line @next/next/no-img-element */
                    <img
                      src={c.media.image}
                      alt={c.media.alt ?? c.client}
                      className="h-[300px] w-full rounded-2xl object-cover opacity-80 shadow-2xl ring-1 ring-white/15 md:h-[360px]"
                    />
                  )}
                  {c.media?.appScreen && (
                    <div className="absolute right-4 top-1/2 w-[170px] -translate-y-1/2 overflow-hidden rounded-[28px] border-[5px] border-slate-900 bg-white shadow-[0_30px_60px_-15px_rgba(0,0,0,0.85)] ring-1 ring-white/20 md:right-6 md:w-[205px]">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={c.media.appScreen}
                        alt={`${c.client} mobile app screen`}
                        className="block h-auto w-full object-cover object-top"
                      />
                    </div>
                  )}
                </div>
              )}
            </div>
          </article>
        </Reveal>

        {/* Testimonials Marquee */}
        {data.testimonials.length > 0 && (
          <div className="relative mt-12 overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_6%,black_94%,transparent)]">
            <div className={cx('flex w-max gap-5 py-2 hover:[animation-play-state:paused] motion-safe:animate-marquee')}>
              {loop.map((t, i) => <TCard key={i} t={t} />)}
            </div>
          </div>
        )}
      </div>
    </section>
  )
}
