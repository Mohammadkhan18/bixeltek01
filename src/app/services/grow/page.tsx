import React from "react";
import type { Metadata } from "next";

import {
  growMetadata,
  growJumpLinks,
  growHero,
  growOverview,
  growCapabilities,
  growSelectedWork,
  growJourney,
  growChannelMixAndPricingData,
  growProcess,
  growEngagementOptions,
  growWhyChoose,
  growRelatedServices,
  growFAQs,
  growFinalCTA,
} from "@/data/service/pillars/grow";

import {
  PillarHero,
  PillarJumpNav,
  PillarOverview,
  PillarCapabilities,
  PillarConnected,
  GrowChannelMixAndPricing,
  PillarProcess,
  PillarEngagement,
  PillarWhy,
  PillarRelated,
  PillarFinalCTA,
  PillarModalProvider,
} from "@/components/pillar";

import { ServiceFAQ, ServiceSelectedWork, ServiceRelatedServices } from "@/components/services/common";
import ClientTrustMarquee from "@/components/Home2/ClientLogo";
import { Footer } from "@/sections/Footer";
import { Header } from "@/components/navbar/Header";

import growHeroImg from "@/assets/grow-hero.jpg";
import overviewImg from '@/assets/bixeltek-team-3.jpeg'
import dentalClinicImg from "@/assets/dental-clinic.jpg";
import bikeRepairImg from "@/assets/bike-repairing-services.jpg";
import tumblewashImg from "@/assets/tumblewash.jpg";

