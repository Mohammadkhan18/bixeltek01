import React from "react";
import type { Metadata } from "next";

// Data Imports
import {
  shopifyMetadata,
  shopifyBreadcrumbs,
  shopifyJumpLinks,
  shopifyHero,
  shopifyProblems,
  shopifyOverview,
  shopifyPlatformFit,
  whenYouNeedShopifyDevelopment,
  shopifyScope,
  shopifyUseCases,
  shopifyImplementationDecisions,
  shopifyPlatformComparison,
  shopifySeoAndQa,
  shopifyTechnologies,
  shopifyProcess,
  shopifyWhyChoose,
  shopifySelectedWork,
  shopifyInvestmentFactors,
  shopifyRelatedServices,
  shopifyFaqs,
  shopifyFinalCta,
} from "@/data/service/shopify";

// Reusable Service Components
import {
  ServiceHero,
  ServicePageNav,
  ServiceProblemSection,
  ServiceOverviewSection,
  ServiceSuitabilitySection,
  ServiceScopeSection,
  ServiceUseCaseSection,
  ServiceContentPanels,
  ServiceComparisonSection,
  ServiceProcess,
  ServiceWhyChooseUs,
  ServiceSelectedWork,
  ServiceInvestment,
  ServiceRelatedServices,
  ServiceFAQ,
  ServiceFinalCTA,
} from "@/components/services/common";

import TechnologiesSection from "@/components/services/common/ServiceTechnologySection";
import type { TechnologyItem } from "@/components/services/common/ServiceTechnologySection";
import type { TechStackItem } from "@/components/services/common/ServiceFinalCTA";

// Icons for Tech Ecosystem & Final CTA
import {
  SiShopify,
  SiGoogleanalytics,
  SiGoogletagmanager,
  SiMeta,
} from "react-icons/si";
import {
  ShoppingBag,
  Code2,
  Workflow,
  Search,
  Cpu,
  Database,
  Mail,
} from "lucide-react";

// Global Layout & Trust Components
import { Header } from "@/components/navbar/Header";
import ClientTrustMarquee from "@/components/Home2/ClientLogo";
import { Footer } from "@/sections/Footer";

// Local Assets
import shopifyHeroImg from "@/assets/shopify-industry.webp";
import storeJourneyImg from "@/assets/shopify-overview.jpg";
import shopifyPanels from '@/assets/shopify-ui-components-visuals.png'
import whyChooseShopifyImg from "@/assets/why-choose-bixeltek-for-shopify.webp";

export const metadata: Metadata = {
  title: shopifyMetadata.title,
  description: shopifyMetadata.description,
  keywords: shopifyMetadata.keywords,
  alternates: {
    canonical: shopifyMetadata.canonical,
  },
  openGraph: {
    title: shopifyMetadata.title,
    description: shopifyMetadata.description,
    url: shopifyMetadata.canonical,
  },
};

export const dynamic = "force-dynamic";

// Technology Stack Adaptations for Honeycomb Section
const shopifyHoneycombTech: TechnologyItem[] = [
  {
    name: "Online Store 2.0",
    icon: <SiShopify />,
    iconColor: "text-[#95BF47]",
  },
  {
    name: "Liquid Templates",
    icon: <Code2 className="w-full h-full text-blue-500" />,
  },
  {
    name: "GraphQL Storefront API",
    icon: <Cpu className="w-full h-full text-pink-500" />,
  },
  {
    name: "Checkout Extensibility",
    icon: <ShoppingBag className="w-full h-full text-purple-500" />,
  },
  {
    name: "Google Analytics 4",
    icon: <SiGoogleanalytics />,
    iconColor: "text-[#E37400]",
  },
  {
    name: "Google Tag Manager",
    icon: <SiGoogletagmanager />,
    iconColor: "text-[#246FDB]",
  },
  {
    name: "Meta Conversions API",
    icon: <SiMeta />,
    iconColor: "text-[#0081FB]",
  },
  {
    name: "Klaviyo & CRM",
    icon: <Mail className="w-full h-full text-indigo-500" />,
  },
  {
    name: "Webhooks & Automation",
    icon: <Workflow className="w-full h-full text-amber-500" />,
  },
  {
    name: "ERP & Inventory Sync",
    icon: <Database className="w-full h-full text-emerald-500" />,
  },
];

