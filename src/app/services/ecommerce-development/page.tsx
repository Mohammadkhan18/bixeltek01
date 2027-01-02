import React from "react";
import { Metadata } from "next";

// Data Source of Truth for Ecommerce
import {
  ecommercePreviewMetadata,
  ecommercePageNavigationData,
  ecommerceHeroPreviewData,
  ecommerceSelectedWorkPreviewData,
  ecommerceProblemPreviewData,
  ecommerceScopePreviewData,
  ecommercePlatformsPreviewData,
  storeExperiencePreviewData,
  connectedSystemsPreviewData,
  ecommerceProcessPreviewData,
  ecommercePostLaunchPreviewData,
  ecommerceInvestmentPreviewData,
  ecommerceRelatedServicesPreviewData,
  ecommerceFaqPreviewData,
  ecommerceFinalOfferPreviewData,
  ecommerceWhyChoosePreviewData,
  ecommerceBusinessMarkets,
  ecommerceTimelineAndMigrationData,
} from "@/data/service/ecom";

// Generic Data-Driven Reusable Service Components
import {
  ServiceHero,
  ServiceProblemSection,
  ServiceScopeSection,
  ServicePlatformSection,
  ServiceSystemCards,
  ServiceSelectedWork,
  ServiceInvestment,
  ServiceProcess,
  ServicePostLaunchSection,
  ServiceWhyChooseUs,
  ServiceIndustryCarousel,
  ServiceRelatedServices,
  ServiceFAQ,
  ServiceFinalCTA,
} from "@/components/services/common";

import guerrImg from "@/assets/guerr-case-study-1.jpeg";
import tumbleImg from "@/assets/tumblewash.jpg";
import omaImg from "@/assets/omacomputers.com_home_(hd screenshot).png";
import ecomHeroImg14 from "@/img14.png";
import ecomWhyImg15 from "@/img15.png";

import TechnologiesSection, {
  TechnologyItem,
} from "@/components/services/common/ServiceTechnologySection";
import type { TechStackItem } from "@/components/services/common/ServiceFinalCTA";
import EcommerceBuyerExperienceSection from "@/components/services/ecommerce/EcommerceBuyerExperienceSection";
import EcommerceTimelineSection from "@/components/services/ecommerce/EcommerceTimelineSection";

// Global Layout & Trust Components
import { Header } from "@/components/navbar/Header";
import ClientTrustMarquee from "@/components/Home2/ClientLogo";
import { Footer } from "@/sections/Footer";
import ServiceWhyChoose from "@/components/services/common/ServiceWhyChooseUs";

import {
  SiMedusa,
  SiNextdotjs,
  SiShopify,
  SiWoo,
  SiWordpress,
  SiReact,
  SiTypescript,
  SiTailwindcss,
  SiNodedotjs,
  SiPostgresql,
  SiSupabase,
  SiPrisma,
  SiVercel,
  SiFigma,
  SiStripe,
  SiGoogleanalytics,
  SiStrapi,
  SiRazorpay,
} from "react-icons/si";
import { Code2, ShoppingCart } from "lucide-react";

const ecommerceTechnologies: TechnologyItem[] = [
  {
    name: "Shopify & Plus",
    icon: <SiShopify className="w-6 h-6" />,
    iconColor: "text-emerald-500",
  },
  {
    name: "WooCommerce",
    icon: <SiWoo className="w-6 h-6" />,
    iconColor: "text-purple-500",
  },
  {
    name: "Next.js Commerce",
    icon: <SiNextdotjs className="w-6 h-6" />,
    iconColor: "text-black",
  },
  {
    name: "Medusa.js",
    icon: <SiMedusa className="w-6 h-6" />,
    iconColor: "text-indigo-500",
  },
  {
    name: "Stripe",
    icon: <SiStripe className="w-6 h-6" />,
    iconColor: "text-indigo-600",
  },
  {
    name: "Klaviyo & Retention",
    icon: <SiNodedotjs className="w-6 h-6" />,
    iconColor: "text-amber-500",
  },
  {
    name: "GA4 & Ecom Tracking",
    icon: <SiGoogleanalytics className="w-6 h-6" />,
    iconColor: "text-amber-600",
  },
  {
    name: "Tailwind CSS",
    icon: <SiTailwindcss className="w-6 h-6" />,
    iconColor: "text-cyan-500",
  },
  {
    name: "React",
    icon: <SiReact className="w-6 h-6" />,
    iconColor: "text-sky-500",
  },
  {
    name: "TypeScript",
    icon: <SiTypescript className="w-6 h-6" />,
    iconColor: "text-blue-600",
  },
  {
    name: "Strapi / Sanity",
    icon: <SiStrapi className="w-6 h-6" />,
    iconColor: "text-purple-600",
  },
  {
    name: "Custom Checkout & ERP",
    icon: <ShoppingCart className="w-6 h-6" />,
    iconColor: "text-blue-500",
  },
];

