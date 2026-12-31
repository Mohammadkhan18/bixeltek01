import React from "react";
import type { Metadata } from "next";

// Data Imports
import {
  woocommerceMetadata,
  woocommerceBreadcrumbs,
  woocommerceJumpLinks,
  woocommerceHero,
  woocommerceOverview,
  woocommerceProblems,
  whenYouNeedWooCommerceDevelopment,
  woocommerceCapabilities,
  woocommerceUseCases,
  woocommerceImplementationDecisions,
  woocommerceSystems,
  woocommercePlatformComparison,
  woocommerceTechnologies,
  woocommerceProcess,
  woocommerceInvestment,
  woocommerceWhyChoose,
  woocommerceSelectedWork,
  woocommercePostLaunch,
  woocommerceRelatedServices,
  woocommerceFAQs,
  woocommerceFinalCTA,
} from "@/data/service/woocommerce";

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
  ServiceSystemCards,
  ServiceComparisonSection,
  ServiceProcess,
  ServiceWhyChooseUs,
  ServiceSelectedWork,
  ServiceInvestment,
  ServicePostLaunchSection,
  ServiceRelatedServices,
  ServiceFAQ,
  ServiceFinalCTA,
} from "@/components/services/common";

import type { TechStackItem } from "@/components/services/common/ServiceFinalCTA";
import ShopifyBeforeWeBuildSection from "@/components/services/ecommerce/ShopifyBeforeWeBuildSection";

// Icons for Tech Ecosystem & Final CTA
import {
  SiWordpress,
  SiWoocommerce,
  SiPhp,
  SiMysql,
  SiGoogleanalytics,
  SiGoogletagmanager,
} from "react-icons/si";
import {
  Layers,
  Code2,
  Database,
  PlugZap,
  ShieldCheck,
  Gauge,
  ShoppingCart,
  BarChart3,
  Search,
  Lock,
  Workflow,
} from "lucide-react";

// Global Layout & Trust Components
import { Header } from "@/components/navbar/Header";
import ClientTrustMarquee from "@/components/Home2/ClientLogo";
import { Footer } from "@/sections/Footer";

// Local Assets
import wooHeroImg from "@/assets/woocommerce-industry.webp";
import storeJourneyImg from "@/assets/Flowers Shop Ecommerce Website.png";
import wooOverview from '@/assets/woo-overview.jpg'
import wooControlPanel from '@/assets/woo-controlpanel.webp'
import whyChooseWooImg from "@/assets/why-choose-bixeltek-for-woocommerce.webp";
import wooPostLaunch from '@/assets/woocommerce-postlaunch.webp'

export const metadata: Metadata = {
  title: woocommerceMetadata.title,
  description: woocommerceMetadata.description,
  alternates: {
    canonical: woocommerceMetadata.canonical,
  },
  openGraph: {
    title: woocommerceMetadata.openGraph.title,
    description: woocommerceMetadata.openGraph.description,
    url: woocommerceMetadata.canonical,
  },
};

export const dynamic = "force-dynamic";

// Tools for Final CTA
const wooCtaTools: TechStackItem[] = [
  {
    name: "WordPress & WooCommerce Core",
    category: "Commerce Platform",
    description: "Configured with only the plugins it needs, keeping database queries lean and core files maintainable.",
    icon: <SiWoocommerce />,
  },
  {
    name: "WooCommerce REST API",
    category: "Operational Sync",
    description: "Reliable webhook dispatching and endpoint syncing for inventory, ERPs, and fulfilment.",
    icon: <PlugZap />,
  },
  {
    name: "Object Caching & Redis",
    category: "Storefront Speed",
    description: "Server-side caching strategies that safeguard dynamic carts and checkout queries.",
    icon: <Gauge />,
  },
  {
    name: "Google Analytics 4 & GTM",
    category: "Analytics Telemetry",
    description: "Verified ecommerce data layer events tracking product views, cart updates, and purchases.",
    icon: <SiGoogleanalytics />,
  },
  {
    name: "Schema & On-Page SEO",
    category: "Search Visibility",
    description: "Product and Offer structured data with clean WordPress taxonomy indexing.",
    icon: <Search />,
  },
  {
    name: "Staging & Update Protocols",
    category: "Security & QA",
    description: "Isolated staging environments with automated backups and regress-testing workflows.",
    icon: <ShieldCheck />,
  },
];

