"use client";

import React, { useState } from "react";
import BookingRegionModal from "@/components/Home2/BookingRegionModal";
import { MicrosoftBooking } from "@/components/DentalMarketing/Variant_C/Microsoft_Booking";
import {
  ServiceHero,
  ServiceProblemSection,
  ServiceOverviewSection,
  ServiceWhyChooseUs,
  ServiceScopeSection,
  ServiceTechnologySection,
  ServiceUseCaseSection,
  ServiceConversionJourney,
  ServiceProcess,
  ServiceStartingSituations,
  ServiceIndustryCarousel,
  ServiceRelatedServices,
  ServiceFAQ,
  ServiceFinalCTA,
  ServiceContentPanels,
  ServiceSystemCards,
  ServiceSelectedWork,
  ServiceInvestment,
} from "@/components/services/common";
import { Header } from "@/components/navbar/Header";
import ClientTrustMarquee from "@/components/Home2/ClientLogo";
import { Footer } from "@/sections/Footer";

import type { TechStackItem } from "@/components/services/common/ServiceFinalCTA";
import type { TechnologyItem } from "@/components/services/common/ServiceTechnologySection";
import type { ScopeCardItem } from "@/components/services/common/ServiceScopeSection";

interface SeoServicesClientViewProps {
  hero: any;
  overview: any;
  problems: any;
  whyChoose: any;
  scope: ScopeCardItem[];
  planningData: any;
  technologies: TechnologyItem[];
  useCases: any[];
  conversionJourneyData: any;
  monthlyDeliverablesData: any;
  resultsData: any;
  process: any[];
  startingSituationsData: any;
  pricingData: any;
  investmentFactors: any[];
  businessMarketsData: any;
  relatedServices: any[];
  faqs: any[];
  finalCta: any;
  measurementTools: TechStackItem[];
  heroVisualImg: any;
  overviewVisualImg: any;
  whyChooseVisualImg: any;
}

