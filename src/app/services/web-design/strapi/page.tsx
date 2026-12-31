import React from "react";
import type { Metadata } from "next";

// Data Imports
import {
  strapiMetadata,
  strapiBreadcrumbs,
  strapiJumpLinks,
  strapiHero,
  strapiProblems,
  strapiOverview,
  whenYouNeedStrapiDevelopment,
  strapiScope,
  strapiUseCases,
  strapiImplementationDecisions,
  strapiTechnologies,
  strapiProcess,
  strapiWhyChoose,
  strapiSelectedWork,
  strapiInvestmentFactors,
  strapiRelatedServices,
  strapiFaqs,
  strapiFinalCta,
} from "@/data/service/strapi";

// Reusable Service Components
import {
  ServiceHero,
  ServicePageNav,
  ServiceSelectedWork,
  ServiceProblemSection,
  ServiceOverviewSection,
  ServiceSuitabilitySection,
  ServiceScopeSection,
  ServiceUseCaseSection,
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
  SiStrapi,
  SiNextdotjs,
  SiReact,
  SiGraphql,
  SiPostgresql,
  SiNodedotjs,
  SiTypescript,
  SiGoogleanalytics,
} from "react-icons/si";
import {
  Layers,
  Code2,
  Database,
  Blocks,
  Workflow,
  Search,
  Gauge,
  ShieldCheck,
  Eye,
  Lock,
} from "lucide-react";

// Global Layout & Trust Components
import { Header } from "@/components/navbar/Header";
import ClientTrustMarquee from "@/components/Home2/ClientLogo";
import { Footer } from "@/sections/Footer";

// Visual Assets
import whyChooseAppImg from "@/assets/why-choose-bixeltek-for-strapi.png";
import strapiHeroImg from '@/assets/strapi-hero.png'
import  strapiOverviewImg from '@/assets/strapi-overview.png'
import strapiControlPanelImg from '@/assets/strapicontrolpanels.png' 
import uiVisualsImg from "@/assets/shopify-ui-components-visuals.png";

export const metadata: Metadata = {
  title: strapiMetadata.title,
  description: strapiMetadata.description,
  keywords: strapiMetadata.keywords,
  alternates: {
    canonical: strapiMetadata.canonical,
  },
  openGraph: {
    title: strapiMetadata.title,
    description: strapiMetadata.description,
    url: strapiMetadata.canonical,
  },
};

export const dynamic = "force-dynamic";

// Technology Stack Adaptations for Honeycomb Section
const strapiHoneycombTech: TechnologyItem[] = [
  {
    name: "Strapi v4 / v5 Core",
    icon: <SiStrapi className="w-full h-full text-[#4945FF]" />,
    href: "https://docs.strapi.io/cms/intro",
  },
  {
    name: "Next.js & App Router",
    icon: <SiNextdotjs className="w-full h-full text-white" />,
    href: "https://nextjs.org",
  },
  {
    name: "Content-Type Builder",
    icon: <Blocks className="w-full h-full text-indigo-400" />,
    href: "https://docs.strapi.io/cms/features/content-type-builder",
  },
  {
    name: "GraphQL & REST APIs",
    icon: <SiGraphql className="w-full h-full text-[#E10098]" />,
    href: "https://docs.strapi.io/cms/api/rest",
  },
  {
    name: "TypeScript & Node.js",
    icon: <SiTypescript className="w-full h-full text-[#3178C6]" />,
  },
  {
    name: "PostgreSQL & Database",
    icon: <SiPostgresql className="w-full h-full text-[#4169E1]" />,
  },
  {
    name: "RBAC & Custom Roles",
    icon: <Lock className="w-full h-full text-amber-500" />,
    href: "https://docs.strapi.io/cms/features/rbac",
  },
  {
    name: "Draft & Live Preview",
    icon: <Eye className="w-full h-full text-cyan-400" />,
  },
  {
    name: "Webhooks & Sync",
    icon: <Workflow className="w-full h-full text-emerald-400" />,
  },
  {
    name: "Deployment & Caching",
    icon: <Gauge className="w-full h-full text-rose-400" />,
  },
];

