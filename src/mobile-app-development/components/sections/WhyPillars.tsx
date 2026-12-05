'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { CheckCircle2, MapPin, PhoneCall, Sparkles } from 'lucide-react'
import type { WhyData } from '../../data/types'
import { usePage } from '../../lib/context'
import { Button, Reveal, TextLink, cx } from '../ui/primitives'

function /*  */PhoneMockup({
  data,
  activePillar,
  onSelectPillar,
}: {
  data: WhyData
  activePillar: number
  onSelectPillar: (idx: number) => void
}) {
  const { onBook } = usePage()
  const d = data.localities
  const n = d.areas.length

  return (
    <motion.div
      initial={{ opacity: 0, y: 32, rotate: -8 }}
      whileInView={{ opacity: 1, y: 0, rotate: -8 }}
      whileHover={{ rotate: -3, scale: 1.03, y: -6 }}
      viewport={{ once: true }}
      transition={{ type: 'spring', stiffness: 250, damping: 22 }}
      className="relative mx-auto w-[285px] select-none md:w-[310px]"
    >
      {/* Outer Frame with Layered 3D Edge Shadow (replaces the old grey side div) */}
      <div className="relative rounded-[46px] border-[6px] border-slate-900 bg-slate-900 p-1.5 shadow-[-6px_6px_0px_0px_#334155,-10px_12px_24px_-4px_rgba(15,23,42,0.35),0_40px_80px_-15px_rgba(15,23,42,0.5)]">
        {/* Hardware Side Buttons flush with the frame */}
        <span
          aria-hidden
          className="absolute -left-[9px] top-24 h-6 w-[3px] rounded-l-sm bg-slate-700"
        />
        <span
          aria-hidden
          className="absolute -left-[9px] top-[136px] h-10 w-[3px] rounded-l-sm bg-slate-700"
        />
        <span
          aria-hidden
          className="absolute -left-[9px] top-[188px] h-10 w-[3px] rounded-l-sm bg-slate-700"
        />
        <span
          aria-hidden
          className="absolute -right-[9px] top-36 h-14 w-[3px] rounded-r-sm bg-slate-700"
        />

        {/* Inner Screen */}
        <div className="relative overflow-hidden rounded-[38px] bg-[#F8F9FC] px-3.5 pb-4 pt-2.5 text-bx-ink">
          {/* Dynamic Island */}
          <div className="mx-auto mb-3 flex h-5 w-24 items-center justify-end rounded-full bg-slate-950 px-2">
            <span className="h-2 w-2 rounded-full bg-indigo-950 ring-1 ring-indigo-500/40" />
          </div>

          {/* App Header */}
          <div className="flex items-center justify-between px-1">
            <div className="flex items-center gap-2">
              <span className="grid h-7 w-7 place-items-center rounded-xl bg-bx-primary text-white shadow-sm">
                <Sparkles size={13} />
              </span>
              <div>
                <p className="text-[11px] font-extrabold leading-tight text-bx-ink">
                  Bixeltek Studio
                </p>
                <p className="text-[9px] font-medium text-bx-muted">
                  {d.heading}
                </p>
              </div>
            </div>
            <span className="rounded-full bg-emerald-500/10 px-2 py-0.5 text-[9px] font-bold text-emerald-700">
              Live
            </span>
          </div>

          {/* Card 1 inside Phone: Hyderabad Locality Radar */}
          <div className="relative mt-2.5 overflow-hidden rounded-2xl border border-bx-line bg-white p-2.5 shadow-sm">
            {d.mapImage && (
              <>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={d.mapImage}
                  alt={`${d.city} service area map`}
                  className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-85"
                />
                <div
                  aria-hidden
                  className="pointer-events-none absolute inset-0 bg-gradient-to-b from-white/25 via-transparent to-white/30"
                />
              </>
            )}
            <div className="relative mx-auto aspect-square w-full max-w-[162px]">
              <svg
                viewBox="-100 -100 200 200"
                className="absolute inset-0 h-full w-full"
                aria-hidden
              >
                <circle
                  r="68"
                  fill="none"
                  stroke="rgb(var(--bx-primary) / .22)"
                  strokeDasharray="3 4"
                />
                <circle
                  r="40"
                  fill="none"
                  stroke="rgb(var(--bx-primary) / .15)"
                  strokeDasharray="3 4"
                />
                {d.areas.map((_, i) => {
                  const a = (i / n) * Math.PI * 2 - Math.PI / 2
                  return (
                    <line
                      key={i}
                      x1="0"
                      y1="0"
                      x2={Math.cos(a) * 68}
                      y2={Math.sin(a) * 68}
                      stroke="rgb(var(--bx-primary) / .3)"
                      strokeDasharray="2 3"
                    />
                  )
                })}
              </svg>

              {/* Center City Pin */}
              <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 text-center">
                <span className="absolute inset-0 -m-2 animate-ping rounded-full bg-bx-primary/20 [animation-duration:3s]" />
                <span className="relative grid h-13 w-13 place-items-center rounded-full bg-gradient-to-br from-bx-primary to-bx-deep text-white shadow-md shadow-bx-primary/30">
                  <span>
                    <MapPin size={12} className="mx-auto" />
                    <b className="block text-[8.5px] tracking-tight">{d.city}</b>
                  </span>
                </span>
              </div>

              {/* Orbiting Area Pills */}
              {d.areas.map((area, i) => {
                const ang = (i / n) * Math.PI * 2 - Math.PI / 2
                return (
                  <span
                    key={area}
                    style={{
                      left: `${50 + Math.cos(ang) * 35}%`,
                      top: `${50 + Math.sin(ang) * 35}%`,
                    }}
                    className="absolute -translate-x-1/2 -translate-y-1/2 whitespace-nowrap rounded-full border border-bx-line bg-white px-2 py-0.5 text-[7.5px] font-bold text-bx-ink shadow-sm"
                  >
                    {area}
                  </span>
                )
              })}
            </div>
          </div>

          {/* Card 2 inside Phone: All 4 Pillars Interactive Checklist */}
          <div className="mt-2.5 rounded-2xl border border-bx-line bg-bx-primary/[0.05] p-2.5">
            <div className="mb-1.5 flex items-center justify-between px-0.5">
              <span className="text-[10px] font-bold text-bx-primary">
                Build Scope
              </span>
              <span className="text-[9px] font-semibold text-bx-muted tabular-nums">
                0{activePillar + 1} / 0{data.pillars.length}
              </span>
            </div>

            <div className="space-y-1">
              {data.pillars.map((p, idx) => {
                const isSelected = activePillar === idx
                return (
                  <button
                    key={p.lead}
                    type="button"
                    onClick={() => onSelectPillar(idx)}
                    className={cx(
                      'flex w-full items-center gap-2 rounded-xl px-2.5 py-1.5 text-left text-[10px] transition',
                      isSelected
                        ? 'bg-white font-bold text-bx-ink shadow-sm'
                        : 'text-bx-muted hover:bg-white/60'
                    )}
                  >
                    <CheckCircle2
                      size={12}
                      className={cx(
                        'shrink-0',
                        isSelected ? 'text-bx-primary' : 'text-bx-ink/25'
                      )}
                    />
                    <span className="truncate">{p.lead}</span>
                  </button>
                )
              })}
            </div>
          </div>

          {/* Bottom Phone Pill CTA */}
          <button
            type="button"
            onClick={() => onBook('why-phone')}
            className="mt-2.5 flex w-full items-center justify-center gap-1.5 rounded-full bg-bx-primary py-2.5 text-[11px] font-bold text-white shadow-md shadow-bx-primary/30 transition hover:brightness-110"
          >
            <PhoneCall size={12} />
            <span>{data.cta.label}</span>
          </button>
        </div>
      </div>
    </motion.div>
  )
}