const ecomTechTools: TechStackItem[] = [
  {
    name: "Shopify & Shopify Plus",
    category: "Managed Commerce",
    description: "Custom Shopify themes, Liquid/Hydrogen storefronts, checkout extensions and app integrations.",
    icon: <SiShopify className="w-5 h-5 text-white" />,
  },
  {
    name: "WooCommerce & WordPress",
    category: "Flexible Storefronts",
    description: "Content-rich WordPress stores with custom WooCommerce plugins, shipping rules and payment hooks.",
    icon: <SiWoo className="w-5 h-5 text-white" />,
  },
  {
    name: "BigCommerce Partner",
    category: "Multi-Channel Commerce",
    description: "Scalable BigCommerce storefronts for B2B and D2C catalogues with native multi-currency support.",
    icon: <ShoppingCart className="w-5 h-5 text-white" />,
  },
  {
    name: "Headless Medusa & Next.js",
    category: "Headless Architecture",
    description: "Decoupled Next.js storefronts backed by Medusa.js for sub-second speed and custom checkout flows.",
    icon: <SiMedusa className="w-5 h-5 text-white" />,
  },
  {
    name: "Regional Payment Gateways",
    category: "India · KSA · US/CA",
    description: "Razorpay, PayU & Cashfree (India); Mada, Tabby & Tamara (Saudi Arabia); Stripe (US & Canada).",
    icon: <SiStripe className="w-5 h-5 text-white" />,
  },
  {
    name: "Arabic RTL & ERP Sync",
    category: "Localization & Ops",
    description: "Bilingual Arabic/English RTL storefronts synced with ERPNext, Zoho, Tally, Shiprocket and Aramex.",
    icon: <Code2 className="w-5 h-5 text-white" />,
  },
];

export const metadata: Metadata = {
  title: ecommercePreviewMetadata.title,
  description: ecommercePreviewMetadata.description,
  openGraph: {
    title: ecommercePreviewMetadata.openGraph.title,
    description: ecommercePreviewMetadata.openGraph.description,
  },
  alternates: {
    canonical: ecommercePreviewMetadata.canonical,
  },
};

export const dynamic = "force-dynamic";

