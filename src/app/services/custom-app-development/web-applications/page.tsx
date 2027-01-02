import React from "react";
import type { Metadata } from "next";

// Data Source of Truth for Web Applications
import {
  webApplicationsMetadata,
  webApplicationsBreadcrumbs,
  webApplicationsJumpLinks,
  webApplicationsHero,
  webApplicationsOverview,
  webApplicationsFit,
  webApplicationsScope,
  webApplicationsUseCases,
  webApplicationsControlPanels,
  webApplicationsProcess,
  webApplicationsWhyChoose,
  webApplicationsSelectedWork,
  webApplicationsInvestmentFactors,
  webApplicationsRelatedServices,
  webApplicationsFaqs,
  webApplicationsFinalCta,
} from "@/data/service/web-applications";

// Generic Reusable Service Components
import {
  ServiceHero,
  ServicePageNav,
  ServiceSelectedWork,
  ServiceOverviewSection,
  ServiceSuitabilitySection,

  ServiceContentPanels,
  ServiceProcess,
  ServiceInvestment,
  ServiceWhyChooseUs,
  ServiceRelatedServices,
  ServiceFAQ,
  ServiceFinalCTA,
} from "@/components/services/common";

import type { TechStackItem } from "@/components/services/common/ServiceFinalCTA";
import { PillarCapabilities, PillarModalProvider } from "@/components/pillar";
import WebAppTypesAnimatedSection from "@/components/services/web-applications/WebAppTypesAnimatedSection";

// Global Layout & Trust Components
import { Header } from "@/components/navbar/Header";
import ClientTrustMarquee from "@/components/Home2/ClientLogo";
import { Footer } from "@/sections/Footer";

// Visual Assets
import webAppHeroImg from "@/img01.png";
import webAppOverviewImg from "@/img03.png";
import webApplicationsControlPanelsImage from "@/assets/web-app-controlpanels.webp";
import whyChooseAppImg from "@/assets/why-choose-bixeltek-for-app-development.png";

// Icons for Tech Stack in Final CTA
import {
  SiNextdotjs,
  SiReact,
  SiTypescript,
  SiNodedotjs,
  SiPostgresql,
  SiGraphql,
} from "react-icons/si";
import {
  ShieldCheck,
  Workflow,
  Cloud,
  Layers,
  Database,
  Code2,
} from "lucide-react";

export const metadata: Metadata = {
  title: webApplicationsMetadata.title,
  description: webApplicationsMetadata.description,
  keywords: webApplicationsMetadata.keywords,
  alternates: {
    canonical: webApplicationsMetadata.canonical,
  },
  openGraph: {
    title: webApplicationsMetadata.title,
    description: webApplicationsMetadata.description,
    url: webApplicationsMetadata.canonical,
  },
};

export const dynamic = "force-dynamic";

// Curated Application Tech Stack for Final CTA
const webAppStackTools: TechStackItem[] = [
  {
    name: "Next.js & React",
    category: "Modern Frontend Architecture",
    description:
      "Server-rendered and client-side interfaces built for fast interaction, clean state management, and intuitive workflows.",
    icon: <SiNextdotjs className="w-5 h-5 text-white" />,
  },
  {
    name: "TypeScript & Node.js",
    category: "Type-Safe Backend Logic",
    description:
      "Reliable application logic and server APIs with strict type validation, reducing runtime errors and maintenance overhead.",
    icon: <SiTypescript className="w-5 h-5 text-white" />,
  },
  {
    name: "PostgreSQL & Prisma",
    category: "Relational Data Models",
    description:
      "Structured, query-optimized relational databases designed around data integrity, relations, and reliable backups.",
    icon: <SiPostgresql className="w-5 h-5 text-white" />,
  },
  {
    name: "REST & GraphQL APIs",
    category: "System Integrations",
    description:
      "Clean API integrations connecting your application with existing ERPs, CRMs, payment providers, and external tools.",
    icon: <Workflow className="w-5 h-5 text-white" />,
  },
  {
    name: "RBAC & Authentication",
    category: "Access & Governance",
    description:
      "Granular role-based permissions, session security, and user accounts tailored to internal teams and external customers.",
    icon: <ShieldCheck className="w-5 h-5 text-white" />,
  },
  {
    name: "Cloud & CI/CD Pipelines",
    category: "Operational Stability",
    description:
      "Automated staging and production deployment environments with health telemetry, error logging, and scalability.",
    icon: <Cloud className="w-5 h-5 text-white" />,
  },
];