// Tools for Final CTA
const shopifyCtaTools: TechStackItem[] = [
  {
    name: "Shopify Online Store 2.0",
    category: "Storefront & Theme",
    description: "Modular sections, JSON templates, and app blocks without theme clutter.",
    icon: <SiShopify />,
  },
  {
    name: "GraphQL & Webhooks",
    category: "Data Connections",
    description: "Reliable synchronization between Shopify Admin, ERPs, and fulfillment pipelines.",
    icon: <Workflow />,
  },
  {
    name: "Google Analytics 4 & GTM",
    category: "Conversion Funnels",
    description: "Validated purchase, checkout, and cart interaction telemetry.",
    icon: <SiGoogleanalytics />,
  },
  {
    name: "Meta Conversions API (CAPI)",
    category: "Paid Attribution",
    description: "Server-side event dispatching for high-signal ad optimization.",
    icon: <SiMeta />,
  },
  {
    name: "SEO Canonical & Schema",
    category: "Organic Visibility",
    description: "Clean URL structure, 301 redirect mapping, and Product JSON-LD schema.",
    icon: <Search />,
  },
  {
    name: "Checkout Extensibility",
    category: "Checkout Mechanics",
    description: "App-based checkout UI and functions tailored to plan entitlements.",
    icon: <ShoppingBag />,
  },
];