export default function EcommerceDevelopmentPage() {
  return (
    <main className="bg-[#08080C] min-h-screen w-full overflow-x-clip">
      {/* 01 Global Header */}
      <Header />

      {/* 02 Hero */}
      <ServiceHero
        eyebrow={ecommerceHeroPreviewData.eyebrow}
        h1={ecommerceHeroPreviewData.h1}
        p1={ecommerceHeroPreviewData.p1}
        p2={ecommerceHeroPreviewData.p2}
        primaryButtonText={ecommerceHeroPreviewData.primaryButtonText}
        primaryButtonHref={ecommerceHeroPreviewData.primaryButtonHref}
        microcopy={ecommerceHeroPreviewData.microcopy}
        visualTagSubtitle="Ecommerce Delivery"
        visualTagTitle="Shopify · WooCommerce · Custom"
        visualBadgeText="Sales & Operations"
        visualImage={ecomHeroImg14}
      />

      {/* 04 Why Choose Us */}
      <ServiceWhyChoose
        data={{ ...ecommerceWhyChoosePreviewData, image: ecomWhyImg15 }}
        defaultImage={ecomWhyImg15}
      />

      {/* 05 Common Challenges */}
      <ServiceProblemSection
        id="challenges"
        eyebrow={ecommerceProblemPreviewData.eyebrow}
        h2={ecommerceProblemPreviewData.h2}
        intro={ecommerceProblemPreviewData.intro}
        cards={ecommerceProblemPreviewData.cards}
      />


      {/* 06 Related Services */}
      <ServiceRelatedServices
        id="related-services"
        eyebrow={ecommerceRelatedServicesPreviewData.eyebrow}
        h2={ecommerceRelatedServicesPreviewData.h2}
        intro={ecommerceRelatedServicesPreviewData.intro}
        cards={ecommerceRelatedServicesPreviewData.cards}
        gridCols={4}
        headerClassName="max-w-5xl"
        titleClassName="lg:whitespace-nowrap"
      />

      {/* 07 Platforms */}
      <ServicePlatformSection
        id="platforms"
        eyebrow={ecommercePlatformsPreviewData.eyebrow}
        h2={ecommercePlatformsPreviewData.h2}
        intro={ecommercePlatformsPreviewData.intro}
        cards={ecommercePlatformsPreviewData.cards}
        centerHeader
      />

      {/* 03 Client Trust Marquee */}
      <ClientTrustMarquee />


      {/* 08 Services Scope */}
      <ServiceScopeSection
        id="services"
        eyebrow={ecommerceScopePreviewData.eyebrow}
        h2={ecommerceScopePreviewData.h2}
        intro={ecommerceScopePreviewData.intro}
        cards={ecommerceScopePreviewData.cards}
        centerHeader
        titleClassName="lg:whitespace-nowrap"
      />

      {/* 09 Store Experience (Buyer Journey Panels) */}
      <EcommerceBuyerExperienceSection
        id="experience"
        eyebrow={storeExperiencePreviewData.eyebrow}
        h2={storeExperiencePreviewData.h2}
        intro={storeExperiencePreviewData.intro}
        panels={storeExperiencePreviewData.panels}
      />

      {/* 10 Connected Business Systems */}
      <ServiceSystemCards
        id="systems"
        eyebrow={connectedSystemsPreviewData.eyebrow}
        h2={connectedSystemsPreviewData.h2}
        intro={connectedSystemsPreviewData.intro}
        cards={connectedSystemsPreviewData.cards}
        centerHeader
      />

      {/* 10B Timelines, Inclusions & Platform Migration */}
      <EcommerceTimelineSection
        id="timeline-inclusions"
        eyebrow={ecommerceTimelineAndMigrationData.eyebrow}
        h2={ecommerceTimelineAndMigrationData.h2}
        intro={ecommerceTimelineAndMigrationData.intro}
        panels={ecommerceTimelineAndMigrationData.panels}
        supportingLink={ecommerceTimelineAndMigrationData.supportingLink}
      />

      {/* 10C Ecommerce Development Cost */}
      <ServiceInvestment
        id="ecommerce-cost"
        eyebrow={ecommerceInvestmentPreviewData.eyebrow}
        h2={ecommerceInvestmentPreviewData.h2}
        intro={ecommerceInvestmentPreviewData.intro}
        cards={ecommerceInvestmentPreviewData.cards}
        closingCopy={ecommerceInvestmentPreviewData.closingCopy}
        buttonText={ecommerceInvestmentPreviewData.buttonText}
        buttonHref={ecommerceInvestmentPreviewData.buttonHref}
      />

      {/* 10D Results From Stores We Built and Grew */}
      <ServiceSelectedWork
        id="selected-work"
        eyebrow={ecommerceSelectedWorkPreviewData.eyebrow}
        h2={ecommerceSelectedWorkPreviewData.h2}
        intro={ecommerceSelectedWorkPreviewData.intro}
        cards={ecommerceSelectedWorkPreviewData.cards.map((c, idx) => ({
          ...c,
          image: [guerrImg, tumbleImg, omaImg][idx],
        }))}
        supportingNote={ecommerceSelectedWorkPreviewData.supportingNote}
      />

      {/* 11 Dynamic Technology Ecosystem Section */}
      <TechnologiesSection
        id="ecommerce-tech-stack"
        eyebrow="PLATFORMS AND TOOLS"
        h2="Ecommerce Platforms and Tools We Use"
        intro="The platforms, payment providers and tools we build stores with."
        technologies={ecommerceTechnologies}
        ctaText="Running on Magento, BigCommerce, SAP, or a custom in-house ERP?"
        ctaButtonText="Discuss Custom Migration & Sync"
      />

      {/* 12 Our Process */}
      <ServiceProcess
        id="process"
        eyebrow={ecommerceProcessPreviewData.eyebrow}
        h2={ecommerceProcessPreviewData.h2}
        stages={ecommerceProcessPreviewData.stages}
      />

      {/* 13 Post-Launch */}
      <ServicePostLaunchSection
        id="beyond-launch"
        eyebrow={ecommercePostLaunchPreviewData.eyebrow}
        h2={ecommercePostLaunchPreviewData.h2}
        intro={ecommercePostLaunchPreviewData.intro}
        description={ecommercePostLaunchPreviewData.description}
        image={ecommercePostLaunchPreviewData.image}
        items={ecommercePostLaunchPreviewData.items}
        ctaText="Plan Store Optimization"
        ctaHref="#plan-project"
      />
  
      {/* 14 Business Models & Industry Carousel */}
      <ServiceIndustryCarousel
        id="business-markets"
        eyebrow={ecommerceBusinessMarkets.eyebrow}
        h2={ecommerceBusinessMarkets.h2}
        intro={ecommerceBusinessMarkets.intro}
        cards={ecommerceBusinessMarkets.cards}
        singleLineTitle
      />

      {/* 15 FAQs */}
      <ServiceFAQ
        id="faqs"
        eyebrow={ecommerceFaqPreviewData.eyebrow}
        h2={ecommerceFaqPreviewData.h2}
        faqs={ecommerceFaqPreviewData.faqs}
      />

      {/* 15 Final CTA */}
      <ServiceFinalCTA
        id="plan-project"
        eyebrow={ecommerceFinalOfferPreviewData.eyebrow}
        h2={ecommerceFinalOfferPreviewData.h2}
        intro={ecommerceFinalOfferPreviewData.intro}
      />

      {/* 16 Footer */}
      <Footer />
    </main>
  );
}
