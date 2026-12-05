'use client'
import { useCallback, useEffect, useRef, useState } from 'react'
import { motion } from 'framer-motion'
import { Hand, Wrench } from 'lucide-react'
import type { ProcessData } from '../../data/types'
import { Button, Reveal, Section, SectionHeading } from '../ui/primitives'

/**
 * Pinboard. Each stage is a pinned card; one string runs pin to pin.
 * The string is computed from the real card positions (measured, not hard-coded), so it stays attached
 * at every screen size:  1 column (mobile)  ->  2 columns (tablet)  ->  3 columns (desktop).
 * Rows snake (left to right, then right to left) so every step is next to the one before it.
 */
const TILT = [-2.5, 2, -1.5, 2.5, -2, 1.5] // degrees, per card
// Grid placement per card, written out in full so Tailwind can see every class (6 stages)
const MD = ['md:col-start-1 md:row-start-1', 'md:col-start-2 md:row-start-1', 'md:col-start-2 md:row-start-2', 'md:col-start-1 md:row-start-2', 'md:col-start-1 md:row-start-3', 'md:col-start-2 md:row-start-3']
const LG = ['lg:col-start-1 lg:row-start-1', 'lg:col-start-2 lg:row-start-1 lg:mt-12', 'lg:col-start-3 lg:row-start-1', 'lg:col-start-3 lg:row-start-2', 'lg:col-start-2 lg:row-start-2 lg:mt-12', 'lg:col-start-1 lg:row-start-2']

type Pt = { x: number; y: number; w: number }

function buildPath(pts: Pt[], wrapW: number, cols: number) {
  let d = ''
  pts.forEach((q, i) => {
    if (i === 0) { d = `M${q.x} ${q.y}`; return }
    const p = pts[i - 1]
    const dx = q.x - p.x, dy = q.y - p.y
    if (Math.abs(dx) > Math.abs(dy) * 1.2) {
      // neighbours in the same row: string arcs up and over the gap
      const c = { x: (p.x + q.x) / 2, y: Math.min(p.y, q.y) - 64 }
      d += ` Q${c.x} ${c.y} ${q.x} ${q.y}`
    } else {
      // next row: loop around the outside edge (tablet/desktop) or a gentle wave (single column)
      const side = cols === 1 ? (i % 2 ? 1 : -1) : p.x > wrapW / 2 ? 1 : -1
      const off = cols === 1 ? 26 : (p.w / 2 + 36) / 0.75
      d += ` C${p.x + side * off} ${p.y + dy * 0.15} ${q.x + side * off} ${q.y - dy * 0.15} ${q.x} ${q.y}`
    }
  })
  return d
}

