'use client'
import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Plus } from 'lucide-react'
import type { FaqData } from '../../data/types'
import { Button, EyebrowPill, Reveal, Section, cx } from '../ui/primitives'

export default function FaqSplit({ data }: { data: FaqData }) {
  const [open, setOpen] = useState<number | null>(0)
  return (
    <Section id="faq">
      <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr]">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <Reveal>
            <EyebrowPill e={data.eyebrow} />
            <h2 className="mt-5 text-3xl font-bold leading-[1.22] tracking-tight text-bx-ink sm:text-4xl">{data.title}</h2>
            <div className="mt-8 rounded-3xl border border-bx-line bg-bx-tint p-6">
              <b className="text-lg text-bx-ink">{data.helpTitle}</b>
              <p className="mt-2 text-sm text-bx-muted">{data.helpBody}</p>
              <div className="mt-5"><Button cta={data.helpCta} /></div>
            </div>
          </Reveal>
        </div>
        <div className="space-y-3">
          {data.items.map((f, i) => {
            const on = open === i
            return (
              <Reveal key={f.q} delay={i * 0.04}>
                <div className={cx('rounded-2xl border transition-colors', on ? 'border-bx-primary/50 bg-bx-soft/50' : 'border-bx-line bg-white')}>
                  <h3>
                    <button aria-expanded={on} onClick={() => setOpen(on ? null : i)} className="flex w-full items-center gap-4 p-5 text-left">
                      <span className="font-mono text-xs font-bold text-bx-primary">{String(i + 1).padStart(2, '0')}</span>
                      <span className="flex-1 font-semibold text-bx-ink">{f.q}</span>
                      <span className={cx('grid h-8 w-8 place-items-center rounded-full transition', on ? 'rotate-45 bg-bx-primary text-white' : 'bg-bx-tint text-bx-deep')}><Plus size={16} /></span>
                    </button>
                  </h3>
                  <AnimatePresence initial={false}>
                    {on && (
                      <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="overflow-hidden">
                        <p className="px-5 pb-5 pl-[3.6rem] text-sm leading-relaxed text-bx-muted sm:text-base">{f.a}</p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </Reveal>
            )
          })}
        </div>
      </div>
    </Section>
  )
}
