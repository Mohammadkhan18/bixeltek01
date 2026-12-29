"use client";
//@ts-ignore
import "@/mobile-app-development/theme.css";
import { useState } from "react";
import type { SeoCityData } from "../seo-types";
import GrowthAuditModal from "@/components/Home2/GrowthAuditModal";
import type {
  IconName as PersonaIconName,
  PersonasData,
  ProcessData,
} from "@/country-page/types";
import CountryStyles from "@/country-page/sections/CountryStyles";
import PersonaBoard from "@/country-page/sections/PersonaBoard";
import ProcessTrack from "@/country-page/sections/ProcessTrack";
import ClientPartners from "@/country-page/sections/ClientPartners";
import {
  SiGoogleanalytics,
  SiGooglesearchconsole,
  SiSemrush,
  SiGoogletagmanager,
  SiPagespeedinsights,
} from "react-icons/si";
import { FaFrog } from "react-icons/fa6";
import { ServiceFAQ, ServiceFinalCTA } from "@/components/services/common";
import ServiceRelatedServices from "@/components/services/common/ServiceRelatedServices";
import { getCityServiceHref } from "@/components/locations/CityServicesMarquee";
import type { TechStackItem } from "@/components/services/common/ServiceFinalCTA";
import SeoHero from "./SeoHero";
import SeoChallenges from "./SeoChallenges";
import SeoServices from "./SeoServices";
import SeoMeasurement from "./SeoMeasurement";
import { Proof, Why } from "./SeoSections";

const seoStack: TechStackItem[] = [
  {
    name: "Google Search Console",
    category: "Indexation & queries",
    description: "Query impressions, click-through behaviour, sitemap coverage and index diagnostics.",
    icon: <SiGooglesearchconsole className="h-5 w-5 text-white" />,
  },
  {
    name: "Google Analytics 4",
    category: "Organic conversions",
    description: "Landing-page engagement, enquiry attribution and conversion funnel tracking.",
    icon: <SiGoogleanalytics className="h-5 w-5 text-white" />,
  },
  {
    name: "Screaming Frog",
    category: "Technical crawling",
    description: "Full-site crawl audits for broken links, canonicals, redirect chains and metadata.",
    icon: <FaFrog className="h-5 w-5 text-white" />,
  },
  {
    name: "Semrush",
    category: "Keyword & competitor research",
    description: "Search intent mapping, keyword gap analysis and SERP competitor benchmarking.",
    icon: <SiSemrush className="h-5 w-5 text-white" />,
  },
  {
    name: "PageSpeed Insights",
    category: "Core Web Vitals",
    description: "LCP, INP and CLS diagnostics to keep mobile and desktop pages fast.",
    icon: <SiPagespeedinsights className="h-5 w-5 text-white" />,
  },
  {
    name: "Google Tag Manager",
    category: "Event tracking",
    description: "Reliable tracking for form submissions, phone clicks and key buyer actions.",
    icon: <SiGoogletagmanager className="h-5 w-5 text-white" />,
  },
];

const PERSONA_ICONS: PersonaIconName[] = [
  "stethoscope",
  "cpu",
  "building-2",
  "graduation-cap",
  "shopping-bag",
  "briefcase-business",
];

export default function SeoPage({ data }: { data: SeoCityData }) {
  const [isBookingOpen, setIsBookingOpen] = useState(false);
  const openModal = () => setIsBookingOpen(true);
  const isSaudi = data.slug.includes("saudi-arabia");
  const isCanada = data.slug.includes("canada");
  const countryTheme = isSaudi
    ? { "data-sa-green": "true" }
    : isCanada
      ? { "data-ca-red": "true" }
      : {};
  const citySlug =
    data.slug.replace(/^\/|\/$/g, "").split("/")[1] ||
    data.city.toLowerCase().replace(/\s+/g, "-");
  const relatedServices = [
    {
      title: "Google Ads",
      description: `High-intent search and shopping campaigns built to capture buyers in ${data.city} without wasted spend.`,
      linkText: "Explore Google Ads",
      destination: getCityServiceHref(citySlug, "google-ads"),
    },
    {
      title: "Meta Ads",
      description: `Targeted Facebook and Instagram acquisition funnels that bring consistent demand in ${data.city}.`,
      linkText: "Explore Meta Ads",
      destination: getCityServiceHref(citySlug, "meta-ads"),
    },
    {
      title: "Web Development",
      description: `Custom, fast-loading websites and brand experiences engineered for ${data.city} businesses.`,
      linkText: "Explore Web Development",
      destination: getCityServiceHref(citySlug, "web-design"),
    },
    {
      title: "Mobile App Development",
      description: `iOS and Android apps connected to your customer journeys, booking flows and business operations.`,
      linkText: "Explore Mobile Development",
      destination: getCityServiceHref(citySlug, "mobile-app"),
    },
    {
      title: "Ecommerce Development",
      description: `High-converting online stores engineered for speed, product discovery and checkout reliability in ${data.city}.`,
      linkText: "Explore Ecommerce Development",
      destination: getCityServiceHref(citySlug, "ecommerce"),
    },
    {
      title: "Automation",
      description: `CRM workflows, lead routing and automated follow-ups that turn incoming enquiries into booked business.`,
      linkText: "Explore Automation",
      destination: getCityServiceHref(citySlug, "automation"),
    },
  ];
  const m = data.localMarket;
  const personas: PersonasData = {
    eyebrow: m.eyebrow,
    h2: m.heading,
    intro: m.intro ?? "",
    items: m.items.map((x, i) => ({
      who: x.title,
      icon: PERSONA_ICONS[i % PERSONA_ICONS.length],
      start: x.description,
      image: x.image,
    })),
  };

  const processData: ProcessData = {
    eyebrow: data.process.eyebrow,
    h2: data.process.heading,
    intro: data.process.intro,
    steps: data.process.steps.map((s) => ({
      title: s.title,
      text: s.description,
      get: s.get ?? s.title,
    })),
  };

  return (
    <>
      <CountryStyles />
      <main className="bx-city-page bg-white">
        <div {...countryTheme}>
          <SeoHero data={data.hero} city={data.city} onBook={openModal} />
        </div>
        <SeoChallenges d={data.challenges} onBook={openModal} />
        <div {...countryTheme}>
          <Why d={data.whyBixeltek} />
        </div>
        <SeoServices d={data.services} />
        <PersonaBoard data={personas} ctaHref="#plan-seo" />
        <div id="approach" className="scroll-mt-24">
          <ProcessTrack data={processData} />
        </div>
        <ClientPartners />
        <div {...countryTheme}>
          <SeoMeasurement d={data.measurement} />
        </div>
        <ServiceRelatedServices
          id="related-services"
          eyebrow="CONNECTED GROWTH SERVICES"
          h2={`Complete Digital Growth for ${data.city} Brands`}
          intro="Pair organic search with paid acquisition, high-converting websites and automation systems built to work together."
          cards={relatedServices}
          lgGridCols={3}
        />
        <ServiceFAQ
          id="faqs"
          eyebrow={data.faq.eyebrow}
          h2={data.faq.heading}
          faqs={data.faq.items}
        />
        <ServiceFinalCTA
          id="plan-seo"
          eyebrow={data.finalCta.eyebrow}
          h2={data.finalCta.heading}
          intro={data.finalCta.body}
          supportingCopy={data.finalCta.supportingCopy}
          sectionSubtitle={data.finalCta.sectionSubtitle}
          tools={seoStack}
        />
      </main>
      <GrowthAuditModal isOpen={isBookingOpen} onClose={() => setIsBookingOpen(false)} />
    </>
  );
}