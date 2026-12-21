"use client";

import React, { useEffect, useState } from "react";
import { SiShopify, SiWoocommerce, SiMedusa, SiRazorpay, SiWhatsapp, SiGoogleanalytics } from "react-icons/si";
import "@/mobile-app-development/theme.css"; // shared bx-* brand tokens
import type { EcommerceCityPage } from "./types";
import HeroStoreGlow from "./sections/HeroStoreGlow";
import AbandonmentStat from "./sections/AbandonmentStat";
import RebuildSignalsBento from "./sections/RebuildSignalsBento";
import PlatformSwitcher from "./sections/PlatformSwitcher";
import ScopeBlueprint from "./sections/ScopeBlueprint";
import IndiaCheckoutSim from "./sections/IndiaCheckoutSim";
import LocalCollections from "./sections/LocalCollections";
import ProcessPath from "./sections/ProcessPath";
import MeasureDashboard from "./sections/MeasureDashboard";
import CostReceipt from "./sections/CostReceipt";
import WhyRoof from "./sections/WhyRoof";
import ProofCaseStudy from "./sections/ProofCaseStudy";
import GrowthAuditModal from "@/components/Home2/GrowthAuditModal";
import ClientTrustMarquee from "@/components/Home2/ClientLogo";
import { ServiceFAQ, ServiceFinalCTA } from "@/components/services/common";
import type { TechStackItem } from "@/components/services/common/ServiceFinalCTA";

const ecommerceStack: TechStackItem[] = [
  { name: "Shopify", category: "Managed commerce", description: "Fast-to-launch stores on a managed platform, with themes and apps chosen for your catalogue.", icon: <SiShopify className="h-5 w-5 text-white" /> },
  { name: "WooCommerce", category: "WordPress commerce", description: "Content-led stores you fully own, kept fast by disciplined hosting and plugin choices.", icon: <SiWoocommerce className="h-5 w-5 text-white" /> },
  { name: "Custom & headless", category: "Medusa and APIs", description: "One commerce backend serving web, app and admin when the rules outgrow a theme.", icon: <SiMedusa className="h-5 w-5 text-white" /> },
  { name: "Payments", category: "UPI, cards, COD", description: "Gateways such as Razorpay with retry paths and COD controls built into checkout.", icon: <SiRazorpay className="h-5 w-5 text-white" /> },
  { name: "Order updates", category: "Email, SMS, WhatsApp", description: "Confirmation and tracking messages on the channels your buyers already use.", icon: <SiWhatsapp className="h-5 w-5 text-white" /> },
  { name: "Analytics & feeds", category: "Measurement", description: "Funnel tracking, Search Console and product feeds set up and tested before launch.", icon: <SiGoogleanalytics className="h-5 w-5 text-white" /> },
];

interface EcommerceCityClientPageProps {
  data: EcommerceCityPage;
}

export default function EcommerceCityClientPage({ data }: EcommerceCityClientPageProps) {
  const [isBookingOpen, setIsBookingOpen] = useState(false);
  const handleBook = (_source: string) => setIsBookingOpen(true);

  // Everything a human must verify before publishing (see data `flags`).
  useEffect(() => {
    if (process.env.NODE_ENV !== "production" && data.flags.length) {
      console.groupCollapsed(`[ecommerce:${data.city}] ${data.flags.length} content flags`);
      console.table(data.flags);
      console.groupEnd();
    }
  }, [data]);

  return (
    <>
      <main className="bg-white font-poppins antialiased">
        <HeroStoreGlow data={data.hero} breadcrumb={data.seo.breadcrumb} onBook={handleBook} />
        <ClientTrustMarquee />
        <AbandonmentStat data={data.underperform} onBook={handleBook} />
        {data.signals && <RebuildSignalsBento data={data.signals} onBook={handleBook} />}
        <PlatformSwitcher data={data.platform} />
        <ScopeBlueprint data={data.scope} onBook={handleBook} />
        <IndiaCheckoutSim data={data.india} />
        <LocalCollections data={data.local} />
        <ProcessPath data={data.process} onBook={handleBook} />
        {data.measure && <MeasureDashboard data={data.measure} />}
        <CostReceipt data={data.cost} onBook={handleBook} />
        {data.why && <WhyRoof data={data.why} />}
        <ProofCaseStudy data={data.proof} />
        <ServiceFAQ
          id="faqs"
          eyebrow={data.faq.eyebrow}
          h2={data.faq.h2}
          faqs={data.faq.items.map((f) => ({ question: f.q, answer: f.a }))}
        />
        <ServiceFinalCTA
          id="plan-store"
          eyebrow={data.finalCta.eyebrow}
          h2={data.finalCta.h2}
          intro={data.finalCta.body}
          supportingCopy={data.finalCta.footerLine}
          sectionSubtitle="Commerce & Growth Stack"
          tools={ecommerceStack}
        />
      </main>
      <GrowthAuditModal isOpen={isBookingOpen} onClose={() => setIsBookingOpen(false)} />
    </>
  );
}
