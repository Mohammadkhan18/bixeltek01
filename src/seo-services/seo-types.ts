import type { StaticImageData } from "next/image";

type Head = { eyebrow: string; heading: string; intro?: string };
type Item = { title: string; description: string };

export type SeoCityData = {
  city: string;
  slug: string;
  seo: { title: string; description: string; primaryKeyword: string; secondaryKeywords: string[]; canonical: string };
  hero: {
    eyebrow: string;
    h1: string;
    h1Accent?: string;
    body: string;
    primaryCta: string;
    secondaryCta: string;
    image?: string | StaticImageData;
    imageLeft?: string | StaticImageData;
    imageRight?: string | StaticImageData;
  };
  challenges: Head & { items: Item[] };
  services: Head & { items: Item[] };
  localMarket: Head & { items: (Item & { image?: StaticImageData })[]; areas?: string[]; areasIntro?: string };
  process: Head & { steps: (Item & { get?: string })[] };
  measurement: Head & { metrics: string[]; note: string };
  whyBixeltek: Head & { items: Item[] };
  proof: Head & { items: (Item & { category: string; result: string; href: string; note?: string })[] };
  faq: Head & { items: { question: string; answer: string }[] };
  finalCta: {
    eyebrow: string;
    heading: string;
    body: string;
    cta: string;
    href: string;
    sectionSubtitle?: string;
    supportingCopy?: string;
  };
};