export default function SeoServicesClientView({
  hero,
  overview,
  problems,
  whyChoose,
  scope,
  planningData,
  technologies,
  useCases,
  conversionJourneyData,
  monthlyDeliverablesData,
  resultsData,
  process,
  startingSituationsData,
  pricingData,
  investmentFactors,
  businessMarketsData,
  relatedServices,
  faqs,
  finalCta,
  measurementTools,
  heroVisualImg,
  overviewVisualImg,
  whyChooseVisualImg,
}: SeoServicesClientViewProps) {
  const [isBookingModalOpen, setIsBookingModalOpen] = useState(false);
  const [activeBookingUrl, setActiveBookingUrl] = useState<string | null>(null);

  const handleOpenBooking = () => {
    setIsBookingModalOpen(true);
  };

  const handleCloseBooking = () => {
    setIsBookingModalOpen(false);
  };

  const handleSelectBookingUrl = (calendarUrl: string) => {
    setIsBookingModalOpen(false);
    setActiveBookingUrl(calendarUrl);
  };

  return (
    <>
      <main className="bg-[#08080C] min-h-screen w-full overflow-x-clip">

        {/* @ts-ignore */}
        <ServiceHero
          variant="immersive"
          eyebrow={hero.eyebrow}
          h1={hero.h1}
          p1={hero.p1}
          primaryButtonText={hero.primaryButtonText}
          primaryButtonHref={hero.primaryButtonHref}
          microcopy={hero.microcopy}
          visualImage={heroVisualImg}
        />

        {/* 04 SEO Overview */}
        <ServiceOverviewSection
          id="seo-overview"
          eyebrow={overview.eyebrow}
          h2={overview.h2}
          intro={overview.intro}
          body={overview.body}
          closingCopy={overview.closingCopy}
          imageSrc={overviewVisualImg}
          imageAlt="SEO Strategy and organic search architecture overview"
          direction="left"
        />

        {/* 05 Problem & Challenge Section */}
        <ServiceProblemSection
          id="seo-challenges"
          eyebrow="SEO PROBLEMS WE FIX"
          h2="SEO Problems We Fix"
          intro="Without pages that match what people search for, a site Google can crawl easily and landing pages that lead to an enquiry, organic visibility rarely turns into customers."
          cards={problems}
          gridCols={3}
        />


        {/* 06 Why Choose Us */}
        <ServiceWhyChooseUs
          id="why-bixeltek"
          data={{
            eyebrow: whyChoose.eyebrow,
            h2: whyChoose.h2,
            intro: whyChoose.intro,
            points: whyChoose.points,
            closingCopy: whyChoose.closingCopy,
          }}
          defaultImage={whyChooseVisualImg}
          direction="right"
        />

        {/* 07 SEO Service Scope with Dynamic Booking Calendar CTA */}
        <ServiceScopeSection
          id="seo-scope"
          headerLayout="split"
          eyebrow="SEO SERVICE SCOPE"
          h2="What Our SEO Services Include"
          intro="From technical SEO and on-page content to local visibility, ecommerce architecture, authority earning and AI search foundations, our scope covers every lever of organic discovery."
          cards={scope}
          scopeNote="Every SEO scope is planned around your market, current website condition, and commercial priorities—prioritizing changes that deliver consequential organic visibility."
          ctaText="Book a 1-on-1 Consultation"
          ctaVariant="purple"
          onCtaClick={handleOpenBooking}
        />

        {/* 03 Client Trust Marquee */}
        <ClientTrustMarquee />


        {/* 07B How We Plan SEO: Topical Maps & Search Intent */}
        <ServiceContentPanels
          id="seo-planning"
          eyebrow={planningData.eyebrow}
          h2={planningData.h2}
          intro={planningData.intro}
          panels={planningData.panels}
          image={overviewVisualImg}
          imageAlt="Topical map, search intent and semantic internal link planning"
          direction="right"
          supportingLink={planningData.supportingLink}
        />

        {/* 08 Search & Diagnostic Ecosystem */}
        <ServiceTechnologySection
          id="technologies"
          eyebrow="TOOLS"
          h2="SEO Tools We Use"
          intro="The tools we use to audit sites, track rankings and measure enquiries."
          technologies={technologies}
          ctaTitle="Losing Leads? Clients? Low Visibility?"
          ctaText="We evaluate your search presence around qualified enquiries, client acquisition, and measurable revenue outcomes—pinpointing the exact crawl, content, and ranking bottlenecks holding your business back."
          ctaButtonText="Request an Audit"
          ctaHref="#final-cta"
        />

        {/* 09 Practical SEO Use Cases */}
        <ServiceUseCaseSection
          id="seo-use-cases"
          eyebrow="PRACTICAL SEO USE CASES"
          h2="How We Address Common Organic Search Scenarios"
          intro="Different business models, website structures, and growth stages face distinct organic search challenges. Here is how we evaluate and approach each situation."
          cards={useCases.map((uc: any) => ({
            title: uc.title,
            description: `${uc.situation} ${uc.approach}`,
          }))}
          centerHeader
        />

        {/* 10 Conversion Journey */}
        <ServiceConversionJourney
          id="conversion-journey"
          data={conversionJourneyData}
          supportingText="Connecting organic search visibility with high-performing, conversion-focused landing experiences."
        />

        {/* 10B What You Get Each Month */}
        <ServiceSystemCards
          id="monthly-deliverables"
          eyebrow={monthlyDeliverablesData.eyebrow}
          h2={monthlyDeliverablesData.h2}
          intro={monthlyDeliverablesData.intro}
          cards={monthlyDeliverablesData.cards}
          supportingNote={monthlyDeliverablesData.supportingNote}
          centerHeader
        />

        {/* 10C SEO Results From Client Work */}
        <ServiceSelectedWork
          id="seo-results"
          eyebrow={resultsData.eyebrow}
          h2={resultsData.h2}
          intro={resultsData.intro}
          cards={resultsData.cards}
          supportingNote={resultsData.supportingNote}
        />

        {/* 11 How Bixeltek Approaches SEO (Delivery Process) */}
        <ServiceProcess
          id="seo-process"
          eyebrow="OUR DELIVERY PROCESS"
          h2="A Proven SEO Process Designed Around Real Search Opportunities"
          intro="From understanding your business context and auditing technical foundations to intent mapping, implementation, and iterative measurement, our process ensures steady organic progress."
          stages={process.map((p: any) => ({
            stageNumber: p.number,
            title: p.title,
            description: p.description,
          }))}
        />

        {/* 12 Starting Situations & How Long SEO Takes */}
        <ServiceStartingSituations
          id="starting-situations"
          data={startingSituationsData}
          centerHeader
        />

        {/* 12B SEO Pricing */}
        <ServiceInvestment
          id="seo-pricing"
          eyebrow={pricingData.eyebrow}
          h2={pricingData.h2}
          intro={pricingData.intro}
          cards={investmentFactors}
          closingCopy={pricingData.closingCopy}
          buttonText={pricingData.buttonText}
          buttonHref={pricingData.buttonHref}
        />

        {/* 13 Business Types and Markets (Dynamic Industry Carousel) */}
        <ServiceIndustryCarousel
          id="business-markets"
          eyebrow={businessMarketsData.eyebrow}
          h2={businessMarketsData.h2}
          intro={businessMarketsData.intro}
          cards={businessMarketsData.cards}
        />

        {/* 14 Related Services */}
        <ServiceRelatedServices
          id="related-services"
          eyebrow="RELATED SERVICES"
          h2="Services That Work Alongside SEO"
          intro="Explore connected services across technical SEO, local search visibility, on-page optimization, paid advertising, web design, analytics, and conversion rate optimization."
          cards={relatedServices}
          gridCols={4}
        />

        {/* 15 FAQs */}
        <ServiceFAQ
          id="faqs"
          eyebrow="FREQUENTLY ASKED QUESTIONS"
          h2="SEO Services FAQs"
          faqs={faqs}
        />

        {/* 16 Final CTA & Lead Form */}
        <ServiceFinalCTA
          id="final-cta"
          eyebrow={finalCta.eyebrow}
          h2={finalCta.h2}
          intro={finalCta.description}
          supportingCopy={finalCta.supportingCopy}
        />

      </main>

      {/* Reusable Booking Region Selector Modal */}
      <BookingRegionModal
        open={isBookingModalOpen}
        onClose={handleCloseBooking}
        onSelectBookingUrl={handleSelectBookingUrl}
      />

      {/* Dynamic Microsoft Booking Iframe Modal */}
      <MicrosoftBooking
        showBooking={Boolean(activeBookingUrl)}
        setShowBooking={(show: boolean) => {
          if (!show) setActiveBookingUrl(null);
        }}
        bookingUrl={activeBookingUrl || undefined}
        title="Schedule a 1-on-1 Consultation"
      />
    </>
  );
}