export default function ShopifyDevelopmentPage() {
  return (
    <main className="bg-[#08080C] min-h-screen w-full overflow-x-clip">
      <Header/>

      {/* 02 Hero Section */}
      <ServiceHero
        eyebrow={shopifyHero.eyebrow}
        h1={shopifyHero.h1}
        p1={shopifyHero.p1}
        p2={shopifyHero.p2}
        primaryButtonText={shopifyHero.primaryButtonText}
        primaryButtonHref={shopifyHero.primaryButtonHref}
        microcopy={shopifyHero.microcopy}
        visualImage={shopifyHeroImg}
        visualTagTitle="Theme Customization · Integrations · Migration"
      />

      {/* 03 Client Trust Marquee */}
      <ClientTrustMarquee />

      <ServiceOverviewSection
        id="shopify-overview"
        eyebrow={shopifyOverview.eyebrow}
        h2={shopifyOverview.h2}
        intro={shopifyOverview.intro}
        body={shopifyOverview.body}
        closingCopy={shopifyOverview.closingCopy}
        imageSrc={storeJourneyImg}
        imageAlt="Shopify storefront design and architecture preview"
        direction="left"
      />

      {/* 04 Shopify Stores We've Built */}
      <ServiceSelectedWork
        id="shopify-work"
        eyebrow="OUR WORK"
        h2="Shopify Stores We've Built"
        intro="Shopify storefronts, migrations and custom integrations built around how brands sell and fulfil orders."
        cards={shopifySelectedWork}
        emptyStateCtaText="See All Case Studies"
        emptyStateCtaHref="/case-studies"
      />

      {/* 05 Shopify Problems We Fix */}
      <ServiceProblemSection
        id="shopify-challenges"
        eyebrow="PROBLEMS WE FIX"
        h2="Shopify Problems We Fix"
        intro="Most Shopify bottlenecks come from slow theme code, overlapping apps, or disconnected inventory and tracking."
        cards={shopifyProblems}
        gridCols={2}
      />

      {/* 09 Capabilities / Scope of Work */}
      <ServiceScopeSection
        id="shopify-capabilities"
        eyebrow="SHOPIFY DEVELOPMENT SCOPE"
        h2="Shopify Development Services We Offer"
        intro="Store setup, theme customization, custom sections, migrations, integrations and SEO-ready builds."
        cards={shopifyScope}
      />

      {/* 10 Practical Shopify Use Cases */}
      {shopifyUseCases && (
        <ServiceUseCaseSection
          id="shopify-use-cases"
          eyebrow="SHOPIFY STORE SCENARIOS"
          h2="When Shopify Is the Right Platform"
          intro="From new brand launches to growing catalogues and connected operations, these are the situations where Shopify works best."
          cards={shopifyUseCases}
        />
      )}

      {/* 10b How Much Does a Shopify Store Cost? */}
      <ServiceInvestment
        id="investment"
        eyebrow="PRICING"
        h2="How Much Does a Shopify Store Cost?"
        intro="A Shopify store on a customized theme, a custom theme build, or a platform migration is scoped around your catalogue, integrations and store features. Shopify's own plan and app fees are paid separately."
        cards={shopifyInvestmentFactors}
        closingCopy="We confirm a fixed quote and timeline after reviewing your store scope and integrations."
        buttonText="Get a Fixed Quote"
        buttonHref="#final-cta"
      />

      {/* 12 Shopify vs Custom-Coded Ecommerce Comparison */}
      <ServiceComparisonSection
        id="shopify-comparison"
        eyebrow={shopifyPlatformComparison.eyebrow}
        h2={shopifyPlatformComparison.h2}
        intro={shopifyPlatformComparison.intro}
        platformLabel={shopifyPlatformComparison.platformLabel}
        customCodedLabel={shopifyPlatformComparison.customCodedLabel}
        rows={shopifyPlatformComparison.rows}
        platformBestFor={shopifyPlatformComparison.platformBestFor}
        customCodedBestFor={shopifyPlatformComparison.customCodedBestFor}
        closingNote={shopifyPlatformComparison.closingNote}
        pillarHref="/services/ecommerce-development"
        pillarText="Explore Ecommerce Development"
        customEcommerceHref="/services/web-design/custom-coded-websites"
        customEcommerceText="Explore Custom-Coded Websites"
      />

      {/* 11 Implementation Decisions & Trade-Offs (Editorial Split - 4 Panels) */}
      <ServiceContentPanels
        id="shopify-decisions"
        eyebrow="BEFORE WE BUILD"
        h2="Four Decisions to Make Before Building a Shopify Store"
        intro="We look at your store's needs, Shopify's limits and long-term upkeep before choosing how to build."
        panels={shopifyImplementationDecisions.map((d) => ({
          title: d.title,
          description: `${d.context} ${d.consideration}`,
        }))}
        image={shopifyPanels}
        imageAlt="Shopify implementation decision architecture"
        direction="right"
        supportingLink={{
          text: "Explore Our Ecommerce Development Solutions",
          destination: "/services/ecommerce-development",
        }}
        supportingNote="We choose the simplest solution that meets your needs and is easy to maintain."
      />

      {/* 14 Technology & Integration Ecosystem (Honeycomb Cluster) */}
      <TechnologiesSection
        id="shopify-integrations"
        eyebrow="TECHNOLOGY & INTEGRATIONS"
        h2="Shopify Integrations: ERP, CRM, Shipping and Analytics"
        intro="We connect your Shopify store to your ERP, CRM, fulfilment and analytics tools through Shopify's APIs, webhooks and app extensions."
        technologies={shopifyHoneycombTech}
        centerTitle="Shopify Core"
        centerSubtitle="Online Store 2.0"
        centerIcon={<SiShopify className="text-white" />}
        ctaTitle="Have your own or third-party systems?"
        ctaText="We connect custom APIs, ERP software and marketing tools directly to Shopify."
        ctaButtonText="Get in Touch"
        ctaHref="#final-cta"
      />

      {/* 15 Structured Delivery Process */}
      <ServiceProcess
        id="shopify-process"
        eyebrow="OUR DELIVERY PROCESS"
        h2="How We Build Your Shopify Store"
        intro="From understanding your needs to testing payments and launch, each step keeps the build on track."
        stages={shopifyProcess.map((p) => ({
          stageNumber: p.number,
          title: p.title,
          description: p.description,
        }))}
        supportingParagraph="What We Check Before Launch: We run launch checks in a staging copy and document the handover, because those are what keep a store stable long after launch."
      />

      {/* 16 Why Choose Bixeltek */}
      <ServiceWhyChooseUs
        id="why-bixeltek"
        data={{
          eyebrow: shopifyWhyChoose.eyebrow,
          h2: shopifyWhyChoose.h2,
          intro: shopifyWhyChoose.intro,
          image: whyChooseShopifyImg,
          points: shopifyWhyChoose.points.map((pt) => ({
            title: pt.title,
            description: pt.description,
          })),
          closingCopy: shopifyWhyChoose.closingCopy,
          ctaText: "Plan My Shopify Store",
          ctaHref: "#final-cta",
        }}
        defaultImage={whyChooseShopifyImg}
      />

      {/* 18 Related Services (Moved below Why Bixeltek) */}
      <ServiceRelatedServices
        id="related-services"
        eyebrow="RELATED SERVICES"
        h2="Services Related to Shopify Development"
        intro="Explore related services across ecommerce development, WooCommerce, payment gateways, paid acquisition, CRO and web design."
        cards={shopifyRelatedServices}
        gridCols={3}
      />

      {/* 20 FAQs */}
      <ServiceFAQ
        id="faqs"
        eyebrow="FREQUENTLY ASKED QUESTIONS"
        h2="Shopify Development FAQs"
        faqs={shopifyFaqs}
      />

      {/* 21 Final CTA & Interactive Contact Form */}
      <ServiceFinalCTA
        id="final-cta"
        eyebrow={shopifyFinalCta.eyebrow}
        h2={shopifyFinalCta.h2}
        intro={shopifyFinalCta.description}
      />
    <Footer/>
    </main>
  );
}

