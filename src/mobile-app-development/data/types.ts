/**
 * Schema for every city x service page. One data file per page; the template decides layout.
 * Anything with `placeholder: true` is TEMP content and must be replaced before launch.
 */
export type IconName =
  | 'compass' | 'layout' | 'smartphone' | 'server' | 'plug' | 'rocket'
  | 'repeat' | 'users' | 'cart' | 'refresh' | 'flask' | 'globe' | 'search'
  | 'megaphone' | 'workflow' | 'apple' | 'play' | 'shield' | 'layers'
  | 'code' | 'map' | 'phone' | 'mail' | 'message' | 'check' | 'star' | 'award' | 'clock' | 'lock' | 'sparkles'
  | 'grid-2x2' | 'shopping-bag' | 'calendar-check' | 'truck' | 'briefcase-business' | 'graduation-cap' | 'store'
  | 'alert-circle' | 'target' | 'flask-conical' | 'monitor-smartphone' | 'network' | 'life-buoy' | 'handshake'
  | 'code-2' | 'refresh-cw' | 'clipboard-check' | 'palette' | 'message-circle'
  | 'file-check' | 'wifi-off' | 'utensils' | 'percent' | 'building-2'

export type CtaKind = 'book' | 'whatsapp' | 'tel' | 'email' | 'link'
export interface Cta { label: string; kind: CtaKind; href?: string; source?: string }
export interface Flag { placeholder?: boolean }

export interface Contact {
  phoneDisplay: string
  phoneTel: string // tel:+91...
  whatsapp: string // https://wa.me/...
  email: string
  address?: string // only add once confirmed
}

export interface Eyebrow { icon?: IconName; label: string }
export interface SectionHead { eyebrow: Eyebrow; title: string; intro?: string }

/* ---------- Hero ---------- */
export interface HeroData {
  eyebrow: Eyebrow
  title: { highlight: string; rest: string } // rendered inside ONE <h1>
  intro: string
  supportingLine?: string
  trustLine?: string
  primary: Cta
  secondary?: Cta
  chips: string[] // floating pills (first two flank the headline)
  visual: {
    appIcon: IconName
    screenImage?: string
    screenAlt?: string
    leftCard: { icon: IconName; title: string; tabs: { label: string; rows: { label: string; value: string; tone?: 'up' | 'down' | 'neutral' }[] }[] }
    rightCard: { icon: IconName; title: string; value: string; progressLabel: string; progress: number; checks: string[] }
    placeholder?: boolean // true while phone/cards are decorative, not real Bixeltek app screens
  }
}

/* ---------- Trust ---------- */
export interface TrustStat extends Flag { value: string; label: string; icon: IconName }
export interface TrustBadge extends Flag { label: string; sub: string; icon: IconName }
export interface TrustData { heading: string; stats: TrustStat[]; badges: TrustBadge[] }

/* ---------- Decision (need an app or X?) ---------- */
export interface DecisionData extends SectionHead {
  options: { id: string; toggle: string; verdict: string; body: string; examples?: string[]; link?: { label: string; href: string } }[]
  riskTitle: string
  risks: string[]
  cta: Cta
}

/* ---------- Bento services ---------- */
export type BentoVisual = 'roles' | 'wireframe' | 'platforms' | 'server' | 'chips' | 'release' | 'support'
export interface ServiceItem { icon: IconName; title: string; body: string; visual: BentoVisual; chips?: string[] }
export interface ServicesData extends SectionHead {
  items: ServiceItem[]
  footnote?: { before: string; link: { label: string; href: string }; after?: string }
  scopeNote?: string
  cta: Cta
}

/* ---------- Route selector ---------- */
export interface RouteData extends SectionHead {
  options: { situation: string; route: string; tradeoff: string; link?: { label: string; href: string } }[]
  closing: string
}

/* ---------- Triggers ---------- */
export interface TimingData extends SectionHead {
  items: { icon: IconName; lead: string; body: string }[]
}

/* ---------- Process ---------- */
export interface ProcessData extends SectionHead {
  stages: { name: string; happens: string; decide: string }[]
  footnote?: string
  cta: Cta
}

/* ---------- Launch readiness ---------- */
export interface LaunchData extends SectionHead {
  items: {
    icon: IconName
    tag: string
    title: string
    body: string
    facts: { k: string; v: string }[]
    source?: { label: string; href: string }
    deadline?: string // ISO date -> optional metadata
  }[]
  recheck?: string
  tagline?: string
  featuredIndex?: number
}