export const metadata: Metadata = {
  title: growMetadata.title,
  description: growMetadata.description,
  keywords: growMetadata.keywords,
  alternates: { canonical: growMetadata.canonical },
  openGraph: {
    title: growMetadata.title,
    description: growMetadata.description,
    url: growMetadata.canonical,
    images: [
      {
        url: "https://bixeltek.com/BIXELTEKLOGO.png",
        width: 1200,
        height: 630,
        alt: "Bixeltek - Grow Performance Marketing & Ads",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: growMetadata.title,
    description: growMetadata.description,
    images: ["https://bixeltek.com/BIXELTEKLOGO.png"],
  },
};

const workImages = [tumblewashImg, dentalClinicImg, bikeRepairImg];

export default function GrowPillarPage() {
  const capabilities = growCapabilities.map((c) => ({
    number: c.number,
    label: c.label,
    title: c.title,
    description: c.description,
    items: c.items,
    links: c.links,
    ctaText: c.ctaText,
    ctaHref: c.ctaHref,
  }));

  const selectedWorkCards = growSelectedWork.map((study, idx) => ({
    title: study.title,
    description: study.description,
    periodLabel: study.category,
    linkText: study.ctaText,
    destination: study.href,
    metricHighlight: study.metrics
      .map((m) => `${m.value} ${m.label}`)
      .join(" · "),
    image: workImages[idx % workImages.length],
  }));

  const processStages = growProcess.map((stage) => ({
    number: stage.number,
    title: stage.title,
    description: stage.description,
  }));

  const engagementModels = growEngagementOptions.map((opt) => ({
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
          {...growHero}
          backgroundImage={growHeroImg}
          layers={growCapabilities.map((c) => ({ label: c.label, title: c.title }))}
        />

        {/* 02. Overview: The Growth Layer */}
        <PillarOverview
          id="overview"
          {...growOverview}
          image={overviewImg}
        />

        {/* 02b. Results (replaces generic stats block) */}
        <ServiceSelectedWork
          id="selected-work"
          eyebrow="RESULTS"
          h2="Digital Marketing Results for Our Clients"
          intro="Verified outcomes from Google Ads, local SEO, and landing page rebuilds across local services and clinics."
          cards={selectedWorkCards}
        />


        {/* 03. Our Digital Marketing Services */}
        <PillarCapabilities
          id="capabilities"
          eyebrow="OUR DIGITAL MARKETING SERVICES"
          h2="Google Ads, SEO, Meta Ads, CRO and Analytics: How Each One Helps"
          intro="See what each service covers and when it's the right place to start."
          capabilities={capabilities}
        />

        {/* 04. Digital Marketing Problems We Fix */}
        <ServiceRelatedServices
          id="problems-we-fix"
          eyebrow="PROBLEMS WE FIX"
          h2="Digital Marketing Problems We Fix"
          intro="Each problem maps directly to the service that resolves it—from wasted ad spend and missing rankings to broken tracking."
          cards={[
            {
              title: "Google Ads Spend Is Rising but Leads Aren't",
              description:
                "We cut search terms that waste budget, rebuild campaigns around high-intent searches and send each ad group to its own landing page.",
              linkText: "Google Ads management",
              destination: "/services/google-ads",
            },
            {
              title: "Your Website Doesn't Show Up on Google",
              description:
                "We fix the technical issues and page content that keep you out of results, then build pages for the services and areas you want to win.",
              linkText: "SEO services",
              destination: "/services/seo-services",
            },
            {
              title: "Facebook and Instagram Ads Bring Clicks but No Customers",
              description:
                "We test offers and creatives, tighten audiences and connect lead forms to your CRM so every lead gets a fast reply.",
              linkText: "Meta Ads management",
              destination: "/services/meta-ads",
            },
            {
              title: "You Get Traffic but Few Enquiries",
              description:
                "We find where visitors leave and fix the page, the offer and the form before you spend more on traffic.",
              linkText: "Conversion rate optimization",
              destination: "/services/conversion-rate-optimization",
            },
            {
              title: "You Can't Tell Which Marketing Is Working",
              description:
                "We set up GA4, Google Tag Manager and call tracking so you can see the cost of each lead by channel.",
              linkText: "Analytics and conversion tracking",
              destination: "/services/analytics-tracking",
            },
          ]}
          gridCols={3}
        />

        <ClientTrustMarquee />


        {/* 05. How We Connect the Customer Journey */}
        <PillarConnected
          id="growth-system"
          eyebrow="FROM SEARCH TO SALE"
          h2="How We Turn Searches and Clicks Into Customers"
          intro={growJourney.intro}
          points={growJourney.points}
          centerLabel="Customer Journey"
          centerSub="Search to Sale"
        />

        {/* 05b. Channel Mix, Pricing & Sample Monthly Report */}
        <GrowChannelMixAndPricing
          industries={growChannelMixAndPricingData.industries}
          pricingCards={growChannelMixAndPricingData.pricingCards}
          reportMetrics={growChannelMixAndPricingData.reportMetrics}
        />

        {/* 06. How We Work (all 6 steps) */}
        <PillarProcess
          id="process"
          eyebrow="HOW WE WORK"
          h2="How a Digital Marketing Engagement Works"
          intro="Six steps, from the first call to the monthly plan, each with what you receive."
          stages={processStages}
        />

        {/* 07. Ways to Work Together */}
        <PillarEngagement
          id="engagement"
          eyebrow="WAYS TO WORK TOGETHER"
          h2="Ways to Work With Us"
          intro="A one-off project, a monthly retainer or an audit first."
          models={engagementModels}
        />

        {/* 08. Why Bixeltek */}
        <PillarWhy
          id="why-bixeltek"
          eyebrow="WHY BIXELTEK"
          h2="Why Businesses Choose Bixeltek for Digital Marketing"
          intro="We connect your marketing with the landing pages, tracking and follow-up that decide whether it pays off."
          points={growWhyChoose}
        />

        {/* 09. Related Services */}
        <PillarRelated
          id="related"
          eyebrow="RELATED SERVICES"
          h2="Services That Make Your Marketing Work Harder"
          items={growRelatedServices}
        />

        {/* 10. FAQs */}
        <ServiceFAQ
          id="faqs"
          eyebrow="FREQUENTLY ASKED QUESTIONS"
          h2="Digital Marketing FAQs"
          faqs={growFAQs}
        />

        {/* 11. Final CTA */}
        <PillarFinalCTA id="growth-project" {...growFinalCTA} />

        <Footer />
      </main>
    </PillarModalProvider>
  );
}

