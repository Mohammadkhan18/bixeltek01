'use client'
import { motion } from 'framer-motion'
import type { ReactNode } from 'react'
import { ArrowRight, ArrowUpRight } from 'lucide-react'
import { ICONS } from '../../lib/icons'
import { resolveCta, usePage } from '../../lib/context'
import type { Cta, Eyebrow as EyebrowT } from '../../data/types'

export const cx = (...a: (string | false | undefined | null)[]) => a.filter(Boolean).join(' ')

export function Reveal({ children, delay = 0, className, y = 22 }: { children: ReactNode; delay?: number; className?: string; y?: number }) {
  return (
    <motion.div className={className} initial={{ opacity: 0, y }} whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }} transition={{ duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] }}>
      {children}
    </motion.div>
  )
}

export function EyebrowPill({ e, dark }: { e: EyebrowT; dark?: boolean }) {
  const Icon = e.icon ? ICONS[e.icon] : null
  return (
    <span className={cx('inline-flex items-center gap-2 rounded-full border px-3 py-1.5 text-[11px] font-semibold uppercase tracking-[0.14em] backdrop-blur',
      dark ? 'border-white/15 bg-white/5 text-white/80' : 'border-bx-line bg-white/80 text-bx-deep')}>
      {Icon && <span className={cx('grid h-5 w-5 place-items-center rounded-md', dark ? 'bg-white/10' : 'bg-bx-primary text-white')}><Icon size={12} /></span>}
      {e.label}
    </span>
  )
}

/** Hand-off point for the shared look of every section heading. */
export function SectionHeading({ eyebrow, title, intro, align = 'center', dark, className }: {
  eyebrow: EyebrowT; title: string; intro?: string; align?: 'center' | 'left'; dark?: boolean; className?: string
}) {
  return (
    <Reveal className={cx(align === 'center' ? 'mx-auto text-center' : 'text-left', 'max-w-4xl', className)}>
      <EyebrowPill e={eyebrow} dark={dark} />
      <h2 className={cx('mt-5 text-3xl font-extrabold leading-[1.14] tracking-tight sm:text-4xl md:text-5xl lg:text-[54px]', dark ? 'text-white' : 'text-bx-ink')}>{title}</h2>
      {intro && <p className={cx('mx-auto mt-4 max-w-3xl text-base leading-relaxed sm:text-lg', dark ? 'text-white/65' : 'text-bx-muted')}>{intro}</p>}
    </Reveal>
  )
}

export function Section({ id, children, className, tone = 'light' }: { id?: string; children: ReactNode; className?: string; tone?: 'light' | 'tint' | 'dark' }) {
  return (
    <section id={id} className={cx('relative overflow-hidden px-4 py-20 sm:px-6 lg:py-28',
      tone === 'dark' ? 'bg-bx-night text-white' : tone === 'tint' ? 'bg-bx-tint' : 'bg-white', className)}>
      <div className="relative mx-auto max-w-6xl">{children}</div>
    </section>
  )
}

export function Button({ cta, variant = 'primary', className, size = 'md' }: { cta: Cta; variant?: 'primary' | 'ghost' | 'light' | 'dark'; className?: string; size?: 'md' | 'lg' }) {
  const ctx = usePage()
  const { href, onClick, external } = resolveCta(cta, ctx)
  const base = cx('group inline-flex items-center justify-center gap-2 rounded-full font-semibold transition-all duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-bx-primary focus-visible:ring-offset-2',
    size === 'lg' ? 'px-7 py-4 text-base' : 'px-5 py-3 text-sm',
    variant === 'primary' && 'bg-bx-primary text-white shadow-[0_10px_30px_-8px_rgb(var(--bx-primary)/.65)] hover:-translate-y-0.5 hover:bg-bx-deep',
    variant === 'ghost' && 'border border-bx-line bg-white text-bx-ink hover:border-bx-primary/50 hover:text-bx-deep',
    variant === 'light' && 'bg-white text-bx-deep shadow-lg hover:-translate-y-0.5',
    variant === 'dark' && 'bg-bx-ink text-white hover:-translate-y-0.5 hover:bg-bx-night', className)
  const Arrow = external ? ArrowUpRight : ArrowRight
  const inner = <>{cta.label}<Arrow size={16} className="transition-transform duration-300 group-hover:translate-x-0.5" /></>
  if (onClick) return <button type="button" onClick={onClick} className={base}>{inner}</button>
  return <a href={href} className={base} {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}>{inner}</a>
}

export function TextLink({ href, children, dark }: { href: string; children: ReactNode; dark?: boolean }) {
  return <a href={href} className={cx('font-semibold underline decoration-2 underline-offset-4 transition-colors', dark ? 'text-white decoration-white/40 hover:decoration-white' : 'text-bx-deep decoration-bx-primary/30 hover:decoration-bx-primary')}>{children}</a>
}

export function PlaceholderTag({ show, className }: { show?: boolean; className?: string }) {
  const { showPlaceholders } = usePage()
  if (!show || !showPlaceholders) return null
  return <span className={cx('pointer-events-none rounded bg-amber-300 px-1.5 py-0.5 text-[9px] font-extrabold uppercase tracking-wider text-amber-950', className)}>Placeholder</span>
}

export function GlowBlob({ className }: { className?: string }) {
  return <div aria-hidden className={cx('pointer-events-none absolute rounded-full blur-3xl', className)} />
}
