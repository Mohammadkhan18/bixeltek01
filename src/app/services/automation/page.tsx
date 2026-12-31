import React from "react";
import type { Metadata } from "next";

import {
  automateMetadata,
  automateHero,
  automateOverview,
  automateCapabilities,
  automateConnectedSystems,
  automateExampleWorkflows,
  automateProcess,
  automateEngagementOptions,
  automateWhyChoose,
  automateRelatedServices,
  automateFAQs,
  automateFinalCTA,
} from "@/data/service/pillars/automate";

import {
  PillarHero,
  PillarOverview,
  PillarCapabilities,
  PillarConnected,
  AutomateExampleWorkflows,
  PillarProcess,
  PillarEngagement,
  PillarWhy,
  PillarRelated,
  PillarFinalCTA,
  PillarModalProvider,
} from "@/components/pillar";

import { ServiceFAQ, ServiceRelatedServices } from "@/components/services/common";
import ClientTrustMarquee from "@/components/Home2/ClientLogo";
import { Footer } from "@/sections/Footer";
import { Header } from "@/components/navbar/Header";
import ProofPointsBar from "@/components/Home2/ProofPointsBar";

import automateHeroImg from "@/assets/automate-hero.png";
import overviewImg from "@/assets/automation-overview.jpg";

export const metadata: Metadata = {
  title: automateMetadata.title,
  description: automateMetadata.description,
  keywords: automateMetadata.keywords,
  alternates: { canonical: automateMetadata.canonical },
  openGraph: {
    title: automateMetadata.title,
    description: automateMetadata.description,
    url: automateMetadata.canonical,
    images: [
      {
        url: "https://bixeltek.com/BIXELTEKLOGO.png",
        width: 1200,
        height: 630,
        alt: "Bixeltek - Business Automation Services",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: automateMetadata.title,
    description: automateMetadata.description,
    images: ["https://bixeltek.com/BIXELTEKLOGO.png"],
  },
};

export default function AutomationServicesPage() {
  const capabilities = automateCapabilities.map((c) => ({
    number: c.number,
    label: c.label,
    title: c.title,
    description: c.description,
    items: c.items,
    links: c.links,
    ctaText: c.ctaText,
    ctaHref: c.ctaHref,
  }));

  const processStages = automateProcess.map((stage) => ({
    number: stage.number,
    title: stage.title,
    description: stage.description,
  }));

  const engagementModels = automateEngagementOptions.map((opt) => ({
    title: opt.title,
    description: opt.description,
    bestFor: opt.bestFor,
    includes: opt.items,
    ctaText: opt.ctaText,
    ctaHref: opt.ctaHref,
  }));

  return (
    <PillarModalProvider>
      <main className="min-h-screen bg-white w-full overflow-x-clip">
        <Header />

        {/* 01. Hero */}
        <PillarHero
          {...automateHero}
          backgroundImage={automateHeroImg}
          layers={automateCapabilities.map((c) => ({ label: c.label, title: c.title }))}
        />

        {/* 02. Overview: What Business Automation Means */}
        <PillarOverview
          id="overview"
          {...automateOverview}
          image={overviewImg}
        />

        {/* 02b. Track Record */}
        <ProofPointsBar
          eyebrow="AUTOMATION TRACK RECORD"
          heading={
            <>
              Automation Results <br /> Since 2021
            </>
          }
          description="Connecting CRMs, ERPs, WhatsApp, and AI workflows for 100+ businesses and running our own SalesGrid stack internally."
          items={[
            {
              iconName: "target",
              num: "a1",
              value: "2021",
              label: "Since 2021",
              badgeText: "ESTABLISHED • WORKFLOW SYSTEMS • ",
              detail: "Building CRM, API, and workflow automations since 2021.",
              phase: "SINCE",
              accent: false,
            },
            {
              iconName: "award",
              num: "a2",
              value: "100+",
              label: "Businesses Supported",
              badgeText: "VERIFIED • CLIENT SYSTEMS • ",
              detail: "100+ businesses and practices supported across 5+ markets.",
              phase: "CLIENTS",
              accent: true,
            },
            {
              iconName: "layers",
              num: "a3",
              value: "SalesGrid",
              label: "Internal Stack",
              badgeText: "WE RUN WHAT WE BUILD • ",
              detail: "Our own SalesGrid CRM & lead-routing workflow runs daily.",
              phase: "INTERNAL",
              accent: false,
            },
            {
              iconName: "trending",
              num: "a4",
              value: "<60s",
              label: "Lead Routing",
              badgeText: "INSTANT • WHATSAPP & CRM • ",
              detail: "Automated ad-to-CRM and WhatsApp response in under a minute.",
              phase: "RESPONSE",
              accent: false,
            },
          ]}
        />


        {/* 02c. Automation Problems We Fix */}
        <ServiceRelatedServices
          id="problems-we-fix"
          eyebrow="PROBLEMS WE FIX"
          h2="Automation Problems We Fix"
          intro="Connect the tools you already use so leads, orders and reports move automatically without manual copying."
          cards={[
            {
              title: "Leads Wait Hours for a Reply",
              description:
                "Every form, ad lead and WhatsApp message gets an instant reply and lands in your CRM with an owner assigned.",
              linkText: "WhatsApp automation",
              destination: "/services/automation/whatsapp-marketing",
            },
            {
              title: "Your Team Copies Orders Into the ERP by Hand",
              description:
                "Paid orders create the invoice, update stock and send the customer a dispatch message on their own.",
              linkText: "ERP and CRM integrations",
              destination: "/services/erp-crm-integrations",
            },
            {
              title: "Reports Take a Day to Put Together",
              description:
                "Ad spend, leads, pipeline and revenue land in one dashboard that updates itself.",
              linkText: "Analytics and conversion tracking",
              destination: "/services/analytics-tracking",
            },
            {
              title: "Nobody Knows Who Owns Each Lead",
              description:
                "Rules assign every enquiry to a person, set a follow-up task and alert a manager if it isn't picked up.",
              linkText: "Explore CRM & Workflow Automation",
              destination: "#capabilities",
            },
          ]}
          gridCols={2}
        />

        {/* 03. Capabilities: Our Automation Services */}
        <PillarCapabilities
          id="capabilities"
          eyebrow="OUR AUTOMATION SERVICES"
          h2="Our Automation Services"
          intro="Explore each automation area to see the systems we connect, how we eliminate manual handoffs, and where each workflow links."
          capabilities={capabilities}
        />

        <ClientTrustMarquee />


        {/* 04. Connected Systems: Systems We Connect */}
        <PillarConnected
          id="connected-systems"
          eyebrow={automateConnectedSystems.eyebrow}
          h2={automateConnectedSystems.h2}
          intro={automateConnectedSystems.intro}
          points={automateConnectedSystems.points}
          centerLabel="Your Business"
          centerSub="Connected Systems"
        />

        {/* 04b. Example Workflows, Security & Pricing */}
        <AutomateExampleWorkflows
          workflows={automateExampleWorkflows.workflows}
          reliability={automateExampleWorkflows.reliability}
        />

        {/* 05. Process: How We Build an Automation */}
        <PillarProcess
          id="process"
          eyebrow="HOW WE BUILD AUTOMATION"
          h2="How We Build an Automation"
          intro="We document current operations and identify exception cases before connecting systems, ensuring every workflow remains dependable in production."
          stages={processStages}
        />

        {/* 07. Ways to Work Together */}
        <PillarEngagement
          id="engagement"
          eyebrow="WAYS TO WORK WITH US"
          h2="Ways to Work With Us"
          intro="From fixing a single broken workflow to orchestrating cross-platform integrations and designing full operational roadmaps."
          models={engagementModels}
          centerHeader
        />

        {/* 08. Why Bixeltek */}
        <PillarWhy
          id="why-bixeltek"
          eyebrow="WHY BIXELTEK"
          h2="Why Businesses Trust Us to Connect Their Systems"
          intro="We approach automation from business reality, ensuring workflows are maintainable, customer-friendly, and built for edge cases."
          points={automateWhyChoose}
          singleLineHeading
        />

        {/* 09. Related Services */}
        <PillarRelated
          id="related"
          eyebrow="RELATED SERVICES"
          h2="Services That Work With Automation"
          items={automateRelatedServices}
          centerHeader
        />

        {/* 10. FAQs */}
        <ServiceFAQ
          id="faqs"
          eyebrow="FREQUENTLY ASKED QUESTIONS"
          h2="Business Automation FAQs"
          faqs={automateFAQs}
        />

        {/* 11. Final CTA */}
        <PillarFinalCTA id="automation-project" {...automateFinalCTA} />

        <Footer />
      </main>
    </PillarModalProvider>
  );
}
