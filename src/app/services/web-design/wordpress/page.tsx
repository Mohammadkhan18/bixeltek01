import React from "react";
import type { Metadata } from "next";

// Data Imports
import {
  wordpressMetadata,
  wordpressBreadcrumbs,
  wordpressJumpLinks,
  wordpressHero,
  wordpressProblems,
  wordpressOverview,
  whenYouNeedWordPressDevelopment,
  wordpressScope,
  wordpressImplementationDecisions,
  wordpressTechnologies,
  wordpressProcess,
  wordpressWhyChoose,
  wordpressSelectedWork,
  wordpressInvestmentFactors,
  wordpressRelatedServices,
  wordpressFaqs,
  wordpressFinalCta,
} from "@/data/service/wordpress";

// Reusable Service Components
import {
  ServiceHero,
  ServicePageNav,
  ServiceSelectedWork,
  ServiceProblemSection,
  ServiceOverviewSection,
  ServiceSuitabilitySection,
  ServiceScopeSection,
  ServiceContentPanels,
  ServiceProcess,
  ServiceWhyChooseUs,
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
  SiWordpress,
  SiPhp,
  SiMysql,
  SiGoogleanalytics,
  SiGoogletagmanager,
} from "react-icons/si";
import {
  Code2,
  Database,
  Layers,
  Palette,
  Blocks,
  Workflow,
  Search,
  Gauge,
  ShieldCheck,
  HeartPulse,
} from "lucide-react";

// Global Layout & Trust Components
import { Header } from "@/components/navbar/Header";
import ClientTrustMarquee from "@/components/Home2/ClientLogo";
import { Footer } from "@/sections/Footer";

// Visual Assets
import wpDashboardImg from "@/assets/wordpress-hero.webp";
import wordpresscontrolpanel from '@/assets/wordpress-controlpanel.png'
import wpoverview from '@/assets/wordpress-overview.jpg'
import whyChooseWpImg from "@/assets/why-choose-bixeltek-for-wordpress.webp";


export const metadata: Metadata = {
  title: wordpressMetadata.title,
  description: wordpressMetadata.description,
  keywords: wordpressMetadata.keywords,
  alternates: {
    canonical: wordpressMetadata.canonical,
  },
  openGraph: {
    title: wordpressMetadata.title,
    description: wordpressMetadata.description,
    url: wordpressMetadata.canonical,
  },
};

export const dynamic = "force-dynamic";

// Technology Stack Adaptations for Honeycomb Section
const wordpressHoneycombTech: TechnologyItem[] = [
  {
    name: "Block Editor (Gutenberg)",
    icon: <Blocks className="w-full h-full text-blue-500" />,
    href: "https://wordpress.org/documentation/article/wordpress-editor/",
  },
  {
    name: "Site Editor & Block Themes",
    icon: <Palette className="w-full h-full text-indigo-500" />,
    href: "https://wordpress.org/documentation/article/site-editor/",
  },
  {
    name: "Themes & Child Themes",
    icon: <Layers className="w-full h-full text-purple-500" />,
    href: "https://wordpress.org/documentation/article/work-with-themes/",
  },
  {
    name: "Plugins & Custom Post Types",
    icon: <Code2 className="w-full h-full text-cyan-500" />,
    href: "https://wordpress.org/documentation/",
  },
  {
    name: "REST API & Headless",
    icon: <Workflow className="w-full h-full text-amber-500" />,
    href: "https://developer.wordpress.org/rest-api/",
  },
  {
    name: "Google Analytics 4 & GTM",
    icon: <SiGoogleanalytics />,
    iconColor: "text-[#E37400]",
    href: "https://analytics.google.com",
  },
  {
    name: "PHP 8+ & Custom Hooks",
    icon: <SiPhp />,
    iconColor: "text-[#777BB4]",
  },
  {
    name: "MySQL & Database Optimization",
    icon: <SiMysql />,
    iconColor: "text-[#00758F]",
  },
  {
    name: "Technical SEO & Schema",
    icon: <Search className="w-full h-full text-emerald-500" />,
  },
  {
    name: "Site Health & Performance",
    icon: <HeartPulse className="w-full h-full text-rose-500" />,
    href: "https://wordpress.org/documentation/article/site-health-screen/",
  },
];

