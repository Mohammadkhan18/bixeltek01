'use client'
import { useState } from 'react'
import { motion } from 'framer-motion'
import { AlertTriangle, Check, GitFork, X } from 'lucide-react'
import type { DecisionData } from '../../data/types'
import { Button, Reveal, Section, SectionHeading, cx } from '../ui/primitives'

/**
 * "Do I need X or Y?" – a fork in the road.
 *
 * One question at the top splits into the situations. Both answers stay on screen (no hidden tab),
 * and you pick the one that sounds like you: the picked card fills with the brand gradient, its branch
 * turns solid, and the other drops back. The cost of choosing wrong sits underneath as a dark band.
 * Works for 2–3 options.
 */
export default function DecisionSplit({ data }: { data: DecisionData }) {
  const [i, setI] = useState(0)
  const n = data.options.length

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft' && e.key !== 'ArrowDown' && e.key !== 'ArrowUp') return
    e.preventDefault()
    const d = e.key === 'ArrowRight' || e.key === 'ArrowDown' ? 1 : -1
    const next = (i + d + n) % n
    setI(next)
    document.getElementById(`decision-opt-${next}`)?.focus()
  }

  return (
    <Section id="decision" tone="tint">
      <SectionHeading eyebrow={data.eyebrow} title={data.title} intro={data.intro} />

      <div className="mt-14">
        {/* ── root of the fork ── */}
        <Reveal>
          <div className="relative z-10 mx-auto flex w-fit items-center gap-2.5 rounded-full border border-bx-line bg-white py-2 pl-2 pr-5 shadow-[0_14px_30px_-16px_rgb(var(--bx-primary)/.45)]">
            <span className="grid h-9 w-9 place-items-center rounded-full bg-bx-primary text-white">
              <GitFork size={16} className="rotate-180" />
            </span>
            <span className="text-sm font-semibold text-bx-ink">Which sounds like you?</span>
          </div>
        </Reveal>

        {/* branches (md+) */}
        <svg viewBox="0 0 100 36" preserveAspectRatio="none" fill="none" aria-hidden className="-mt-px hidden h-14 w-full md:block">
          {data.options.map((o, idx) => {
            const x = ((idx + 0.5) / n) * 100
            const on = idx === i
            return (
              <path
                key={o.id}
                d={`M50 0 C 50 22, ${x} 14, ${x} 36`}
                strokeWidth={on ? 2 : 1.5}
                strokeDasharray={on ? undefined : '4 5'}
                strokeLinecap="round"
                vectorEffect="non-scaling-stroke"
                className={cx('transition-all duration-500', on ? 'stroke-bx-primary' : 'stroke-bx-muted/40')}
              />
            )
          })}
        </svg>
        <span aria-hidden className="mx-auto block h-8 w-px border-l border-dashed border-bx-muted/40 md:hidden" />

        {/* ── the situations ── */}
        <div
          role="radiogroup"
          aria-label={data.title}
          onKeyDown={onKeyDown}
          className={cx('grid gap-5', n === 3 ? 'md:grid-cols-3' : 'md:grid-cols-2')}
        >
          {data.options.map((o, idx) => {
            const on = idx === i
            return (
              <Reveal key={o.id} delay={idx * 0.08}>
                <div
                  id={`decision-opt-${idx}`}
                  role="radio"
                  aria-checked={on}
                  tabIndex={on ? 0 : -1}
                  onClick={() => setI(idx)}
                  className={cx(
                    'group relative flex h-full cursor-pointer flex-col overflow-hidden rounded-[28px] border p-7 outline-none transition-all duration-500 focus-visible:ring-2 focus-visible:ring-bx-primary focus-visible:ring-offset-2 sm:p-9',
                    on
                      ? 'border-transparent text-white shadow-[0_40px_80px_-36px_rgb(var(--bx-primary)/.7)]'
                      : 'border-bx-line bg-white text-bx-ink hover:-translate-y-1 hover:border-bx-primary/40 hover:shadow-[0_24px_60px_-34px_rgb(var(--bx-primary)/.5)]',
                  )}
                >
                  {/* gradient fill slides to whichever card is picked */}
                  {on && (
                    <motion.span
                      layoutId="decisionFill"
                      transition={{ type: 'spring', stiffness: 260, damping: 30 }}
                      className="absolute inset-0 -z-0 bg-gradient-to-br from-bx-primary to-bx-deep"
                    />
                  )}
                  {on && <span aria-hidden className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full bg-white/15 blur-3xl" />}

                  {/* ghost letter */}
                  <span
                    aria-hidden
                    className={cx(
                      'pointer-events-none absolute -bottom-8 right-4 select-none text-[10rem] font-extrabold leading-none tracking-tighter transition-colors duration-500',
                      on ? 'text-white/[0.09]' : 'text-bx-tint',
                    )}
                  >
                    {String.fromCharCode(65 + idx)}
                  </span>

                  {/* condition */}
                  <div className="relative flex items-start gap-3">
                    <span
                      className={cx(
                        'mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full border-2 transition-all duration-300',
                        on ? 'border-white bg-white text-bx-primary' : 'border-bx-muted/40 text-transparent group-hover:border-bx-primary',
                      )}
                    >
                      <Check size={13} strokeWidth={3.5} />
                    </span>
                    <p className={cx('text-sm font-semibold leading-snug sm:text-base', on ? 'text-white' : 'text-bx-ink')}>{o.toggle}</p>
                  </div>

                  {/* verdict */}
                  <div className="relative mt-8">
                    <p className={cx('text-[11px] font-bold uppercase tracking-widest transition-colors', on ? 'text-white/70' : 'text-bx-primary')}>
                      Verdict
                    </p>
                    <h3 className="mt-2 text-2xl font-extrabold leading-[1.1] tracking-tight sm:text-[34px]">{o.verdict}</h3>
                    <p className={cx('mt-4 max-w-md leading-relaxed transition-colors', on ? 'text-white/85' : 'text-bx-muted')}>{o.body}</p>
                  </div>

                  {/* examples / link */}
                  <div className="relative mt-auto pt-7">
                    {o.examples && (
                      <ul className="flex flex-wrap gap-2">
                        {o.examples.map((e) => (
                          <li
                            key={e}
                            className={cx(
                              'rounded-full border px-3.5 py-1.5 text-sm font-medium transition-colors',
                              on ? 'border-white/25 bg-white/15 text-white' : 'border-bx-line bg-bx-soft/60 text-bx-deep',
                            )}
                          >
                            {e}
                          </li>
                        ))}
                      </ul>
                    )}
                    {o.link && (
                      <p className={cx('text-sm', on ? 'text-white/80' : 'text-bx-muted')}>
                        Start with{' '}
                        <a
                          href={o.link.href}
                          onClick={(e) => e.stopPropagation()}
                          className={cx('font-semibold underline underline-offset-4', on ? 'text-white' : 'text-bx-primary')}
                        >
                          {o.link.label}
                        </a>
                        .
                      </p>
                    )}
                  </div>
                </div>
              </Reveal>
            )
          })}
        </div>

        {/* ── cost of the wrong turn ── */}
        <Reveal delay={0.1}>
          <div className="relative mt-5 overflow-hidden rounded-[28px] bg-bx-night p-7 text-white sm:p-9">
            <div aria-hidden className="absolute -right-16 -top-20 h-56 w-56 rounded-full bg-rose-500/25 blur-3xl" />
            <div className="relative flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
              <div className="flex items-center gap-4">
                <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-rose-500/15 text-rose-300">
                  <AlertTriangle size={22} />
                </span>
                <h3 className="text-xl font-bold sm:text-2xl">{data.riskTitle}</h3>
              </div>
              <div className="shrink-0">
                <Button cta={data.cta} variant="light" />
              </div>
            </div>

            <ul className="relative mt-7 grid gap-3 border-t border-white/10 pt-7 md:grid-cols-2 md:gap-8">
              {data.risks.map((r) => (
                <li key={r} className="flex gap-3 text-white/75">
                  <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-rose-500/20 text-rose-300">
                    <X size={12} strokeWidth={3} />
                  </span>
                  {r}
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
      </div>
    </Section>
  )
}