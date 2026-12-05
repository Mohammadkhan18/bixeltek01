/**
 * A template = an ordered list of section keys. Pick one per service in the page data / route.
 * `slot:*` keys are where YOUR existing shared components get dropped in (see CityServicePage `slots` prop).
 * Adding a new template = adding an entry here. Adding a new section = one component + one case in CityServicePage.
 */
export type SectionKey =
  | 'hero' | 'trust' | 'appTypes' | 'decision' | 'services' | 'route' | 'timing' | 'process' | 'launch'
  | 'why' | 'proof' | 'connected' | 'faq' | 'finalCta'
  | 'slot:logos' | 'slot:techStack' | 'slot:industries'

export interface Template { id: string; label: string; order: SectionKey[] }

export const TEMPLATES: Record<string, Template> = {
  /** Decision-heavy services (apps, software, platforms): the full flow. */
  'consult-build': {
    id: 'consult-build', label: 'Consult + Build (full)',
    order: ['hero', 'trust', 'slot:logos', 'appTypes', 'services', 'why', 'route', 'timing', 'slot:techStack', 'process', 'launch', 'proof', 'connected', 'faq', 'finalCta'],
  },
  /** Lean variant for simpler services (e.g. city SEO / ads pages): fewer steps, proof earlier. */
  'lean-growth': {
    id: 'lean-growth', label: 'Lean Growth',
    order: ['hero', 'trust', 'slot:logos', 'services', 'proof', 'process', 'why', 'slot:industries', 'faq', 'finalCta'],
  },
}
export const DEFAULT_TEMPLATE = 'consult-build'
