import React from 'react';
import type { Metadata } from 'next';
//@ts-ignore
import '@/mobile-app-development/theme.css';
import { Header } from '@/components/navbar/Header';
import { Footer } from '@/sections/Footer';
import { BookingModalProvider } from '@/components/Common/BookingModalContext';
import { ServicesPillarHero } from '@/components/services/pillar/ServicesPillarHero';
import { ServicesPillarDirectory } from '@/components/services/pillar/ServicesPillarDirectory';
import { ServicesPillarProcess } from '@/components/services/pillar/ServicesPillarProcess';
import ClientPartners from '@/country-page/sections/ClientPartners';
import ProofPointsBar from '@/components/Home2/ProofPointsBar';
import ServiceFAQ from '@/components/services/common/ServiceFAQ';
import ServiceFinalCTA, { TechStackItem } from '@/components/services/common/ServiceFinalCTA';
import {
  PillarModalProvider,
  PillarOverview,
  PillarPlatformComparison,
  PillarProcess,
  PillarEngagement,
} from '@/components/pillar';
import {
  buildImages,
  buildProcess,
  buildPlatformComparison,
  buildEngagement,
  buildFAQs,
} from '@/data/service/pillars/build';
import { Target, Code2, ShoppingBag, LineChart } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Web, App, ERP Integrations & Growth Services | Bixeltek',
  description:
    'Full-stack digital transformation services: custom web and app development, SAP/NetSuite/ERPNext integrations, security, Google Ads, and SEO.',
  alternates: {
    canonical: 'https://bixeltek.com/services',
  },
  openGraph: {
    title: 'Web, App, ERP Integrations & Growth Services | Bixeltek',
    description:
      'One team for web development, ecommerce, mobile apps, ERP/CRM integrations, security, Google Ads, Meta Ads, and SEO.',
    url: 'https://bixeltek.com/services',
    siteName: 'Bixeltek',
    type: 'website',
    images: [
      {
        url: 'https://bixeltek.com/BIXELTEKLOGO.png',
        width: 1200,
        height: 630,
        alt: 'Bixeltek Services',
      },
    ],
  },
};

const movedBuildFaqs = buildFAQs.filter(
  (faq) =>
    ![
      'What does Bixeltek mean by Build?',
      'Do you only build new websites and applications?',
      'Will a redesign hurt our Google rankings?',
    ].includes(faq.question)
);

const servicesFaqs = [
  {
    question: 'Do we need to use all of Bixeltek’s services together?',
    answer:
      'No. Many clients start with one priority—such as Google Ads management, SEO, or a website rebuild—and connect additional services later. Because our web, marketing, and automation teams work together, you can expand without switching vendors.',
  },
  {
    question: 'Why combine web development and digital marketing under one team?',
    answer:
      'Most leads are lost in the gap between the ad click, the landing page, and the CRM follow-up. When one team owns the website, the campaigns, and the tracking, every change is tied to enquiry quality rather than hand-offs between separate agencies.',
  },
  ...movedBuildFaqs,
  {
    question: 'How do you scope and price a project?',
    answer:
      'Website, ecommerce, and application builds are scoped and priced by milestone based on written requirements. Ongoing Google Ads, Meta Ads, SEO, and optimization retainers are structured monthly around clear deliverables and reporting.',
  },
  {
    question: 'Which regions do you serve?',
    answer:
      'Bixeltek is based in Hyderabad, India, and works with businesses across India, Saudi Arabia, the UAE, Canada, the USA, the UK, and Ireland.',
  },
];

const serviceStackTools: TechStackItem[] = [
  {
    name: 'Paid Acquisition & Search',
    category: 'Demand Capture',
    description:
      'Google Partner-managed Search, Performance Max, Meta Ads, and technical/local SEO aligned with buyer intent.',
    icon: <Target className="w-5 h-5 text-white" />,
  },
  {
    name: 'Custom Web & App Engineering',
    category: 'Build & UX',
    description:
      'Next.js, React, WordPress, Flutter, and React Native builds engineered for speed, clarity, and conversion.',
    icon: <Code2 className="w-5 h-5 text-white" />,
  },
  {
    name: 'Ecommerce & Payment Systems',
    category: 'Storefronts',
    description:
      'Shopify, WooCommerce, headless Strapi CMS, and regional payment gateway integrations built for checkout conversion.',
    icon: <ShoppingBag className="w-5 h-5 text-white" />,
  },
  {
    name: 'Analytics, CRM & Automation',
    category: 'Capture & Attribution',
    description:
      'GA4, GTM, server-side CAPI, WhatsApp Business API, and CRM lead routing tied to verified pipeline outcomes.',
    icon: <LineChart className="w-5 h-5 text-white" />,
  },
];

