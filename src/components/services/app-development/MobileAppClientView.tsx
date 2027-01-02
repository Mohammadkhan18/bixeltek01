"use client";

import React, { useState } from "react";
import BookingRegionModal from "@/components/Home2/BookingRegionModal";
import { MicrosoftBooking } from "@/components/DentalMarketing/Variant_C/Microsoft_Booking";

// Generic Reusable Service Components
import {
  ServiceHero,
  ServiceSelectedWork,
  ServiceProblemSection,
  ServiceOverviewSection,
  ServiceScopeSection,
  ServiceProcess,
  ServiceWhyChooseUs,
  ServiceRelatedServices,
  ServiceFAQ,
  ServiceFinalCTA,
  ServiceUseCaseSection,
} from "@/components/services/common";

// Dedicated Supporting Components for Structured Content
import AppSystemsSection from "@/components/services/app-development/AppSystemsSection";
import MobileAppPricingSection from "@/components/services/app-development/MobileAppPricingSection";
import MobileAppPostLaunchSection from "@/components/services/app-development/MobileAppPostLaunchSection";
import EcommerceBuyerExperienceSection from "@/components/services/ecommerce/EcommerceBuyerExperienceSection";
import { Smartphone } from "lucide-react";

// Layout & Trust Components
import { Header } from "@/components/navbar/Header";
import ClientTrustMarquee from "@/components/Home2/ClientLogo";
import { Footer } from "@/sections/Footer";
import type { TechStackItem } from "@/components/services/common/ServiceFinalCTA";

interface MobileAppClientViewProps {
  hero: any;
  overview: any;
  selectedWork: any[];
  problems: any[];
  scope: any[];
  relatedServices: any[];
  systems: any[];
  useCases: any[];
  investmentFactors: any[];
  experienceSection: any;
  process: any[];
  whyChoose: any;
  postLaunch: any;
  faqs: any[];
  finalCta: any;
  techStack: TechStackItem[];
  heroImg: any;
  overviewImg: any;
  experienceImg: any;
}

