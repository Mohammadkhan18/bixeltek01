import React from "react";
import type { Metadata } from "next";
import {
  customCodedMetadata,
  customCodedHero,
  customCodedOverview,
  customCodedProblems,
  customCodedArchitectures,
  customCodedWork,
  customCodedInvestment,
  customCodedProcess,
  customCodedSecurityAndSearch,
  customCodedWhyBixeltek,
  customCodedRelatedServices,
  customCodedFaqs,
  customCodedFinalCta,
} from "@/data/service/custom-coded-websites";
import {
  ServiceHero,
  ServiceOverviewSection,
  ServiceProblemSection,
  ServiceSelectedWork,
  ServiceInvestment,
  ServiceProcess,
  ServiceContentPanels,
  ServiceWhyChooseUs,
  ServiceRelatedServices,
  ServiceFAQ,
  ServiceFinalCTA,
} from "@/components/services/common";
import type { TechStackItem } from "@/components/services/common/ServiceFinalCTA";
import ClientTrustMarquee from "@/components/Home2/ClientLogo";
import ChooseYourBuildSection from "@/components/services/web-design/ChooseYourBuildSection";
import { Gauge, Search, Layers, BarChart3, CalendarCheck } from "lucide-react";

import heroImg from "@/assets/web-app-hero.jpg";
import overviewImg from "@/assets/webdev-overview.webp";
import controlPanelImg from "@/assets/web-app-controlpanels.webp";
import whyChooseImg from "@/assets/why-choose-bixeltek-for-webdesign.jpg";

export const metadata: Metadata = {
  title: customCodedMetadata.title,
  description: customCodedMetadata.description,
  keywords: customCodedMetadata.keywords,
  alternates: {
    canonical: customCodedMetadata.canonical,
  },
  openGraph: {
    title: customCodedMetadata.title,
    description: customCodedMetadata.description,
    url: customCodedMetadata.canonical,
  },
};

const auditPlanItems: TechStackItem[] = [
  {
    name: "Speed and performance check",
    category: "Core Web Vitals",
    description: "Review mobile load times, bundle weight and server response.",
    icon: <Gauge />,
  },
  {
    name: "Site structure and schema review",
    category: "Technical SEO",
    description: "Check crawl depth, heading hierarchy, internal links and JSON-LD.",
    icon: <Search />,
  },
  {
    name: "CMS or custom recommendation",
    category: "Architecture",
    description: "Decide between custom Next.js, hybrid WordPress/Shopify or headless Strapi.",
    icon: <Layers />,
  },
  {
    name: "Tracking and integrations check",
    category: "Measurement",
    description: "Audit GA4, Tag Manager, CRM routing and conversion events.",
    icon: <BarChart3 />,
  },
  {
    name: "30-day improvement plan",
    category: "Roadmap",
    description: "Prioritized steps to launch or migrate without losing rankings.",
    icon: <CalendarCheck />,
  },
];