export default function ProcessPinboard({ data }: { data: ProcessData }) {
  const wrap = useRef<HTMLDivElement>(null)
  const cards = useRef<(HTMLElement | null)[]>([])
  const [d, setD] = useState('')

  const measure = useCallback(() => {
    const w = wrap.current
    if (!w) return
    const cols = window.innerWidth >= 1024 ? 3 : window.innerWidth >= 768 ? 2 : 1
    const pts: Pt[] = []
    cards.current.forEach((a, i) => {
      if (!a) return
      // Layout position of the pin (top-centre of the card), then rotated by the card's tilt around its centre.
      const h = a.offsetHeight
      const th = ((TILT[i % TILT.length] ?? 0) * Math.PI) / 180
      const vy = -h / 2 + 2
      pts.push({ x: a.offsetLeft + a.offsetWidth / 2 - vy * Math.sin(th), y: a.offsetTop + h / 2 + vy * Math.cos(th), w: a.offsetWidth })
    })
    setD(pts.length > 1 ? buildPath(pts, w.clientWidth, cols) : '')
  }, [])

  useEffect(() => {
    measure()
    const ro = new ResizeObserver(measure)
    if (wrap.current) ro.observe(wrap.current)
    cards.current.forEach((c) => c && ro.observe(c))
    document.fonts?.ready.then(measure)
    return () => ro.disconnect()
  }, [measure, data.stages.length])

  return (
    <Section id="process" tone="tint">
      <SectionHeading eyebrow={data.eyebrow} title={data.title} />

      <div className="relative left-1/2 mt-14 w-[min(90vw,1440px)] -translate-x-1/2">
        <div ref={wrap} className="relative pt-8 md:pt-16">
          <div aria-hidden className="bx-grid-bg pointer-events-none absolute inset-0 opacity-40 [mask-image:radial-gradient(ellipse_at_center,black,transparent_80%)]" />

          {/* the string: same size as the wrapper, so coordinates are plain pixels */}
          <svg aria-hidden className="pointer-events-none absolute inset-0 z-0 h-full w-full overflow-visible">
            <motion.path
              d={d} fill="none" stroke="rgb(var(--bx-ink))" strokeOpacity=".65" strokeWidth="2" strokeLinecap="round"
              initial={{ pathLength: 0 }} whileInView={{ pathLength: 1 }} viewport={{ once: true, margin: '-100px' }} transition={{ duration: 2, delay: 0.5, ease: 'easeInOut' }}
            />
          </svg>

          <ol className="grid gap-y-14 md:grid-cols-2 md:gap-x-8 lg:grid-cols-3 lg:gap-x-12 lg:gap-y-16">
            {data.stages.map((s, i) => (
              <li key={s.name} className={`flex justify-center ${MD[i] ?? ''} ${LG[i] ?? ''}`}>
                <motion.article
                  ref={(el) => { cards.current[i] = el }}
                  initial={{ opacity: 0, y: -30, rotate: (TILT[i % TILT.length] ?? 0) * 2.5 }}
                  whileInView={{ opacity: 1, y: 0, rotate: TILT[i % TILT.length] ?? 0 }}
                  viewport={{ once: true, margin: '-60px' }}
                  transition={{ type: 'spring', stiffness: 120, damping: 14, delay: (i % 3) * 0.1 }}
                  className="relative z-10 flex w-full max-w-sm flex-col rounded-[28px] bg-bx-primary p-3 shadow-[0_28px_50px_-28px_rgb(var(--bx-primary)/.8)]"
                >
                  {/* pin */}
                  <span aria-hidden className="absolute -top-3 left-1/2 z-20 h-7 w-7 -translate-x-1/2 rounded-full bg-bx-pink shadow-[0_6px_10px_-2px_rgb(0_0_0/.35)]">
                    <span className="absolute left-1.5 top-1.5 h-2 w-2 rounded-full bg-white/70" />
                  </span>

                  <div className="flex flex-1 flex-col overflow-hidden rounded-[20px] bg-white">
                    <div className="flex-1 p-5 pt-6">
                      <p className="flex items-center gap-2 text-xs font-semibold text-bx-muted"><Wrench size={13} />What happens</p>
                      <p className="mt-2 text-[15px] leading-relaxed text-bx-ink">{s.happens}</p>
                    </div>
                    <div className="bg-bx-soft p-5">
                      <p className="flex items-center gap-2 text-xs font-semibold text-bx-deep"><Hand size={13} />What you decide</p>
                      <p className="mt-2 text-[15px] font-semibold leading-snug text-bx-deep">{s.decide}</p>
                    </div>
                  </div>

                  <h3 className="flex items-baseline justify-between px-3 pb-2 pt-4 text-xl font-bold tracking-tight text-white">
                    {s.name}
                    <span className="text-sm font-semibold text-white/60">{String(i + 1).padStart(2, '0')}</span>
                  </h3>
                </motion.article>
              </li>
            ))}
          </ol>
        </div>
      </div>

      <Reveal className="mt-14 flex justify-center"><Button cta={data.cta} variant="dark" size="lg" /></Reveal>
    </Section>
  )
}