export default function WebApplicationsPage() {
  return (
    <main className="bg-[#08080C] min-h-screen w-full overflow-x-clip">
      {/* 01 Global Header */}
      <Header />

      {/* 01 Hero */}
      <ServiceHero
        eyebrow={webApplicationsHero.eyebrow}
        h1={webApplicationsHero.h1}
        p1={webApplicationsHero.p1}
        p2={webApplicationsHero.p2}
        primaryButtonText={webApplicationsHero.primaryButtonText}
        primaryButtonHref={webApplicationsHero.primaryButtonHref}
        microcopy={webApplicationsHero.microcopy}
        visualImage={webAppHeroImg}
        visualTagTitle="Portals · Dashboards · APIs"
      />

      {/* 03 What a Web Application Is / Overview */}
      <ServiceOverviewSection
        id="web-app-overview"
        eyebrow={webApplicationsOverview.eyebrow}
        h2={webApplicationsOverview.h2}
        intro={webApplicationsOverview.intro}
        body={webApplicationsOverview.body}
        closingCopy={webApplicationsOverview.closingCopy}
        imageSrc={webAppOverviewImg}
        imageAlt="Custom web application architecture and dashboard interface"
        direction="left"
      />

      {/* 04 Web Apps We've Built */}
      <ServiceSelectedWork
        id="web-app-work"
        eyebrow="OUR WORK"
        h2="Web Applications We've Built"
        intro="Portals, internal tools and operational dashboards built around real business workflows."
        cards={webApplicationsSelectedWork}
        emptyStateCtaText="See All Case Studies"
        emptyStateCtaHref="/case-studies"
      />


      {/* 05 Problems a Web App Solves */}
      <PillarModalProvider>
        <PillarCapabilities
          id="web-app-use-cases"
          eyebrow="PROBLEMS WE SOLVE"
          h2="Problems a Custom Web Application Solves"
          intro="These are the everyday problems that usually lead a business to build its own tool."
          capabilities={webApplicationsUseCases.map((card, idx) => ({
            number: String(idx + 1).padStart(2, "0"),
            label: [
              "Spreadsheets",
              "Client Updates",
              "Approvals",
              "Data Silos",
              "Reporting",
              "MVP & SaaS",
            ][idx] ?? "Workflow",
            title: card.title,
            description: card.description,
            items: [],
            ctaText: "Discuss Your Web App",
            ctaHref: "#final-cta",
          }))}
        />
      </PillarModalProvider>

      {/* 06 Application Types / Scope */}
      <WebAppTypesAnimatedSection
        id="web-app-scope"
        eyebrow="APPLICATION TYPES & SCOPE"
        h2="Types of Web Applications We Build"
        intro="Portals, internal tools, workflow systems and dashboards."
        cards={webApplicationsScope}
      />

      {/* 02 Client Trust Marquee */}
      <ClientTrustMarquee />


      {/* 07 Control Panels & Operational Interfaces */}
      <ServiceContentPanels
        id="web-app-control-panels"
        eyebrow="CONTROL PANELS & OPERATIONAL INTERFACES"
        h2="Admin Panels and Dashboards Your Team Can Run the Business From"
        intro="A good admin panel does more than show data. It gives the right people a clear view of what's happening, lets them act on it and shows what needs attention."
        panels={webApplicationsControlPanels.map((panel) => ({
          title: panel.title,
          description: `${panel.context} ${panel.consideration}`,
        }))}
        image={webApplicationsControlPanelsImage}
        imageAlt="Business web application control panel showing operational data, workflow status and management actions"
        direction="right"
        supportingLink={{
          text: "Discuss My Web App",
          destination: "#final-cta",
        }}
        supportingNote="We design admin screens around real tasks, the right permissions and the information each user needs."
      />

      {/* 07b How Much Does a Web Application Cost? */}
      <ServiceInvestment
        id="investment"
        eyebrow="PRICING"
        h2="How Much Does a Web Application Cost?"
        intro="A focused internal tool or portal is scoped around a lean first version. Larger platforms are priced after a discovery phase based on user roles, screens, integrations and reporting."
        cards={webApplicationsInvestmentFactors}
        closingCopy="We confirm a fixed quote and timeline for the first useful version before development begins."
        buttonText="Get a Fixed Quote"
        buttonHref="#final-cta"
      />

      {/* 08 How We Work / Process */}
      <ServiceProcess
        id="web-app-process"
        eyebrow="OUR DELIVERY PROCESS"
        h2="How We Build Your Web Application"
        intro="We start with how the work really happens, then design, build and test a tool that fits it."
        stages={webApplicationsProcess.map((p) => ({
          stageNumber: p.number,
          title: p.title,
          description: p.description,
        }))}
        supportingParagraph="We validate user journeys, role permissions, API data flows, and failure states in staging before launch."
      />

      {/* 09 Why Bixeltek */}
      <ServiceWhyChooseUs
        id="why-bixeltek"
        data={{
          eyebrow: webApplicationsWhyChoose.eyebrow,
          h2: webApplicationsWhyChoose.h2,
          intro: webApplicationsWhyChoose.intro,
          points: webApplicationsWhyChoose.points,
          closingCopy: webApplicationsWhyChoose.closingCopy,
        }}
        defaultImage={whyChooseAppImg}
        direction="left"
      />

      {/* 10 Related Services */}
      <ServiceRelatedServices
        id="related-services"
        eyebrow="RELATED SERVICES"
        h2="Related Development Services"
        intro="Explore related services across custom apps, business websites, headless CMS and workflow automation."
        cards={webApplicationsRelatedServices}
        gridCols={3}
      />

      {/* 11 Frequently Asked Questions */}
      <ServiceFAQ
        id="faqs"
        eyebrow="FREQUENTLY ASKED QUESTIONS"
        h2="Web Application Development FAQs"
        faqs={webApplicationsFaqs}
      />

      {/* 12 Final CTA & Lead Form */}
      <ServiceFinalCTA
        id="final-cta"
        eyebrow={webApplicationsFinalCta.eyebrow}
        h2={webApplicationsFinalCta.h2}
        intro={webApplicationsFinalCta.description}
        supportingCopy={webApplicationsFinalCta.supportingCopy}
        sectionSubtitle="Application Stack and Standards"
        tools={webAppStackTools}
      />

      {/* 13 Footer */}
      <Footer />
    </main>
  );
}