// Tools for Final CTA
const wordpressCtaTools: TechStackItem[] = [
  {
    name: "WordPress Core & Block System",
    category: "CMS Foundation",
    description: "Configured cleanly with structured reusable blocks and custom content fields to prevent plugin dependency.",
    icon: <SiWordpress />,
  },
  {
    name: "WordPress REST API & Webhooks",
    category: "Data & Integrations",
    description: "Supported endpoints and webhook handlers connecting CRM, booking, lead forms, and business tools.",
    icon: <Workflow />,
  },
  {
    name: "Diagnostics & Object Caching",
    category: "Performance Engineering",
    description: "Server-side caching and script optimization addressing measured bottlenecks across hosting and assets.",
    icon: <Gauge />,
  },
  {
    name: "Google Analytics 4 & Tag Manager",
    category: "Measurement & Analytics",
    description: "Standardized event telemetry tracking key visitor interactions, enquiry submissions, and conversions.",
    icon: <SiGoogleanalytics />,
  },
  {
    name: "Search Architecture & Redirects",
    category: "Search Continuity",
    description: "Clean taxonomy hierarchy, XML sitemaps, semantic structure, and 301 URL migration mapping.",
    icon: <Search />,
  },
  {
    name: "Staging, Backups & Security",
    category: "Quality & Governance",
    description: "Isolated staging environments with update verification protocols and recovery plans.",
    icon: <ShieldCheck />,
  },
];