export default function WooCommerceDevelopmentPage() {
  return (
    <main className="bg-[#08080C] min-h-screen w-full overflow-x-clip">
      {/* 01 Global Header */}
      <Header />

      {/* 02 Hero Section */}
      <ServiceHero
        eyebrow={woocommerceHero.eyebrow}
        h1={woocommerceHero.h1}
        p1={woocommerceHero.p1}
        p2={woocommerceHero.p2}
        primaryButtonText={woocommerceHero.primaryButtonText}
        primaryButtonHref={woocommerceHero.primaryButtonHref}
        microcopy={woocommerceHero.microcopy}
        visualImage={wooHeroImg}
        visualTagTitle="Custom Themes · Integrations · Speed"
      />

      {/* 05 Overview Section */}
      <ServiceOverviewSection
        id="woocommerce-overview"
        eyebrow={woocommerceOverview.eyebrow}
        h2={woocommerceOverview.h2}
        intro={woocommerceOverview.intro}
        body={woocommerceOverview.body}
        closingCopy={woocommerceOverview.closingCopy}
        imageSrc={wooOverview}
        imageAlt="WooCommerce storefront design and content integration"
        direction="left"
      />

      {/* 05b WooCommerce Stores We've Built */}
      <ServiceSelectedWork
        id="woocommerce-work"
        eyebrow="OUR WORK"
        h2="WooCommerce Stores We've Built"
        intro="WooCommerce stores, WordPress shop additions and speed/checkout fixes built around real catalogues."
        cards={woocommerceSelectedWork}
        emptyStateCtaText="See All Case Studies"
        emptyStateCtaHref="/case-studies"
      />

      {/* 06 Common Challenges */}
      <ServiceProblemSection
        id="woocommerce-challenges"
        eyebrow="WOOCOMMERCE PROBLEMS WE FIX"
        h2="WooCommerce Problems We Fix"
        intro="Too many plugins, slow database queries, fragile updates and disconnected systems make a store unstable if they're not dealt with early."
        cards={woocommerceProblems}
      />
      {/* 08 Capabilities / Scope of Work */}
      <ServiceScopeSection
        id="woocommerce-capabilities"
        eyebrow="WOOCOMMERCE DEVELOPMENT SCOPE"
        h2="WooCommerce Development Services We Offer"
        intro="Store builds, theme work, catalogue setup, payments and shipping, integrations, speed fixes and migrations."
        cards={woocommerceCapabilities}
      />

      {/* 03 Client Trust Marquee */}
      <ClientTrustMarquee />


      {/* 09 Practical WooCommerce Use Cases */}
      {woocommerceUseCases && (
        <ServiceUseCaseSection
          id="woocommerce-use-cases"
          eyebrow="WOOCOMMERCE USE CASES"
          h2="When WooCommerce Is the Right Platform"
          intro="From content-rich brand sites adding a shop to stores with complex products and connected systems, these are the situations where WooCommerce works best."
          cards={woocommerceUseCases}
        />
      )}

      {/* 09b How Much Does a WooCommerce Store Cost? */}
      <ServiceInvestment
        id="woocommerce-investment"
        eyebrow={woocommerceInvestment.eyebrow}
        h2={woocommerceInvestment.h2}
        intro={woocommerceInvestment.intro}
        cards={woocommerceInvestment.cards}
        closingCopy="Paid extensions and hosting are separate. We confirm a fixed quote and timeline after reviewing your store scope."
        buttonText="Get a Fixed Quote"
        buttonHref="#contact"
      />
    
      {/* 10 Implementation Decisions (Bento Grid) */}
      <ShopifyBeforeWeBuildSection
        id="woocommerce-decisions"
        iconSet="woocommerce"
        eyebrow="BEFORE WE BUILD"
        h2="Four Decisions to Make Before Building a WooCommerce Store"
        intro="We look at what your theme can do, which plugins overlap, how your hosting performs and who will maintain the store before writing code."
        panels={woocommerceImplementationDecisions.map((d) => ({
          title: d.title,
          description: `${d.context} ${d.consideration}`,
        }))}
        supportingLink={{
          text: "See All Ecommerce Services",
          destination: "/services/ecommerce-development",
        }}
        supportingNote="We choose maintainable solutions that keep your WordPress store fast, secure and easy to manage."
      />

      {/* 11 Connected Systems & Integrations */}
      <ServiceSystemCards
        id="woocommerce-integrations"
        eyebrow="CONNECTED SYSTEMS & INTEGRATIONS"
        h2="WooCommerce Integrations: Payments, Inventory, CRM and Accounting"
        intro="A store can't work on its own. We connect WooCommerce to your payments, inventory, accounting, CRM and marketing tools."
        cards={woocommerceSystems}
        supportingNote="How we build integrations: With clear webhooks, agreed data ownership and a way to recover when something fails."
      />

      {/* 12 WooCommerce vs Custom-Coded Ecommerce Comparison */}
      <ServiceComparisonSection
        id="woocommerce-comparison"
        eyebrow={woocommercePlatformComparison.eyebrow}
        h2={woocommercePlatformComparison.h2}
        intro={woocommercePlatformComparison.intro}
        platformLabel={woocommercePlatformComparison.woocommerceLabel}
        customCodedLabel={woocommercePlatformComparison.customCodedLabel}
        rows={woocommercePlatformComparison.rows}
        platformBestFor={`WordPress Content and a Large Extension Library: ${woocommercePlatformComparison.woocommerceBestFor}`}
        customCodedBestFor={woocommercePlatformComparison.customCodedBestFor}
        closingNote={woocommercePlatformComparison.closingNote}
        pillarHref="/services/ecommerce-development/shopify"
        pillarText="Compare With Shopify"
        customEcommerceHref="/services/web-design/custom-coded-websites"
        customEcommerceText="Explore Custom-Coded Websites"
      />

      {/* 13 Structured Development Process */}
      <ServiceProcess
        id="woocommerce-process"
        eyebrow={woocommerceProcess.eyebrow}
        h2={woocommerceProcess.h2}
        intro="We plan the store before adding moving parts, then build, test in a staging copy and hand over."
        stages={woocommerceProcess.stages}
        supportingParagraph="What We Test Before Launch: We test payment flows, variant combinations and integration webhooks in a staging copy before any real customer sees them."
      />

      {/* 18 Post-Launch Support & Maintenance */}
      <ServicePostLaunchSection
        id="woocommerce-post-launch"
        eyebrow={woocommercePostLaunch.eyebrow}
        h2={woocommercePostLaunch.h2}
        intro={woocommercePostLaunch.intro}
        items={woocommercePostLaunch.points}
        image={wooPostLaunch}
        ctaText="Plan Store Maintenance"
        ctaHref="#contact"
      />

      {/* 15 Why Choose Bixeltek */}
      <ServiceWhyChooseUs
        id="why-bixeltek"
        data={{
          eyebrow: woocommerceWhyChoose.eyebrow,
          h2: woocommerceWhyChoose.h2,
          intro: woocommerceWhyChoose.intro,
          image: whyChooseWooImg,
          points: woocommerceWhyChoose.points.map((pt) => ({
            title: pt.title,
            description: pt.description,
          })),
          closingCopy: woocommerceWhyChoose.closingCopy,
          ctaText: "Plan My WooCommerce Store",
          ctaHref: "#contact",
        }}
        defaultImage={whyChooseWooImg}
      />

      {/* 19 Related Services */}
      <ServiceRelatedServices
        id="related-services"
        eyebrow="RELATED SERVICES"
        h2="Services Related to WooCommerce Development"
        intro="Explore related services across WordPress, Shopify, payment gateways, ecommerce development, SEO and Google Ads."
        cards={woocommerceRelatedServices}
        gridCols={3}
      />

      {/* 20 FAQs */}
      <ServiceFAQ
        id="woocommerce-faqs"
        eyebrow="FREQUENTLY ASKED QUESTIONS"
        h2="WooCommerce Development FAQs"
        faqs={woocommerceFAQs}
      />

      {/* 21 Final CTA & Lead Form */}
      <ServiceFinalCTA
        id="contact"
        eyebrow={woocommerceFinalCTA.eyebrow}
        h2={woocommerceFinalCTA.h2}
        intro={woocommerceFinalCTA.description}
        sectionSubtitle="What Every WooCommerce Build Includes"
        tools={wooCtaTools}
      />

      {/* 22 Global Footer */}
      <Footer />
    </main>
  );
}

