import React from "react";
import { Metadata } from "next";
import { BookingModalProvider } from "@/components/Common/BookingModalContext";

import {
  conversionRateOptimizationMetadata,
  conversionRateOptimizationBreadcrumbs,
  conversionRateOptimizationJumpLinks,
  conversionRateOptimizationHero,
  conversionRateOptimizationProblems,
  conversionRateOptimizationOverview,
  whenYouNeedCRO,
  conversionRateOptimizationScope,
  croOpportunityFramework,
  whatWeOptimize,
  conversionRateOptimizationProcess,
  conversionRateOptimizationWhyChoose,
  conversionRateOptimizationInvestmentFactors,
  conversionRateOptimizationRelatedServices,
  conversionRateOptimizationFaqs,
  conversionRateOptimizationFinalCta,
  conversionRateOptimizationBusinessMarkets,
} from "@/data/service/conversionRateOptimization";

// Reusable Generic Service Components
import {
  ServicePageNav,
  ServiceHero,
  ServiceProblemSection,
  ServiceOverviewSection,
  ServiceSuitabilitySection,
  ServiceScopeSection,
  ServicePostLaunchSection,
  ServiceProcess,
  ServiceWhyChooseUs,
  ServiceSelectedWork,
  ServiceInvestment,
  ServiceRelatedServices,
  ServiceIndustryCarousel,
  ServiceFAQ,
  ServiceFinalCTA,
} from "@/components/services/common";


import {
  SiGoogleanalytics,
  SiGoogletagmanager,
  SiGoogleads,
} from "react-icons/si";
import { TbFlame, TbDeviceAnalytics } from "react-icons/tb";
import { FlaskConical } from "lucide-react";

import type { TechStackItem } from "@/components/services/common/ServiceFinalCTA";

const croTechTools: TechStackItem[] = [
  {
    name: "Google Analytics 4",
    category: "Funnels & Paths",
    description: "Event tracking, drop-offs, and journey attribution.",
    icon: <SiGoogleanalytics />,
  },
  {
    name: "Google Tag Manager",
    category: "Tag Architecture",
    description: "Setting up events and conversion tracking without code deploys.",
    icon: <SiGoogletagmanager />,
  },
  {
    name: "Microsoft Clarity",
    category: "Heatmaps & Replays",
    description: "Session recordings, dead clicks, and user friction points.",
    icon: <TbFlame />,
  },
  {
    name: "Google Search Console",
    category: "Search Intent",
    description: "Connecting organic landing page intent to on-page conversion paths.",
    icon: <TbDeviceAnalytics />,
  },
  {
    name: "Google Ads & Meta CAPI",
    category: "Paid Traffic",
    description: "Feeding deep conversion signals into bidding algorithms.",
    icon: <SiGoogleads />,
  },
  {
    name: "A/B Testing Platforms",
    category: "Hypothesis Lab",
    description: "Controlled variant rollouts and statistical power evaluation.",
    icon: <FlaskConical />,
  },
];


// Global Layout & Trust Components
import { Header } from "@/components/navbar/Header";
import ClientTrustMarquee from "@/components/Home2/ClientLogo";
import { Footer } from "@/sections/Footer";

export const metadata: Metadata = {
  title: conversionRateOptimizationMetadata.title,
  description: conversionRateOptimizationMetadata.description,
  keywords: conversionRateOptimizationMetadata.keywords,
  alternates: {
    canonical: conversionRateOptimizationMetadata.canonical,
  },
  openGraph: {
    title: conversionRateOptimizationMetadata.title,
    description: conversionRateOptimizationMetadata.description,
    url: conversionRateOptimizationMetadata.canonical,
  },
};

export const dynamic = "force-dynamic";

