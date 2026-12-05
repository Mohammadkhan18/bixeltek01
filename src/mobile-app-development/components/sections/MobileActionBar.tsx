'use client'
import { MessageCircle, Phone } from 'lucide-react'
import type { Contact } from '../../data/types'

/** Doc requirement: sticky Call + WhatsApp bar on mobile. */
export default function MobileActionBar({ contact }: { contact: Contact }) {
  return (
    <div className="fixed inset-x-0 bottom-0 z-40 grid grid-cols-2 gap-2 border-t border-bx-line bg-white/95 p-3 backdrop-blur md:hidden">
      <a href={contact.phoneTel} className="flex items-center justify-center gap-2 rounded-full bg-bx-ink py-3 text-sm font-semibold text-white"><Phone size={16} />Call</a>
      <a href={contact.whatsapp} target="_blank" rel="noopener noreferrer" className="flex items-center justify-center gap-2 rounded-full bg-emerald-500 py-3 text-sm font-semibold text-white"><MessageCircle size={16} />WhatsApp</a>
    </div>
  )
}
