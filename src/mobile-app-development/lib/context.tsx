'use client'
import { createContext, useContext } from 'react'
import type { Contact, Cta } from '../data/types'

export interface PageCtxValue {
  contact: Contact
  /** Wire this to your BookingModal. `source` tells you which CTA opened it (for tracking). */
  onBook: (source?: string) => void
  /** Show yellow PLACEHOLDER tags on temp content. Pass false in production. */
  showPlaceholders: boolean
}
export const PageCtx = createContext<PageCtxValue | null>(null)
export function usePage() {
  const v = useContext(PageCtx)
  if (!v) throw new Error('Wrap sections in <CityServicePage> (PageCtx missing)')
  return v
}
export function resolveCta(cta: Cta, ctx: PageCtxValue): { href?: string; onClick?: () => void; external?: boolean } {
  switch (cta.kind) {
    case 'book': return { onClick: () => ctx.onBook(cta.source) }
    case 'whatsapp': return { href: cta.href ?? ctx.contact.whatsapp, external: true }
    case 'tel': return { href: cta.href ?? ctx.contact.phoneTel }
    case 'email': return { href: cta.href ?? `mailto:${ctx.contact.email}` }
    default: return { href: cta.href }
  }
}
