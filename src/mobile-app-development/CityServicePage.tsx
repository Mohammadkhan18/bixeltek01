'use client'
import { useMemo, type ReactNode } from 'react'
import type { PageData } from './data/types'
import { PageCtx } from './lib/context'
import { buildSchema } from './lib/schema'
import { DEFAULT_TEMPLATE, TEMPLATES, type SectionKey } from './templates/registry'
import './theme.css'

import Hero from './components/sections/Hero'
import TrustBar from './components/sections/TrustBar'
import AppTypesShowcase from './components/sections/AppTypesShowcase'
import DecisionSplit from './components/sections/DecisionSplit'
import BentoServices from './components/sections/BentoServices'
import RouteSelector from './components/sections/RouteSelector'
import StackedTriggers from './components/sections/StackedTriggers'
import ProcessTimeline from './components/sections/ProcessTimeline'
import LaunchChecklist from './components/sections/LaunchChecklist'
import WhyPillars from './components/sections/WhyPillars'
import ProofWall from './components/sections/ProofWall'
import ConnectedRail from './components/sections/ConnectedRail'
import FaqSplit from './components/sections/FaqSplit'
import FinalCta from './components/sections/FinalCta'

export interface CityServicePageProps {
  data: PageData
  /** Template id from templates/registry.ts */
  template?: string
  /** Open your BookingModal here. `source` = which CTA fired. */
  onBook: (source?: string) => void
  /** Your existing shared sections, e.g. { 'slot:logos': <ClientLogoMarquee/>, 'slot:techStack': <TechStack/> } */
  slots?: Partial<Record<SectionKey, ReactNode>>
  /** Show yellow PLACEHOLDER tags. Default: true outside production. */
  showPlaceholders?: boolean
}

export default function CityServicePage({ data, template = DEFAULT_TEMPLATE, onBook, slots = {}, showPlaceholders }: CityServicePageProps) {
  const t = TEMPLATES[template] ?? TEMPLATES[DEFAULT_TEMPLATE]
  const show = showPlaceholders ?? (typeof process !== 'undefined' ? process.env.NODE_ENV !== 'production' : true)
  const ctx = useMemo(() => ({ contact: data.contact, onBook, showPlaceholders: show }), [data.contact, onBook, show])
  const schema = useMemo(() => buildSchema(data), [data])

  const render = (k: SectionKey): ReactNode => {
    if (slots[k]) return slots[k]
    switch (k) {
      case 'hero': return <Hero data={data.hero} breadcrumb={data.breadcrumb} />
      case 'appTypes': return data.appTypes ? <AppTypesShowcase data={data.appTypes} /> : null
      case 'decision': return data.decision ? <DecisionSplit data={data.decision} /> : null
      case 'services': return <BentoServices data={data.services} />
      case 'route': return <RouteSelector data={data.route} />
      case 'timing': return <StackedTriggers data={data.timing} />
      case 'process': return <ProcessTimeline data={data.process} />
      case 'launch': return <LaunchChecklist data={data.launch} />
      case 'why': return <WhyPillars data={data.why} />
      case 'proof': return <ProofWall data={data.proof} />
      case 'connected': return <ConnectedRail data={data.connected} />
      case 'faq': return <FaqSplit data={data.faq} />
      case 'finalCta': return <FinalCta data={data.finalCta} contact={data.contact} />
      default: return slots[k] ?? null
    }
  }

  return (
    <PageCtx.Provider value={ctx}>
      {schema.map((s, i) => <script key={i} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(s) }} />)}
      <main className="bx-city-page bg-white font-poppins text-bx-ink antialiased">
        {t.order.map((k) => <div key={k}>{render(k)}</div>)}
      </main>
    </PageCtx.Provider>
  )
}