export default function WhyPillars({ data }: { data: WhyData }) {
  const [activePillar, setActivePillar] = useState(0)

  return (
    <section id="why" className="relative overflow-hidden bg-bx-tint py-20 lg:py-28">
      {/* 90% width container with top space for the pop-out phone overhang */}
      <div className="relative mx-auto w-full px-4 pt-16 md:px-6 lg:max-w-[90%] lg:px-8 lg:pt-28">
        {/* Pop-Out Banner Card */}
        <div className="relative rounded-[36px] bg-gradient-to-br from-bx-primary via-bx-primary to-bx-deep px-6 py-10 text-white shadow-[0_32px_70px_-25px_rgb(var(--bx-primary)/0.65)] md:px-12 md:py-12 lg:rounded-[48px] lg:px-16 lg:py-12">
          {/* Ambient Glow inside Banner */}
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0 overflow-hidden rounded-[inherit]"
          >
            <div className="absolute -left-16 -top-24 h-80 w-80 rounded-full bg-white/15 blur-3xl" />
            <div className="absolute -bottom-24 right-10 h-72 w-72 rounded-full bg-black/15 blur-3xl" />
          </div>

          <div className="relative grid items-center gap-10 lg:grid-cols-[340px_1fr] lg:gap-14">
            {/* Left: Deeper Negative Margins (-my-36) for Stronger Pop-Out */}
            <div className="relative z-10 -mt-24 md:-mt-28 lg:-my-36">
              <PhoneMockup
                data={data}
                activePillar={activePillar}
                onSelectPillar={setActivePillar}
              />
            </div>

            {/* Right: Headline, Supporting Copy & Action Buttons */}
            <div className="text-center lg:text-left">
              <span className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-white backdrop-blur-sm">
                <Sparkles size={13} />
                {data.eyebrow.label}
              </span>

              <h2 className="mt-5 text-3xl font-extrabold leading-[1.12] tracking-tight text-white md:text-5xl lg:text-[48px]">
                {data.title}
              </h2>

              <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-white/85 lg:mx-0">
                {data.pillars[activePillar]?.body ??
                  'We architect mobile apps alongside the APIs, admin tools, and web journeys your business already runs on.'}
              </p>

              <div className="mt-8 flex flex-wrap items-center justify-center gap-4 lg:justify-start">
                <Button cta={data.cta} variant="light" />
              </div>
            </div>
          </div>
        </div>

        {/* Bottom 4-Pillar Grid (with extra top margin to clear the protruding phone bottom) */}
        <div className="mt-16 grid gap-6 md:grid-cols-2 lg:mt-32 lg:grid-cols-4 lg:gap-7">
          {data.pillars.map((p, i) => {
            const active = activePillar === i
            return (
              <Reveal key={p.lead} delay={i * 0.07}>
                <button
                  type="button"
                  onClick={() => setActivePillar(i)}
                  className={cx(
                    'h-full w-full rounded-3xl border p-6 text-left transition duration-300',
                    active
                      ? '-translate-y-1 border-bx-primary bg-white shadow-[0_24px_50px_-28px_rgb(var(--bx-primary)/0.55)]'
                      : 'border-bx-line bg-white/85 hover:-translate-y-1 hover:border-bx-primary/40 hover:bg-white'
                  )}
                >
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-sm font-bold text-bx-primary">
                      0{i + 1}
                    </span>
                    {active && (
                      <span className="h-2 w-2 rounded-full bg-bx-primary" />
                    )}
                  </div>
                  <h3 className="mt-3 text-lg font-bold leading-snug text-bx-ink">
                    {p.lead}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-bx-muted">
                    {p.body}
                  </p>
                </button>
              </Reveal>
            )
          })}
        </div>

        {/* Locality Footer Note */}
        <Reveal className="mt-6 text-center text-xs text-bx-muted">
          Serving teams across {data.localities.areas.join(', ')} —{' '}
          {/* <TextLink href={data.localities.link.href}>
            explore {data.localities.link.label}
          </TextLink> */}
          .
        </Reveal>
      </div>
    </section>
  )
}