/* ---------- Why us + localities ---------- */
export interface WhyData extends SectionHead {
  pillars: { lead: string; body: string }[]
  localities: { heading: string; city: string; areas: string[]; link: { label: string; href: string }; mapImage?: string }
  cta: Cta
}

/* ---------- Proof ---------- */
export interface Testimonial extends Flag { quote: string; name: string; role: string; company: string; metric?: { value: string; label: string } }
export interface ProofData extends SectionHead {
  hold?: boolean // doc rule: do not publish until real mobile evidence exists
  caseStudy: Flag & {
    client: string; context: string; built: string; platforms: string[]
    outcome: { value: string; label: string }[]
    quote: string; link: { label: string; href: string }
    media?: {
      image?: string
      appScreen?: string
      videoSrc?: string
      alt?: string
    }
  }
  testimonials: Testimonial[]
  testimonialPublishingNote?: string
}

/* ---------- Connected / Related services ---------- */
export interface RelatedServiceCard {
  title: string
  description: string
  linkText: string
  destination: string
  urlNeedsVerification?: boolean
}

export interface ConnectedData extends SectionHead {
  cards?: RelatedServiceCard[]
  linkingNote?: string
  centre?: { label: string; sub: string }
  items?: { icon: IconName; need: string; links: { label: string; href: string }[] }[]
}

/* ---------- FAQ ---------- */
export interface FaqData extends SectionHead {
  items: {
    q: string
    a: string
    requiresConfirmation?: boolean
    confirmationNote?: string
    complianceReviewRequired?: boolean
  }[]
  helpTitle: string
  helpBody: string
  helpCta: Cta
}

/* ---------- Final CTA ---------- */
export interface FinalCtaData { eyebrow: Eyebrow; title: string; body: string; primary: Cta; footerLine?: string }

/* ---------- App Types Showcase ---------- */
export type AppTypeVisual = 'ecommerce' | 'booking' | 'delivery' | 'operations' | 'education' | 'marketplace'
export interface AppTypesData extends SectionHead {
  items: {
    icon: IconName
    title: string
    body: string
    audience: string
    visual: AppTypeVisual
  }[]
  closing: { title: string; body: string; link?: { label: string; href: string } }
  cta: Cta
  transition: string
}

/* ---------- Bangalore New Sections ---------- */
export interface ProjectRisksData {
  eyebrow: Eyebrow
  title: string
  paragraphs: string[]
  cta: Cta
}

export type AppFitVisual = 'mvp' | 'companion' | 'repeat-use' | 'field-team' | 'marketplace'
export interface AppFitData extends SectionHead {
  items: {
    icon: IconName
    title: string
    body: string
    visual: AppFitVisual
  }[]
  closing: string
}

export interface EngagementData extends SectionHead {
  items: {
    icon: IconName
    title: string
    body: string
    requiresConfirmation?: boolean
    confirmationNote?: string
  }[]
}

export interface PartnerChecklistData extends SectionHead {
  items: {
    title: string
    body: string
    answerNeedsConfirmation?: boolean
    confirmationNote?: string
  }[]
  closing: string
  localPresenceNote?: string
}

export interface CostTimelineData extends SectionHead {
  factors: { icon: IconName; title: string; body: string }[]
  closing: string
  estimateChecklist: { heading: string; items: string[] }
  cta: Cta
}

/* ---------- Page ---------- */
export interface PageData {
  meta: {
    slug: string
    title: string
    description: string
    primaryKeyword: string
    canonical: string
    secondaryKeywords?: string[]
    supportingTerms?: string[]
  }
  service: { name: string; city: string; region: string; country: string }
  contact: Contact
  breadcrumb: { label: string; href: string }[]
  hero: HeroData
  trust?: TrustData
  projectRisks?: ProjectRisksData
  appFit?: AppFitData
  appTypes?: AppTypesData
  decision?: DecisionData
  services: ServicesData
  route: RouteData
  engagement?: EngagementData
  partnerChecklist?: PartnerChecklistData
  timing?: TimingData
  process: ProcessData
  costTimeline?: CostTimelineData
  launch?: LaunchData
  why?: WhyData
  proof: ProofData
  connected: ConnectedData
  faq: FaqData
  finalCta: FinalCtaData
  implementationNotes?: { heading: string; items: string[] }
}