export default function CustomCodedWebsitesPage() {
  return (
    <main className="bg-[#08080C] min-h-screen w-full overflow-x-clip">
      {/* 1. Hero */}
      <ServiceHero
        eyebrow={customCodedHero.eyebrow}
        h1={customCodedHero.h1}
        p1={customCodedHero.p1}
        p2={customCodedHero.p2}
        primaryButtonText={customCodedHero.primaryButtonText}
        primaryButtonHref="#contact-us"
        secondaryLinkText={customCodedHero.secondaryLinkText}
        secondaryLinkHref={customCodedHero.secondaryLinkHref}
        microcopy={customCodedHero.microcopy}
        visualImage={heroImg}
        visualTagTitle="Next.js · React · Headless CMS"
      />

      {/* 2. What a custom-coded website is */}
      <ServiceOverviewSection
        id="what-is-custom-coded"
        eyebrow={customCodedOverview.eyebrow}
        h2={customCodedOverview.h2}
        intro={customCodedOverview.intro}
        body={customCodedOverview.body}
        imageSrc={overviewImg}
        imageAlt="Custom-coded Next.js and React website architecture"
        direction="left"
      />

      {/* 3. When custom code makes sense */}
      <ServiceProblemSection
        id="when-custom-makes-sense"
        eyebrow={customCodedProblems.eyebrow}
        h2={customCodedProblems.h2}
        intro={customCodedProblems.intro}
        cards={customCodedProblems.cards}
        gridCols={3}
      />


      {/* 4. Custom, hybrid or headless */}
      <ChooseYourBuildSection
        id="choose-your-build"
        eyebrow={customCodedArchitectures.eyebrow}
        h2={customCodedArchitectures.h2}
        intro={customCodedArchitectures.intro}
        cards={customCodedArchitectures.cards.map((c) => ({
          title: c.title,
          description: c.description,
        }))}
        scopeNote={`${customCodedProblems.counterpartNote} Explore ${customCodedProblems.counterpartLink.text} at ${customCodedProblems.counterpartLink.href}.`}
        ctaText="Plan My Custom Website"
        ctaHref="#contact-us"
      />

      {/* 5. Sites we've built */}
      <ServiceSelectedWork
        id="sites-we-built"
        eyebrow={customCodedWork.eyebrow}
        h2={customCodedWork.h2}
        intro={customCodedWork.intro}
        cards={customCodedWork.cards}
        emptyStateCtaText="See All Case Studies"
        emptyStateCtaHref="/case-studies"
      />

      <ClientTrustMarquee />


      {/* 6. How much it costs */}
      <ServiceInvestment
        id="pricing"
        eyebrow={customCodedInvestment.eyebrow}
        h2={customCodedInvestment.h2}
        intro={customCodedInvestment.intro}
        cards={customCodedInvestment.cards}
        closingCopy={customCodedInvestment.closingCopy}
        buttonText={customCodedInvestment.buttonText}
        buttonHref={customCodedInvestment.buttonHref}
      />

      {/* 7. How we build */}
      <ServiceProcess
        id="how-we-build"
        eyebrow={customCodedProcess.eyebrow}
        h2={customCodedProcess.h2}
        intro={customCodedProcess.intro}
        stages={customCodedProcess.steps}
      />

      {/* 8. Security and accessibility */}
      <ServiceContentPanels
        id="security-and-accessibility"
        eyebrow={customCodedSecurityAndSearch.eyebrow}
        h2={customCodedSecurityAndSearch.h2}
        intro={customCodedSecurityAndSearch.intro}
        panels={customCodedSecurityAndSearch.panels}
        image={controlPanelImg}
        imageAlt="Built for search, security headers, and WCAG 2.2 AA accessibility"
        direction="right"
        supportingLink={{
          text: "See Our Case Studies",
          destination: "/case-studies",
        }}
      />

      {/* 9. Why Bixeltek */}
      <ServiceWhyChooseUs
        id="why-bixeltek"
        data={{
          eyebrow: customCodedWhyBixeltek.eyebrow,
          h2: customCodedWhyBixeltek.h2,
          intro: customCodedWhyBixeltek.intro,
          image: whyChooseImg,
          points: customCodedWhyBixeltek.points,
          closingCopy: customCodedWhyBixeltek.closingCopy,
          ctaText: customCodedWhyBixeltek.ctaText,
          ctaHref: customCodedWhyBixeltek.ctaHref,
        }}
        defaultImage={whyChooseImg}
      />

      {/* 10. Related services */}
      <ServiceRelatedServices
        id="related-services"
        eyebrow="RELATED SERVICES"
        h2="Related Website Services"
        intro="Explore connected services across web design, WordPress, headless CMS, web applications and SEO."
        cards={customCodedRelatedServices}
        gridCols={3}
      />

      {/* 11. FAQ */}
      <ServiceFAQ
        id="faqs"
        eyebrow="FAQS"
        h2="Custom Website Development FAQs"
        faqs={customCodedFaqs}
      />

      {/* 12. Final call to action */}
      <ServiceFinalCTA
        id="contact-us"
        eyebrow={customCodedFinalCta.eyebrow}
        h2={customCodedFinalCta.h2}
        intro={customCodedFinalCta.description}
        supportingCopy={customCodedFinalCta.supportingCopy}
        sectionSubtitle="What Your Free Audit Includes"
        tools={auditPlanItems}
      />
    </main>
  );
}
