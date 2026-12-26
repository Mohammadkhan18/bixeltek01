"use client";

import React, { useEffect, useState } from "react";
import { SiShopify, SiWoo, SiMedusa, SiRazorpay, SiWhatsapp, SiGoogleanalytics } from "react-icons/si";
//@ts-ignore
import "@/mobile-app-development/theme.css";
import type { EcommerceCityPage } from "./types";
import HeroStoreGlow from "./sections/HeroStoreGlow";
import AbandonmentStat from "./sections/AbandonmentStat";
import ScopeBlueprint from "./sections/ScopeBlueprint";
import IndiaCheckoutSim from "./sections/IndiaCheckoutSim";
import LocalCollections from "./sections/LocalCollections";
import PersonaBoard from "@/country-page/sections/PersonaBoard";
import ProcessTrack from "@/country-page/sections/ProcessTrack";
import CountryStyles from "@/country-page/sections/CountryStyles";
import MeasureDashboard from "./sections/MeasureDashboard";
import WhyRoof from "./sections/WhyRoof";
import ProofCaseStudy from "./sections/ProofCaseStudy";
import GrowthAuditModal from "@/components/Home2/GrowthAuditModal";
import { ServiceFAQ, ServiceFinalCTA, ServiceWhyChooseUs } from "@/components/services/common";
import ServiceRelatedServices from "@/components/services/common/ServiceRelatedServices";
import { getCityServiceHref } from "@/components/locations/CityServicesMarquee";
import type { TechStackItem } from "@/components/services/common/ServiceFinalCTA";
import ClientPartners from "@/country-page/sections/ClientPartners";
import whyEcomImg from "@/assets/bixeltek-team.jpeg";

const ecommerceStack: TechStackItem[] = [
  { name: "Shopify", category: "Managed commerce", description: "Fast-to-launch stores on a managed platform, with themes and apps chosen for your catalogue.", icon: <SiShopify className="h-5 w-5 text-white" /> },
  { name: "WooCommerce", category: "WordPress commerce", description: "Content-led stores you fully own, kept fast by disciplined hosting and plugin choices.", icon: <SiWoo className="h-5 w-5 text-white" /> },
  { name: "Custom & headless", category: "Medusa and APIs", description: "One commerce backend serving web, app and admin when the rules outgrow a theme.", icon: <SiMedusa className="h-5 w-5 text-white" /> },
  { name: "Payments", category: "UPI, cards, COD", description: "Gateways such as Razorpay with retry paths and COD controls built into checkout.", icon: <SiRazorpay className="h-5 w-5 text-white" /> },
  { name: "Order updates", category: "Email, SMS, WhatsApp", description: "Confirmation and tracking messages on the channels your buyers already use.", icon: <SiWhatsapp className="h-5 w-5 text-white" /> },
  { name: "Analytics & feeds", category: "Measurement", description: "Funnel tracking, Search Console and product feeds set up and tested before launch.", icon: <SiGoogleanalytics className="h-5 w-5 text-white" /> },
];

interface EcommerceCityClientPageProps {
  data: EcommerceCityPage;
}

