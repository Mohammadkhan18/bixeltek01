'use client'
import { useId, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowRight, Scale } from 'lucide-react'
import type { RouteData } from '../../data/types'
import { Reveal, Section, SectionHeading, cx } from '../ui/primitives'

/** Line diagram per route. Open, no boxes: just labels joined by theme-coloured lines. */
const STROKE = 'rgb(var(--bx-primary))'
type Kind = 'shared' | 'bridge' | 'split'
const KIND: Record<string, Kind> = { Flutter: 'shared', 'React Native': 'bridge', 'Native development': 'split' }
const CODE: Record<string, string> = { Flutter: 'One Dart codebase', 'React Native': 'One JavaScript codebase' }

function Diagram({ route }: { route: string }) {
  const kind = KIND[route] ?? 'shared'
  const label = 'fill-white text-[15px] font-semibold'
  const dim = 'fill-white/60 text-[13px]'
  const dot = (x: number, y: number) => <circle cx={x} cy={y} r="4" fill={STROKE} />

  if (kind === 'split') {
    return (
      <svg viewBox="0 0 360 150" className="w-full" role="img" aria-label="Two separate codebases, one per platform" fontFamily="inherit">
        <line x1="180" y1="10" x2="180" y2="140" stroke="white" strokeOpacity=".15" strokeDasharray="3 5" />
        {[['Swift', 'iOS app', 90], ['Kotlin', 'Android app', 270]].map(([lang, app, x]) => (
          <g key={app as string} textAnchor="middle">
            <text x={x as number} y="22" className={label}>{lang} codebase</text>
            <line x1={x as number} y1="38" x2={x as number} y2="92" stroke={STROKE} strokeWidth="2" />
            {dot(x as number, 38)}{dot(x as number, 92)}
            <text x={x as number} y="120" className={dim}>{app}</text>
          </g>
        ))}
      </svg>
    )
  }
  const bridge = kind === 'bridge'
  const y1 = bridge ? 92 : 62
  const yEnd = bridge ? 150 : 120
  return (
    <svg viewBox={`0 0 360 ${yEnd + 34}`} className="w-full" role="img" aria-label={bridge ? 'One codebase with native modules where needed, shipping to iOS and Android' : 'One codebase shipping to iOS and Android'} fontFamily="inherit">
      <g textAnchor="middle">
        <text x="180" y="22" className={label}>{CODE[route] ?? 'Shared codebase'}</text>
        <line x1="180" y1="38" x2="180" y2={bridge ? 56 : y1} stroke={STROKE} strokeWidth="2" />
        {dot(180, 38)}
        {bridge && (
          <>
            <text x="180" y="76" className="fill-white/80 text-[13px]">Native modules where needed</text>
            <line x1="82" y1="84" x2="278" y2="84" stroke={STROKE} strokeWidth="1.5" strokeDasharray="4 4" />
            <line x1="180" y1="90" x2="180" y2={y1} stroke={STROKE} strokeWidth="2" />
          </>
        )}
        <path d={`M180 ${y1} V${y1 + 14} H70 V${yEnd - 20} M180 ${y1 + 14} H290 V${yEnd - 20}`} fill="none" stroke={STROKE} strokeWidth="2" />
        {dot(70, yEnd - 20)}{dot(290, yEnd - 20)}
        <text x="70" y={yEnd + 6} className={dim}>iOS app</text>
        <text x="290" y={yEnd + 6} className={dim}>Android app</text>
      </g>
    </svg>
  )
}

/** Pick a situation -> see the likely route + trade-off. Full table stays in the DOM (sr-only) for crawlers. */
export default function RouteSelector({ data }: { data: RouteData }) {
  const [i, setI] = useState(0)
  const uid = useId()
  const o = data.options[i]

  const onKey = (e: React.KeyboardEvent) => {
    const n = data.options.length
    if (e.key === 'ArrowDown' || e.key === 'ArrowRight') { e.preventDefault(); setI((i + 1) % n) }
    if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') { e.preventDefault(); setI((i - 1 + n) % n) }
  }

  return (
    <Section id="technology" tone="dark">
      <div aria-hidden className="bx-grid-bg absolute inset-0 opacity-40 [mask-image:radial-gradient(ellipse_at_center,black,transparent_75%)]" />
      <SectionHeading eyebrow={data.eyebrow} title={data.title} intro={data.intro} dark />

      <div className="relative mt-14 grid gap-12 lg:grid-cols-[1fr_1.1fr] lg:gap-0">
        {/* Situations: a plain list, active row marked by a sliding line */}
        <div role="tablist" aria-label="Your situation" aria-orientation="vertical" onKeyDown={onKey} className="lg:pr-12">
          <p className="text-lg font-semibold text-white">What describes your project best?</p>
          <div className="mt-6 border-t border-white/10">
            {data.options.map((opt, idx) => {
              const active = i === idx
              return (
                <Reveal key={opt.route}>
                  <button
                    role="tab" aria-selected={active} tabIndex={active ? 0 : -1} onClick={() => setI(idx)}
                    className="relative block w-full border-b border-white/10 py-6 pl-6 text-left focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-white"
                  >
                    {active && <motion.span layoutId={`${uid}-bar`} transition={{ type: 'spring', stiffness: 420, damping: 38 }} className="absolute inset-y-0 left-0 w-1 rounded-full bg-bx-primary" />}
                    <span className={cx('text-xl font-semibold leading-snug transition-colors md:text-2xl', active ? 'text-white' : 'text-white/45 hover:text-white/75')}>{opt.situation}</span>
                  </button>
                </Reveal>
              )
            })}
          </div>
        </div>

        {/* Result: open on the page, separated from the list by a single rule */}
        <div role="tabpanel" className="relative lg:border-l lg:border-white/10 lg:pl-12">
          <div aria-hidden className="pointer-events-none absolute -top-10 right-0 h-64 w-64 rounded-full bg-bx-primary/25 blur-3xl" />
          <AnimatePresence mode="wait">
            <motion.div key={o.route} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={{ duration: 0.25 }} className="relative">
              <p className="text-white/55">We would likely start with</p>
              <h3 className="mt-2 text-5xl font-extrabold tracking-tight text-white md:text-6xl">{o.route}</h3>

              <div className="mt-10 max-w-md"><Diagram route={o.route} /></div>

              <div className="mt-10 flex items-start gap-3">
                <Scale size={20} className="mt-1 shrink-0 text-amber-300" />
                <p className="text-lg text-white/85"><span className="font-semibold text-amber-300">Trade-off: </span>{o.tradeoff}</p>
              </div>

              {o.link && (
                <a href={o.link.href} className="group mt-7 inline-flex items-center gap-2 font-semibold text-white underline decoration-white/30 decoration-2 underline-offset-4 hover:decoration-white">
                  {o.link.label}<ArrowRight size={16} className="transition group-hover:translate-x-1" />
                </a>
              )}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      <p className="relative mt-14 text-center text-lg font-medium text-white/80">{data.closing}</p>

      <table className="sr-only"><caption>{data.title}</caption><thead><tr><th>Your situation</th><th>Likely starting point</th><th>Trade-off to weigh</th></tr></thead>
        <tbody>{data.options.map((x) => <tr key={x.route}><td>{x.situation}</td><td>{x.route}</td><td>{x.tradeoff}</td></tr>)}</tbody></table>
    </Section>
  )
}