export default function ConversionRateOptimizationPage() {
  return (
    <main className="bg-[#08080C] min-h-screen w-full overflow-x-clip">
      {/* 01 Global Header */}
      <Header />

      {/* 03 Hero */}
      <ServiceHero
        eyebrow={conversionRateOptimizationHero.eyebrow}
        h1={conversionRateOptimizationHero.h1}
        p1={conversionRateOptimizationHero.p1}
        p2={conversionRateOptimizationHero.p2}
        primaryButtonText={conversionRateOptimizationHero.primaryButtonText}
        primaryButtonHref={conversionRateOptimizationHero.primaryButtonHref}
        microcopy={conversionRateOptimizationHero.microcopy}
        visualTagTitle="Analytics · UX · Optimization"
        visualImage={conversionRateOptimizationHero.image}
      />

      {/* Trust Strip Marquee */}
      <ClientTrustMarquee />


      {/* 05 What CRO Actually Means (Educational Overview) */}
      {conversionRateOptimizationOverview && (
        <ServiceOverviewSection
          id="what-is-cro"
          eyebrow={conversionRateOptimizationOverview.eyebrow}
          h2={conversionRateOptimizationOverview.h2}
          intro={conversionRateOptimizationOverview.intro}
          body={conversionRateOptimizationOverview.body}
        closingCopy={conversionRateOptimizationOverview.closingCopy}
        imageSrc={conversionRateOptimizationOverview.image}
        direction="left"
      />)}


      {/* 06 Conversion Problems We Fix */}
      <ServiceProblemSection
        id="the-problem"
        eyebrow="PROBLEMS WE FIX"
        h2="Conversion Problems We Fix"
        intro="If visitors arrive on your site but rarely enquire, book or buy, we find the exact step where they drop off and fix it."
        cards={conversionRateOptimizationProblems}
        gridCols={2}
      />

      {/* 07 What Our CRO Work Covers */}
      <ServiceScopeSection
        id="cro-scope"
        eyebrow="WHAT OUR CRO WORK COVERS"
        h2="What Our CRO Services Cover"
        intro="We look at the whole path from the first visit to the enquiry or sale."
        cards={conversionRateOptimizationScope}
      />

      {/* 08 How Much CRO Services Cost */}
      <ServiceInvestment
        id="cro-cost"
        eyebrow="COST"
        h2="How Much Do CRO Services Cost?"
        intro="A one-time conversion audit and ongoing CRO programme are scoped around your traffic volume, funnel complexity and whether design or development changes are included."
        cards={conversionRateOptimizationInvestmentFactors}
        buttonText="Get a Free Conversion Review"
        buttonHref="#contact-us"
      />

       <ServiceRelatedServices
        id="related-services"
        eyebrow="RELATED SERVICES"
        h2="Services That Work Alongside CRO"
        intro="CRO often uncovers opportunities in web development, search, paid ads and analytics."
        cards={conversionRateOptimizationRelatedServices}
        gridCols={3}
      />
      {/* 09 What We Optimize (Customer Journey Areas) */}
      <ServicePostLaunchSection
        id="what-we-optimize"
        eyebrow={whatWeOptimize.eyebrow}
        h2={whatWeOptimize.h2}
        intro={whatWeOptimize.intro}
        items={whatWeOptimize.points}
        image={whatWeOptimize.image}
        ctaText="Get a Free Conversion Review"
        ctaHref="#contact-us"
      />

      {/* 10 Our CRO Process (Diagnose → Prioritize → Hypothesize → Test → Measure) */}
      <ServiceProcess
        id="cro-process"
        eyebrow="OUR CRO PROCESS"
        h2="How Our CRO Process Works"
        intro="We go from diagnosing the data to agreed ideas to measured changes, so every change is backed by evidence."
        stages={conversionRateOptimizationProcess.map((stage) => ({
          stageNumber: stage.number || stage.stageNumber || "01",
          title: stage.title,
          description: stage.description,
        }))}
        supportingParagraph="What we need from you: access to your analytics and website, and someone who can approve changes each week."
      />

      {/* 11 Why Bixeltek */}
      <ServiceWhyChooseUs
        id="why-bixeltek"
        data={conversionRateOptimizationWhyChoose as any}
      />

      {/* 14 Related Services */}
     


      {/* 12 Industry-Specific Funnel Optimization Carousel */}
      <ServiceIndustryCarousel
        id="business-markets"
        eyebrow={conversionRateOptimizationBusinessMarkets.eyebrow}
        h2={conversionRateOptimizationBusinessMarkets.h2}
        intro={conversionRateOptimizationBusinessMarkets.intro}
        cards={conversionRateOptimizationBusinessMarkets.cards}
      />

      {/* 15 FAQs */}
      <ServiceFAQ
        id="faqs"
        eyebrow="FREQUENTLY ASKED QUESTIONS"
        h2="CRO FAQs"
        faqs={conversionRateOptimizationFaqs}
      />

      {/* 16 Final CTA */}
      <ServiceFinalCTA
          id="contact-us"
          eyebrow={conversionRateOptimizationFinalCta.eyebrow}
          h2={conversionRateOptimizationFinalCta.h2}
          intro={conversionRateOptimizationFinalCta.description}
          sectionSubtitle="CRO Diagnostic & Testing Stack"
          tools={croTechTools}
        />

      {/* 17 Global Footer */}
      <Footer />
    </main>
  );
}
