'use client'
import { ArrowUpRight } from 'lucide-react'
import type { Contact, FinalCtaData } from '../../data/types'
import { ICONS } from '../../lib/icons'
import { Button, EyebrowPill, GlowBlob, Reveal } from '../ui/primitives'

export default function FinalCta({ data, contact }: { data: FinalCtaData; contact: Contact }) {
  const tiles = [
    { icon: ICONS.phone, k: 'Call', v: contact.phoneDisplay, href: contact.phoneTel },
    { icon: ICONS.message, k: 'WhatsApp', v: contact.whatsapp.replace('https://', ''), href: contact.whatsapp, ext: true },
    { icon: ICONS.mail, k: 'Email', v: contact.email, href: `mailto:${contact.email}` },
  ]
  return (
    <section id="start" className="bg-white px-4 py-20 sm:px-6 lg:py-28">
      <Reveal className="relative mx-auto max-w-6xl overflow-hidden rounded-[40px] bg-gradient-to-br from-bx-primary via-bx-deep to-bx-night p-8 text-center text-white sm:p-16">
        <div aria-hidden className="bx-grid-bg absolute inset-0 opacity-30 [mask-image:radial-gradient(ellipse_at_center,black,transparent_75%)]" />
        <GlowBlob className="-bottom-24 left-1/4 h-56 w-80 bg-bx-primary/60" />
        <div className="relative">
          <EyebrowPill e={data.eyebrow} dark />
          <h2 className="mx-auto mt-6 max-w-3xl text-3xl font-extrabold leading-[1.22] tracking-tight sm:text-5xl">{data.title}</h2>
          <p className="mx-auto mt-5 max-w-2xl text-white/75 sm:text-lg">{data.body}</p>
          <div className="mt-9"><Button cta={data.primary} variant="light" size="lg" /></div>
          <div className="mx-auto mt-12 grid max-w-3xl gap-3 sm:grid-cols-3">
            {tiles.map((t) => (
              <a key={t.k} href={t.href} {...(t.ext ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                className="group rounded-2xl border border-white/15 bg-white/10 p-4 text-left backdrop-blur transition hover:bg-white/20">
                <span className="flex items-center justify-between"><t.icon size={18} /><ArrowUpRight size={16} className="opacity-50 transition group-hover:opacity-100" /></span>
                <b className="mt-3 block text-xs uppercase tracking-widest text-white/60">{t.k}</b>
                <span className="block truncate text-sm font-semibold">{t.v}</span>
              </a>
            ))}
          </div>
        </div>
      </Reveal>
    </section>
  )
}