export default function WordPressDevelopmentPage() {
  return (
   <main className="bg-[#08080C] min-h-screen w-full overflow-x-clip"> 
      {/* 02 Hero Section */}
      <ServiceHero
        eyebrow={wordpressHero.eyebrow}
        h1={wordpressHero.h1}
        p1={wordpressHero.p1}
        p2={wordpressHero.p2}
        primaryButtonText={wordpressHero.primaryButtonText}
        primaryButtonHref={wordpressHero.primaryButtonHref}
        microcopy={wordpressHero.microcopy}
        visualImage={wpDashboardImg}
        visualTagTitle="Custom Themes · Blocks · Integrations"
      />

      {/* 05 Overview Section */}
      <ServiceOverviewSection
        id="wordpress-overview"
        eyebrow={wordpressOverview.eyebrow}
        h2={wordpressOverview.h2}
        intro={wordpressOverview.intro}
        body={wordpressOverview.body}
        closingCopy={wordpressOverview.closingCopy}
        imageSrc={wpoverview}
        imageAlt="WordPress custom theme and dashboard preview"
        direction="left"
      />

      {/* 05b WordPress Sites We've Built */}
      <ServiceSelectedWork
        id="wordpress-work"
        eyebrow="OUR WORK"
        h2="WordPress Websites We've Built"
        intro="WordPress builds, redesigns and migrations engineered for editing clarity, speed and conversion."
        cards={wordpressSelectedWork}
        emptyStateCtaText="See All Case Studies"
        emptyStateCtaHref="/case-studies"
      />


      {/* 06 Common Challenges */}
      <ServiceProblemSection
        id="wordpress-challenges"
        eyebrow="WORDPRESS PROBLEMS WE FIX"
        h2="WordPress Problems We Fix"
        intro="A site put together without a clear plan collects overlapping plugins, fragile add-ons, slow pages and awkward editing. These are the problems we're asked to fix most."
        cards={wordpressProblems}
        gridCols={3}
      />
      {/* 08 Capabilities / Scope of Work */}
      <ServiceScopeSection
        id="wordpress-capabilities"
        eyebrow="WORDPRESS DEVELOPMENT SCOPE"
        h2="WordPress Development Services We Offer"
        intro="New builds, theme work, redesigns, integrations, migrations, speed fixes and maintenance."
        cards={wordpressScope}
      />

      {/* 03 Client Trust Marquee */}
      <ClientTrustMarquee />


      {/* 08b How Much Does a WordPress Website Cost? */}
      <ServiceInvestment
        id="investment"
        eyebrow="PRICING"
        h2="How Much Does a WordPress Website Cost?"
        intro="A WordPress business website, redesign or maintenance plan is scoped around your templates, custom blocks, integrations and content migration. We confirm a fixed quote and timeline before work begins."
        cards={wordpressInvestmentFactors}
        closingCopy="The price depends on the number of templates, custom blocks, integrations and how much content we move."
        buttonText="Get a Fixed Quote"
        buttonHref="#final-cta"
      />

      {/* 09 Implementation Decisions & Trade-Offs (Editorial Split) */}
      <ServiceContentPanels
        id="wordpress-decisions"
        eyebrow="BEFORE WE BUILD"
        h2="Four Decisions to Make Before Building a WordPress Site"
        intro="We look at what your theme can do, whether the block editor suits your team, which plugins you depend on, what's slowing the site and the risks of moving it, before writing any code."
        panels={wordpressImplementationDecisions.map((d) => ({
          title: d.title,
          description: `${d.context} ${d.consideration}`,
        }))}
        image={wordpresscontrolpanel}
        imageAlt="WordPress implementation decision architecture"
        direction="right"
        supportingLink={{
          text: "Explore Custom-Coded & Headless Options",
          destination: "/services/web-design/custom-coded-websites",
        }}
        supportingNote="We choose practical, maintainable solutions that keep your WordPress website fast, secure, and straightforward for your team to manage."
      />

      {/* 11 Structured Delivery Process */}
      <ServiceProcess
        id="wordpress-process"
        eyebrow="OUR DELIVERY PROCESS"
        h2="How We Build Your WordPress Website"
        intro="From understanding your needs to planning, building, testing and launch, each step keeps the project on track."
        stages={wordpressProcess.map((p) => ({
          stageNumber: p.number,
          title: p.title,
          description: p.description,
        }))}
        supportingParagraph="What We Test Before Launch: We test templates on every screen size, form submissions, redirects, analytics events and editing in a staging copy before the site goes live."
      />

      <ServiceWhyChooseUs
        id="why-bixeltek"
        data={{
          eyebrow: wordpressWhyChoose.eyebrow,
          h2: wordpressWhyChoose.h2,
          intro: wordpressWhyChoose.intro,
          image: whyChooseWpImg,
          points: wordpressWhyChoose.points.map((pt) => ({
            title: pt.title,
            description: pt.description,
          })),
          closingCopy: wordpressWhyChoose.closingCopy,
          ctaText: wordpressWhyChoose.ctaText,
          ctaHref: wordpressWhyChoose.ctaHref,
        }}
        defaultImage={whyChooseWpImg}
      />

      {/* 14 Related Services (Moved below Why Bixeltek) */}
      <ServiceRelatedServices
        id="related-services"
        eyebrow="RELATED SERVICES"
        h2="Services Related to WordPress Development"
        intro="Explore related services across web design, custom-coded websites, Strapi CMS, WooCommerce, SEO, and conversion optimization."
        cards={wordpressRelatedServices}
        gridCols={3}
      />

      {/* 15 FAQs */}
      <ServiceFAQ
        id="faqs"
        eyebrow="FREQUENTLY ASKED QUESTIONS"
        h2="WordPress Development FAQs"
        faqs={wordpressFaqs}
      />

      {/* 16 Final CTA & Lead Form */}
      <ServiceFinalCTA
        id="final-cta"
        eyebrow={wordpressFinalCta.eyebrow}
        h2={wordpressFinalCta.h2}
        intro={wordpressFinalCta.description}
        sectionSubtitle="What Every WordPress Build Includes"
        tools={wordpressCtaTools}
      />

    </main>
  );
}

