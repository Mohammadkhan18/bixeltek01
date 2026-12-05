/**
 * Meta Ads – City Page Template · data contract
 * ------------------------------------------------------------
 * One object of this shape = one city page. Copy, ordering and
 * section variants all live in data, so a new city is a new file.
 */

export type IconName =
  | "target" | "layers" | "pen" | "sliders" | "scan" | "chart"
  | "users" | "megaphone" | "click" | "file" | "phone" | "bag"
  | "refresh" | "stethoscope" | "compass" | "rocket" | "shield"
  | "link" | "eye" | "pin" | "check" | "sparkles" | "clock"
  | "building" | "badge" | "handshake" | "database" | "search"
  | "globe" | "zap" | "trending" | "mail";

/** Sections built for this template (live in components/meta-ads-city) */
export type NativeSection =
  | "hero"
  | "trust"
  | "journey"
  | "scope"
  | "useCases"
  | "process"
  | "measurement"
  | "why"
  | "testimonials";

/** Sections you already have on /services/meta-ads – passed in via `external` */
export type ExternalSection = "logoStrip" | "related" | "faq" | "finalCta";

export type SectionKey = NativeSection | ExternalSection;

export interface LayoutEntry {
  section: SectionKey;
  /** Optional visual variant, e.g. scope: "bento" | "grid", process: "timeline" | "horizontal" */
  variant?: string;
}

export interface CtaCopy {
  label: string;
}

export interface TitledItem {
  title: string;
  description: string;
  icon?: IconName;
}

export interface MetaAdsCityPageData {
  slug: string;
  city: string;
  seo: {
    url: string;
    metaTitle: string;
    metaDescription: string;
    primaryKeyword: string;
    supportingTerms: string[];
  };

  layout: LayoutEntry[];

  hero: {
    eyebrow: string;
    h1: { before: string; highlight: string; after: string };
    body: string[];
    cta: CtaCopy;
    secondaryLink: { label: string; href: string };
    /** 3 short proof points under the CTA (SaaS-style) */
    proofPoints: { title: string; description: string; icon: IconName }[];
    /** Phone feed mockup + floating cards – illustrative only */
    visual: {
      isPlaceholder?: boolean;
      sampleLabel: string;
      phone: {
        brand: string;
        sponsored: string;
        headline: string;
        subline: string;
        cta: string;
        likes: string;
      };
      cards: {
        cpl: { label: string; value: string; trend: string };
        enquiries: { label: string; value: string; trend: string };
        calls: { label: string; value: string };
        catchment: { label: string; areas: string[] };
      };
    };
  };

  trust: {
    eyebrow: string;
    title: string;
    stats: {
      value: string;
      label: string;
      isPlaceholder?: boolean;
    }[];
    factors: TitledItem[];
  };

  journey: {
    eyebrow: string;
    h2: string;
    body: string[];
    localNote: string;
    cta: CtaCopy;
    board: {
      hubLabel: string;
      labels: { stage: string; leak: string; check: string };
      stages: {
        title: string;
        icon: IconName;
        leak: string;
        check: string;
      }[];
    };
  };

  scope: {
    eyebrow: string;
    h2: string;
    intro: string;
    items: (TitledItem & { icon: IconName; tags: string[] })[];
    note: { label: string; text: string; separate: string[] };
  };

  useCases: {
    eyebrow: string;
    h2: string;
    intro: string;
    items: (TitledItem & { icon: IconName; tags: string[]; kicker: string })[];
    cta: CtaCopy;
  };

  process: {
    eyebrow: string;
    h2: string;
    cta: CtaCopy;
    steps: { title: string; description: string; phase: string; chips: string[] }[];
  };

  measurement: {
    eyebrow: string;
    h2: string;
    body: string[];
    layers: { label: string; caption: string; items: string[]; icon: IconName }[];
    outcomesLabel: string;
    outcomes: string[];
    caution: string;
  };

  why: {
    eyebrow: string;
    h2: string;
    intro: string;
    capabilities: string[];
    principles: TitledItem[];
    closingNote: string;
    orbitLabel?: string;
    proof?: {
      eyebrow?: string;
      title?: string;
      intro?: string;
      points?: string[];
      disclaimer: string;
      shots: {
        src: string;
        alt: string;
        label: string;
        caption: string;
      }[];
    };
  };

  testimonials: {
    eyebrow: string;
    h2: string;
    items: {
      isPlaceholder?: boolean;
      quote: string;
      name: string;
      role: string;
      company: string;
      area: string;
      engagement: string;
      avatar?: string;
      rating?: number;
    }[];
  };

  /* ---- data for the sections you will import (shape is generic) ---- */
  related: {
    eyebrow: string;
    h2: string;
    intro: string;
    items: { title: string; description: string; href: string; verified: boolean }[];
  };

  faq: {
    eyebrow: string;
    h2: string;
    items: { question: string; answer: string }[];
  };

  finalCta: {
    eyebrow: string;
    h2: string;
    body: string;
    cta: CtaCopy;
    footerLine: string;
  };
}