export default function EcommerceCityClientPage({ data }: EcommerceCityClientPageProps) {
  const [isBookingOpen, setIsBookingOpen] = useState(false);
  const handleBook = (_source: string) => setIsBookingOpen(true);
  const isSaudi = data.slug.startsWith("saudi-arabia/");
  const isCanada = data.slug.startsWith("canada/");
  const sectionTheme = isSaudi
    ? { "data-sa-green": "true" }
    : isCanada
      ? { "data-ca-red": "true" }
      : {};
  const citySlug = data.slug.split("/")[1] || data.city.toLowerCase().replace(/\s+/g, "-");
  const relatedServices = [
    {
      title: "Web Development",
      description: `Custom, fast-loading websites and brand experiences engineered for ${data.city} businesses.`,
      linkText: "Explore Web Development",
      destination: getCityServiceHref(citySlug, "web-design"),
    },
    {
      title: "Google Ads",
      description: `High-intent search and shopping campaigns built to capture buyers in ${data.city} without wasted spend.`,
      linkText: "Explore Google Ads",
      destination: getCityServiceHref(citySlug, "google-ads"),
    },
    {
      title: "Meta Ads",
      description: `Targeted Facebook and Instagram acquisition funnels that bring repeat product demand in ${data.city}.`,
      linkText: "Explore Meta Ads",
      destination: getCityServiceHref(citySlug, "meta-ads"),
    },
    {
      title: "SEO Services",
      description: `Technical, collection and product SEO so ${data.city} shoppers find your store organically.`,
      linkText: "Explore SEO Services",
      destination: getCityServiceHref(citySlug, "seo"),
    },
    {
      title: "Mobile App Development",
      description: `iOS and Android shopping apps connected to your catalogue, loyalty and order workflows.`,
      linkText: "Explore Mobile Development",
      destination: getCityServiceHref(citySlug, "mobile-app"),
    },
    {
      title: "CRO & Analytics",
      description: `Funnel tracking, heatmaps and checkout experiments that turn more visits into completed orders.`,
      linkText: "Explore CRO & Analytics",
      destination: getCityServiceHref(citySlug, "cro"),
    },
  ];

  // Everything a human must verify before publishing (see data `flags`).
  useEffect(() => {
    if (process.env.NODE_ENV !== "production" && data.flags.length) {
      console.groupCollapsed(`[ecommerce:${data.city}] ${data.flags.length} content flags`);
      console.table(data.flags);
      console.groupEnd();
    }
  }, [data]);

  return (
    <>
      <CountryStyles />
      <main className="bx-city-page bg-white font-poppins antialiased">
        <div {...sectionTheme}>
          <HeroStoreGlow data={data.hero} breadcrumb={data.seo.breadcrumb} onBook={handleBook} />
        </div>
                <AbandonmentStat data={data.underperform} onBook={handleBook} />
        {data.why && !("trustStats" in data.why) && data.why.pillars.length > 0 && (
          <ServiceWhyChooseUs
            id="why-us"
            direction="right"
            defaultImage={whyEcomImg}
            data={{
              eyebrow: data.why.eyebrow,
              h2: data.why.h2,
              intro: data.why.intro,
              points: data.why.pillars.map((p) => ({
                title: p.title,
                description: p.text,
              })),
              closingCopy: data.why.closingNote,
            }}
          />
        )}
        {data.local && (
          <div {...sectionTheme}>
            <LocalCollections data={data.local} isSaudi={isSaudi} isCanada={isCanada} />
          </div>
        )}
        {data.personas && data.personas.items.length > 0 && (
          <PersonaBoard data={data.personas} ctaHref="#plan-store" />
        )}
        <IndiaCheckoutSim data={data.india} />
        <ScopeBlueprint data={data.scope} onBook={handleBook} />
        <ProcessTrack data={data.process} />
        {data.measure && (
          <div {...sectionTheme}>
            <MeasureDashboard data={data.measure} />
          </div>
        )}
        {data.why && "trustStats" in data.why && <WhyRoof data={data.why} />}
        <ClientPartners/>
        <ProofCaseStudy data={data.proof} />
        <ServiceRelatedServices
          id="related-services"
          eyebrow="CONNECTED GROWTH SERVICES"
          h2={`Complete Digital Growth for ${data.city} Brands`}
          intro="Pair your ecommerce store with acquisition, retention and conversion systems built to work together."
          cards={relatedServices}
          lgGridCols={3}
        />
        <ServiceFAQ
          id="faqs"
          eyebrow={data.faq.eyebrow}
          h2={data.faq.h2}
          faqs={data.faq.items.map((f) => ({ question: f.q, answer: f.a }))}
        />
        <ServiceFinalCTA
          id="plan-store"
          eyebrow={data.finalCta.eyebrow}
          h2={data.finalCta.h2}
          intro={data.finalCta.body}
          supportingCopy={data.finalCta.footerLine}
          sectionSubtitle="Commerce & Growth Stack"
          tools={ecommerceStack}
        />
      </main>
      <GrowthAuditModal isOpen={isBookingOpen} onClose={() => setIsBookingOpen(false)} />
    </>
  );
}