// Tools for Final CTA
const strapiCtaTools: TechStackItem[] = [
  {
    name: "Strapi Headless CMS",
    category: "Structured Content Backend",
    description: "Configured with modular collection types, single types, and reusable components tailored to editorial workflows.",
    icon: <SiStrapi />,
  },
  {
    name: "REST & GraphQL Endpoints",
    category: "API Telemetry & Delivery",
    description: "Explicit query population, field filtering, and deep relation retrieval without payload bloating.",
    icon: <SiGraphql />,
  },
  {
    name: "Role-Based Access & Permissions",
    category: "Access & Governance",
    description: "Granular permissions for content creators, managers, and external API consumers.",
    icon: <ShieldCheck />,
  },
  {
    name: "Draft & Live Preview Mode",
    category: "Editorial Experience",
    description: "Secure preview pipelines letting editors preview unpublished content on live Next.js frontends.",
    icon: <Eye />,
  },
  {
    name: "Webhooks & External Integrations",
    category: "Connected Workflows",
    description: "Automated ISR revalidation, search indexing, and CRM synchronization triggers on content publish.",
    icon: <Workflow />,
  },
  {
    name: "Environments & Database Backups",
    category: "Operational Stability",
    description: "Separated staging and production environments with migration scripting and automated backup plans.",
    icon: <Database />,
  },
];