export default function MobileAppClientView({
  hero,
  overview,
  selectedWork,
  problems,
  scope,
  relatedServices,
  systems,
  useCases,
  investmentFactors,
  experienceSection,
  process,
  whyChoose,
  postLaunch,
  faqs,
  finalCta,
  techStack,
  heroImg,
  overviewImg,
  experienceImg,
}: MobileAppClientViewProps) {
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
        {/* 01 Global Header */}
        <Header />

        {/* 03 Hero */}
        <ServiceHero
          eyebrow={hero.eyebrow}
          h1={hero.h1}
          p1={hero.p1}
          p2={hero.p2}
          primaryButtonText={hero.primaryButtonText}
          primaryButtonHref={hero.primaryButtonHref}
          microcopy={hero.microcopy}
          visualTagTitle="iOS · Android · Cross-Platform"
          visualImage={heroImg}
        />

        {/* 05 What Mobile App Development Actually Means */}
        <ServiceOverviewSection
          id="what-it-means"
          eyebrow={overview.eyebrow}
          h2={overview.h2}
          intro={overview.intro}
          body={overview.body}
          points={overview.points}
          pointsCols={2}
          closingCopy={overview.closingCopy}
          imageSrc={overviewImg}
          imageAlt="Mobile application engineering and product architecture"
          direction="left"
        />

        {/* 05b Apps We've Built */}
        <ServiceSelectedWork
          id="apps-we-built"
          eyebrow="OUR WORK"
          h2="Mobile Apps We've Built"
          intro="iOS and Android applications built for customer bookings, field operations and product launches."
          cards={selectedWork}
          emptyStateCtaText="See All Case Studies"
          emptyStateCtaHref="/case-studies"
        />


        {/* 06 Problems an App Solves */}
        <ServiceProblemSection
          id="when-you-need-an-app"
          eyebrow="WHEN YOU NEED AN APP"
          h2="When Your Business Needs a Mobile App"
          intro="Common situations where a dedicated iOS and Android app solves what a website or spreadsheet cannot."
          cards={problems}
          gridCols={2}
        />

        {/* 07 What Our App Development Work Covers with Dynamic Booking Calendar CTA */}
        <ServiceScopeSection
          id="what-we-build"
          eyebrow="WHAT OUR APP DEVELOPMENT WORK COVERS"
          h2="Mobile App Development Services We Offer"
          intro="We handle the complete product lifecycle, combining mobile product definition, user experience, application architecture, API integration and store release."
          cards={scope}
          ctaText="Discuss My App"
          ctaVariant="purple"
          onCtaClick={handleOpenBooking}
          centerHeader
          titleClassName="lg:whitespace-nowrap"
        />

        {/* 04 Client Trust Marquee */}
        <ClientTrustMarquee />


        <ServiceUseCaseSection
          id="app-types"
          eyebrow="APP TYPES"
          h2="Types of Mobile Apps We Build"
          intro="From customer-facing services and marketplace platforms to internal tools and product MVPs, we structure mobile engineering around how the application will be used in practice."
          cards={useCases}
          badgeLabel="App Type"
          examplesTitle="Common Applications"
          centerHeader
        />

        {/* 10 Systems & Integrations */}
        <AppSystemsSection
          id="systems-integrations"
          eyebrow="SYSTEMS & INTEGRATIONS"
          h2="Backend, Payments and Integrations Your App Connects To"
          intro="An app is more than screens. It depends on secure APIs, sign-in, payments, notifications, databases and third-party services to work in the real world."
          cards={systems}
        />

        {/* 10b How Much Does Mobile App Development Cost? */}
        <MobileAppPricingSection
          id="investment"
          eyebrow="PRICING"
          h2="How Much Does Mobile App Development Cost?"
          intro="An MVP for iOS and Android vs a full customer app with a back end and payments are scoped around your screens, roles, backend and integrations. App store fees and hosting are separate."
          cards={investmentFactors}
          closingCopy="We confirm a fixed quote and timeline after reviewing your product scope and integrations."
          buttonText="Get a Fixed Quote"
          buttonHref="#plan-project"
        />

        {/* 11 Mobile Experience */}
        <EcommerceBuyerExperienceSection
          id="mobile-experience"
          eyebrow={experienceSection.eyebrow}
          h2={experienceSection.h2}
          intro={experienceSection.intro}
          panels={experienceSection.points}
          icon={<Smartphone className="h-7 w-7" aria-hidden="true" />}
          supportingNote="Engineered for real mobile ergonomics: one-handed use, background transitions, offline resiliency, and responsive data flows."
        />

        {/* 12 Our Process (How We Work) */}
        <ServiceProcess
          id="app-process"
          eyebrow="OUR PROCESS"
          h2="How We Build Your Mobile App"
          intro="We work in clear stages, so requirements, user journeys, structure and integrations are checked before and after release."
          stages={process.map((stage: any) => ({
            stageNumber: stage.number,
            title: stage.title,
            description: stage.description,
          }))}
          supportingParagraph="What We Need From You: A product owner who can review builds every week, and your App Store and Google Play developer accounts."
        />

        {/* 16 Post Launch (Beyond the First Release) */}
        <MobileAppPostLaunchSection
          id="post-launch"
          eyebrow={postLaunch.eyebrow}
          h2={postLaunch.h2}
          intro={postLaunch.intro}
          items={postLaunch.points}
          ctaText="Discuss My App"
          ctaHref="#plan-project"
        />

        {/* 13 Why Bixeltek */}
        <ServiceWhyChooseUs
          id="why-bixeltek"
          data={whyChoose}
        />

        {/* 17 Related Services */}
        <ServiceRelatedServices
          id="related-services"
          eyebrow="RELATED SERVICES"
          h2="Mobile App Development Services by Technology"
          intro="Explore Flutter, React Native, web applications and analytics tracking across our app development services."
          cards={relatedServices}
        />
       
        {/* 18 FAQs */}
        <ServiceFAQ
          id="faqs"
          eyebrow="FREQUENTLY ASKED QUESTIONS"
          h2="Mobile App Development FAQs"
          faqs={faqs}
        />

        {/* 19 Final CTA & Contact Form */}
        <ServiceFinalCTA
          id="plan-project"
          eyebrow={finalCta.eyebrow}
          h2={finalCta.h2}
          intro={finalCta.description}
          sectionSubtitle="Mobile Engineering & Backend Stack"
          tools={techStack}
          supportingCopy={finalCta.supportingCopy}
        />

        {/* 20 Global Footer */}
        <Footer />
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

