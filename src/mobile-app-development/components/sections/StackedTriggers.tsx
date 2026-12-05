'use client'
import { motion } from 'framer-motion'
import type { TimingData } from '../../data/types'
import { ICONS } from '../../lib/icons'
import { Reveal, Section, EyebrowPill } from '../ui/primitives'

/**
 * Zigzag path of glowing diamond tiles (desktop), vertical path on mobile.
 * Colours run from --bx-primary to --bx-pink along the path, so it stays in the site theme.
 */
export default function TimingPath({ data }: { data: TimingData }) {
  const n = data.items.length
  const colour = (i: number) => `color-mix(in srgb, rgb(var(--bx-pink)) ${n > 1 ? Math.round((i / (n - 1)) * 100) : 0}%, rgb(var(--bx-primary)))`

  // Zigzag through the centre of each column: top row at y=56, lower row at y=168 (px, matches the 7rem offset below)
  const points = data.items.map((_, i) => `${((i + 0.5) * 100) / n},${i % 2 ? 168 : 56}`).join(' ')

  return (
    <Section id="timing">
      <div className="relative left-1/2 w-[min(90vw,1440px)] -translate-x-1/2">
        <Reveal>
          <EyebrowPill e={data.eyebrow} />
          <h2 className="mt-5 max-w-3xl text-3xl font-bold leading-[1.2] tracking-tight text-bx-ink sm:text-4xl lg:text-[48px]">{data.title}</h2>
        </Reveal>

        <div className="relative mt-14 lg:mt-20">
          {/* the path behind the tiles */}
          <svg aria-hidden viewBox={`0 0 100 224`} preserveAspectRatio="none" className="pointer-events-none absolute inset-x-0 top-0 hidden h-56 w-full lg:block">
            <motion.polyline
              points={points} fill="none" stroke="rgb(var(--bx-soft))" strokeWidth="18" strokeLinecap="round" strokeLinejoin="round" vectorEffect="non-scaling-stroke"
              initial={{ pathLength: 0 }} whileInView={{ pathLength: 1 }} viewport={{ once: true, margin: '-80px' }} transition={{ duration: 1.4, ease: 'easeInOut' }}
            />
          </svg>

          <ol className="relative grid gap-0 lg:[grid-template-columns:repeat(var(--n),minmax(0,1fr))]" style={{ '--n': n } as React.CSSProperties}>
            {data.items.map((it, i) => {
              const Icon = ICONS[it.icon]
              return (
                <motion.li
                  key={it.lead}
                  initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-60px' }} transition={{ duration: 0.5, delay: i * 0.14 }}
                  style={{ '--c': colour(i) } as React.CSSProperties}
                  className={`relative flex gap-5 pb-10 last:pb-0 lg:flex-col lg:items-center lg:gap-0 lg:px-3 lg:pb-0 lg:text-center ${i % 2 ? 'lg:mt-28' : ''}`}
                >
                  {/* mobile connector */}
                  {i < n - 1 && <span aria-hidden className="absolute left-10 top-20 bottom-0 w-px -translate-x-1/2 bg-bx-line lg:hidden" />}

                  {/* diamond tile */}
                  <motion.div whileHover={{ y: -6 }} className="relative h-20 w-20 shrink-0 lg:h-28 lg:w-28">
                    <span aria-hidden className="absolute -bottom-1 left-1/2 h-7 w-16 -translate-x-1/2 rounded-full bg-[var(--c)] opacity-60 blur-xl lg:-bottom-3 lg:w-20" />
                    <span aria-hidden className="absolute inset-[18%] rounded-[28%] border border-bx-line bg-white shadow-[0_10px_30px_-12px_rgb(var(--bx-ink)/.25)]" style={{ transform: 'scaleY(.82) rotate(45deg)' }} />
                    <span className="absolute inset-0 grid place-items-center text-[var(--c)]"><Icon size={26} strokeWidth={1.6} /></span>
                    <span aria-hidden className="absolute -left-1 top-0 text-2xl font-extrabold italic text-[var(--c)] lg:-left-2 lg:text-3xl">{String(i + 1).padStart(2, '0')}</span>
                  </motion.div>

                  <div className="min-w-0 lg:mt-7">
                    <span aria-hidden className="mb-3 hidden h-[3px] w-10 rounded-full bg-[var(--c)] lg:mx-auto lg:block" />
                    <h3 className="text-lg font-bold leading-snug text-bx-ink">{it.lead}</h3>
                    <p className="mt-2 text-[15px] leading-relaxed text-bx-muted">{it.body}</p>
                  </div>
                </motion.li>
              )
            })}
          </ol>
        </div>
      </div>
    </Section>
  )
}