export default function StrapiDevelopmentPage() {
  return (
    <main className="bg-[#08080C] min-h-screen w-full overflow-x-clip">
      <ServiceHero
        eyebrow={strapiHero.eyebrow}
        h1={strapiHero.h1}
        p1={strapiHero.p1}
        p2={strapiHero.p2}
        primaryButtonText={strapiHero.primaryButtonText}
        primaryButtonHref="#contact-us"
        microcopy={strapiHero.microcopy}
        visualImage={strapiHeroImg}
        visualTagTitle="Content Models · APIs · Next.js"
      />

      <ServiceOverviewSection
        id="strapi-overview"
        eyebrow={strapiOverview.eyebrow}
        h2={strapiOverview.h2}
        intro={strapiOverview.intro}
        body={strapiOverview.body}
        closingCopy={strapiOverview.closingCopy}
        imageSrc={strapiOverviewImg}
        imageAlt="Strapi headless CMS architecture and editorial experience preview"
        direction="left"
      />

      {/* 05b Strapi Projects We've Built */}
      <ServiceSelectedWork
        id="strapi-work"
        eyebrow="OUR WORK"
        h2="Strapi and Headless CMS Projects We've Built"
        intro="Headless CMS builds, multilingual Arabic/English platforms and multi-channel content hubs."
        cards={strapiSelectedWork}
        emptyStateCtaText="See All Case Studies"
        emptyStateCtaHref="/case-studies"
      />


      <ServiceProblemSection
        id="strapi-challenges"
        eyebrow="PROBLEMS WE FIX"
        h2="Content Management Problems a Headless CMS Fixes"
        intro="Without a clear content model, sensible API queries and previews, a headless setup can make editing harder instead of easier. These are the problems we fix."
        cards={strapiProblems}
        gridCols={3}
      />

      {/* 08 Capabilities / Scope of Work */}
      <ServiceScopeSection
        id="strapi-capabilities"
        eyebrow="STRAPI DEVELOPMENT SCOPE"
        h2="Strapi Development Services We Offer"
        intro="Setup, content modelling, Next.js or React frontends, APIs, previews, permissions, integrations, migrations and hosting."
        cards={strapiScope}
      />

      <ClientTrustMarquee />


      {/* 09 Practical Strapi Use Cases */}
      {strapiUseCases && (
        <ServiceUseCaseSection
          id="strapi-use-cases"
          eyebrow="STRAPI USE CASES"
          h2="When Strapi Is the Right CMS"
          intro="From publishing to several channels to Arabic and English platforms and business portals, these are the projects where Strapi works best."
          cards={strapiUseCases}
        />
      )}

      {/* 09b How Much Does Strapi Development Cost? */}
      <ServiceInvestment
        id="investment"
        eyebrow="PRICING"
        h2="How Much Does Strapi Development Cost?"
        intro="A Strapi CMS with a Next.js website vs adding Strapi to an existing front end is scoped around your content model, languages, custom APIs and hosting. Strapi Cloud or server hosting is paid separately."
        cards={strapiInvestmentFactors}
        closingCopy="We confirm a fixed quote and timeline after reviewing your content model and front-end scope."
        buttonText="Get a Fixed Quote"
        buttonHref="#contact-us"
      />

      {/* 10 Implementation Decisions & Trade-Offs (Editorial Split) */}
      <ServiceContentPanels
        id="strapi-decisions"
        eyebrow="BEFORE WE BUILD"
        h2="Four Decisions to Make Before a Strapi Project"
        intro="We look at your content structure, how pages will request data, whether you need custom plugins and where Strapi will be hosted before writing code."
        panels={strapiImplementationDecisions.map((d) => ({
          title: d.title,
          description: `${d.context} ${d.consideration}`,
        }))}
        image={strapiControlPanelImg}
        imageAlt="Strapi implementation decision architecture"
        direction="right"
        supportingLink={{
          text: "Explore Web Design & Development",
          destination: "/services/web-design",
        }}
        supportingNote="We choose practical solutions that keep your content platform secure, easy to grow and simple for editors to use."
      />

      {/* 11 Structured Delivery Process */}
      <ServiceProcess
        id="strapi-process"
        eyebrow="OUR DELIVERY PROCESS"
        h2="How We Build Your Strapi CMS"
        intro="From understanding your content to modelling, building, testing and handover, each step keeps the project on track."
        stages={strapiProcess.map((p) => ({
          stageNumber: p.number,
          title: p.title,
          description: p.description,
        }))}
        supportingParagraph="What We Test Before Launch: We test content relationships, permission rules, draft previews, mobile layouts and webhook triggers before going live."
      />

      <ServiceWhyChooseUs
        id="why-bixeltek"
        data={{
          eyebrow: strapiWhyChoose.eyebrow,
          h2: strapiWhyChoose.h2,
          intro: strapiWhyChoose.intro,
          image: whyChooseAppImg,
          points: strapiWhyChoose.points.map((pt) => ({
            title: pt.title,
            description: pt.description,
          })),
          closingCopy: strapiWhyChoose.closingCopy,
          ctaText: strapiWhyChoose.ctaText,
          ctaHref: "#contact-us",
        }}
        defaultImage={whyChooseAppImg}
      />

      {/* 14 Related Services (Moved below Why Bixeltek) */}
      <ServiceRelatedServices
        id="related-services"
        eyebrow="RELATED SERVICES"
        h2="Services Related to Strapi Development"
        intro="Explore related services across web design, WordPress, custom-coded websites, mobile apps, ecommerce and SEO."
        cards={strapiRelatedServices}
        gridCols={3}
      />

      {/* 15 FAQs */}
      <ServiceFAQ
        id="faqs"
        eyebrow="FREQUENTLY ASKED QUESTIONS"
        h2="Strapi Development FAQs"
        faqs={strapiFaqs}
      />

      {/* 16 Final CTA & Lead Form */}
      <ServiceFinalCTA
        id="contact-us"
        eyebrow={strapiFinalCta.eyebrow}
        h2={strapiFinalCta.h2}
        intro={strapiFinalCta.description}
        sectionSubtitle="What Every Strapi Build Includes"
        tools={strapiCtaTools}
      />

    </main>
  );
}