export default function ServicesPage() {
  return (
    <BookingModalProvider>
      <PillarModalProvider>
        <Header />
        <main className="bg-white dark:bg-slate-950 font-sans antialiased text-slate-900 dark:text-slate-100 w-full overflow-x-clip">
          <ServicesPillarHero />
          <ServicesPillarDirectory />

          {/* Moved from /services/build: How Our Services Work Together */}
          <PillarOverview
            eyebrow="CONNECTED DELIVERY"
            h2="How Our Services Work Together"
            intro="A business rarely needs only a website, only an app or only a store. A patient fills in a booking form, the request lands in your CRM, the front desk gets an alert and the patient receives a WhatsApp confirmation. An online order takes payment, updates stock, books the courier and shows up in your sales report. We build and connect those pieces as one system, so your team stops copying data between tools."
            paragraphs={[
              "Not sure where to start? Tell us what your customers and your team need to be able to do, where the current process slows you down and which tasks take too long. We'll tell you what needs to be built, what can be connected using the tools you already have and what can wait.",
            ]}
            image={buildImages.overviewImage}
            imageAlt={buildImages.overviewAlt}
            imageBadge={buildImages.overviewBadge}
          />

          {/* Moved from /services/build: Our Delivery Record */}
          <ProofPointsBar
            eyebrow="OUR DELIVERY RECORD"
            heading={
              <>
                Our Delivery <br /> Record
              </>
            }
            description="230+ websites and online stores delivered since 2021, each on agreed milestones, with you owning every asset."
            items={[
              {
                iconName: 'layers',
                num: 'b1',
                value: '230+',
                label: 'Websites and Stores Built',
                badgeText: 'ESTABLISHED • SINCE 2021 • ',
                detail: 'Business websites, online stores and custom portals delivered since 2021.',
                phase: 'SINCE 2021',
                accent: false,
              },
              {
                iconName: 'target',
                num: 'b2',
                value: '14d',
                label: 'Custom-Coded Website',
                badgeText: 'FIVE-PAGE • NEXT.JS BUILD • ',
                detail: '14 days for a five-page website built in Next.js, from approved design to launch.',
                phase: 'DELIVERY',
                accent: true,
              },
              {
                iconName: 'award',
                num: 'b3',
                value: '21+d',
                label: 'WordPress Website',
                badgeText: 'EDITORIAL • CMS DELIVERY • ',
                detail: '21+ days for a custom WordPress business website with editable page templates.',
                phase: 'DELIVERY',
                accent: false,
              },
              {
                iconName: 'trending',
                num: 'b4',
                value: '45d',
                label: 'Online Store',
                badgeText: 'SHOPIFY • WOOCOMMERCE • ',
                detail: '45 days for a full Shopify, WooCommerce or headless store, ready to take orders.',
                phase: 'DELIVERY',
                accent: false,
              },
            ]}
          />

          {/* Moved from /services/build: Platform Choice Table */}
          <PillarPlatformComparison
            eyebrow={buildPlatformComparison.eyebrow}
            h2="Which Platform Fits Your Project: WordPress, Shopify or Custom?"
            intro="There is no single best platform. This is how we usually choose. Each platform links to its own page."
            rows={buildPlatformComparison.rows}
          />

          {/* Moved from /services/build: How a Website or App Project Works */}
          <PillarProcess
            eyebrow="OUR PROCESS"
            h2="How a Website or App Project Works"
            intro="Every website, store or application project follows six clear stages from business brief to launch and ongoing support."
            stages={buildProcess}
          />

          {/* Moved from /services/build: Ways to Work With Us */}
          <PillarEngagement
            eyebrow={buildEngagement.eyebrow}
            h2="Ways to Work With Us"
            intro={buildEngagement.intro}
            models={buildEngagement.models}
          />

          <ServicesPillarProcess />
          <ClientPartners />
          <ServiceFAQ
            id="faqs"
            eyebrow="FREQUENTLY ASKED QUESTIONS"
            h2="Common Questions About Our Services"
            faqs={servicesFaqs}
          />
          <ServiceFinalCTA
            id="lead-form"
            eyebrow="READY TO BUILD YOUR GROWTH SYSTEM?"
            h2="Let’s Scope the Right Services for Your Business"
          intro="Schedule a consultation or request an audit of your website, campaigns, and lead capture setup."
            sectionSubtitle="Full-Stack Digital Marketing & Engineering"
            tools={serviceStackTools}
            supportingCopy="No pressure or generic packages. We review where enquiries currently drop off and recommend only what moves the needle."
          />
        </main>
        <Footer />
      </PillarModalProvider>
    </BookingModalProvider>
  );
}
