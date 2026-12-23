'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  ArrowRight, 
  TrendingUp, 
  Layout, 
  ShoppingBag, 
  Smartphone, 
  Workflow,
  Sparkles,
  BarChart3,
  ChevronDown
} from 'lucide-react';

interface ServiceCard {
  id: string;
  title: string;
  gridCopy: string;
  expandedCopy: string;
  labels: string[];
  cta: string;
  link: string;
  icon: React.ElementType;
}

const services: ServiceCard[] = [
  {
    id: '01',
    title: 'Your Website Gets Visitors but Few Enquiries',
    gridCopy:
      'We find where visitors leave, then fix the message, the page layout and the forms so more of them get in touch.',
    expandedCopy: '',
    labels: [],
    cta: 'Conversion rate optimization',
    link: '/services/conversion-rate-optimization',
    icon: Layout
  },
  {
    id: '02',
    title: 'Your Google Ads Cost Too Much for the Leads You Get',
    gridCopy:
      'We rebuild campaigns around high-intent searches, cut wasted spend and track every call and form, so you can see what each real lead costs.',
    expandedCopy: '',
    labels: [],
    cta: 'Google Ads management',
    link: '/services/google-ads',
    icon: TrendingUp
  },
  {
    id: '03',
    title: "Customers Can't Find You on Google or Google Maps",
    gridCopy:
      'We fix the technical issues, page content and Google Business Profile details that keep you out of search and map results.',
    expandedCopy: '',
    labels: [],
    cta: 'SEO services',
    link: '/services/seo-services',
    icon: BarChart3
  },
  {
    id: '04',
    title: 'Your Online Store Gets Traffic but Few Sales',
    gridCopy:
      'We improve product pages, checkout and payment options, then run Shopping and Meta campaigns that bring buyers back.',
    expandedCopy: '',
    labels: [],
    cta: 'Ecommerce development',
    link: '/services/ecommerce-development',
    icon: ShoppingBag
  },
  {
    id: '05',
    title: 'Your Team Re-types the Same Data Into Different Tools',
    gridCopy:
      'We connect your website, CRM, ERP and accounting so leads, orders and stock update in one place.',
    expandedCopy: '',
    labels: [],
    cta: 'ERP and CRM integrations',
    link: '/services/erp-crm-integrations',
    icon: Workflow
  },
  {
    id: '06',
    title: 'New Enquiries Wait Too Long for a Reply',
    gridCopy:
      'We set up WhatsApp, email and CRM follow-up that answers every enquiry straight away and tells your team who to call next.',
    expandedCopy: '',
    labels: [],
    cta: 'Automation and CRM',
    link: '/services/automation',
    icon: Smartphone
  }
];

export default function ServicesEditorial() {
  const [expandedCards, setExpandedCards] = useState<Record<string, boolean>>({});

  const toggleCard = (id: string) => {
    setExpandedCards((prev) => ({
      ...prev,
      [id]: !prev[id]
    }));
  };

  return (
    <section className="bg-[#FFFFFF] text-[#08080C] py-16 md:py-28 border-b border-neutral-200/90 relative overflow-hidden">
      
      {/* Background Ambience: Subtle Soft Purple Spotlights on White */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden z-0">
        <div 
          className="absolute -top-32 left-1/4 w-[600px] h-[350px] bg-[#670EF7]/[0.035] blur-[150px] rounded-full"
        />
        <div 
          className="absolute bottom-10 right-10 w-[500px] h-[350px] bg-[#8B45FF]/[0.025] blur-[140px] rounded-full"
        />
        <div 
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage: `linear-gradient(#08080C 1px, transparent 1px), linear-gradient(90deg, #08080C 1px, transparent 1px)`,
            backgroundSize: '48px 48px'
          }}
        />
      </div>

      <div className="w-full lg:max-w-[90%] mx-auto px-6 md:px-12 lg:px-16 relative z-10">
        
        {/* Section Header */}
        <div className="max-w-4xl mx-auto text-center mb-16 sm:mb-20 lg:mb-24">
          <div 
            className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full border border-[#670EF7]/20 bg-[#670EF7]/10 mb-6"
            style={{ fontFamily: "'Poppins', sans-serif" }}
          >
            <Sparkles className="w-3.5 h-3.5 text-[#670EF7]" />
            <span className="text-xs sm:text-sm font-semibold tracking-wider uppercase text-[#670EF7]">
              PROBLEMS WE FIX
            </span>
          </div>

          <h2 
            className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-extrabold tracking-tight text-[#08080C] leading-[1.08] mb-6"
            style={{ fontFamily: "'Inter', sans-serif" }}
          >
            Common Digital Problems We Fix for Businesses
          </h2>

          <p 
            className="text-base sm:text-lg md:text-xl text-neutral-600 font-normal leading-relaxed max-w-3xl mx-auto"
            style={{ fontFamily: "'Poppins', sans-serif" }}
          >
            More traffic will not fix a website that fails to convert, and a new website will not fix ads that reach the wrong people. These are the problems businesses most often bring to us, and where we start on each.
          </p>
        </div>

        {/* --- SIX-CARD EXPERTISE GRID (3 Cols Desktop, 2 Cols Tablet, 1 Col Mobile) --- */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8 items-stretch">
          {services.map((service) => {
            const Icon = service.icon;
            const isExpanded = !!expandedCards[service.id];

            return (
              <motion.div
                key={service.id}
                layout
                transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                className={`relative rounded-3xl border transition-all duration-300 flex flex-col justify-between p-7 sm:p-9 bg-white group overflow-hidden ${
                  isExpanded
                    ? 'border-[#670EF7] shadow-[0_20px_50px_rgba(103,14,247,0.12)] ring-1 ring-[#670EF7]/20'
                    : 'border-neutral-200/90 shadow-[0_4px_25px_rgba(0,0,0,0.03)] hover:shadow-[0_20px_45px_rgba(103,14,247,0.08)] hover:border-[#670EF7]/40'
                }`}
              >
                {/* Top Subtle Purple Edge Accent Line on Hover / Active */}
                <div 
                  className={`absolute inset-x-8 top-0 h-[2px] bg-gradient-to-r from-transparent via-[#670EF7] to-transparent transition-opacity duration-300 ${
                    isExpanded ? 'opacity-100' : 'opacity-0 group-hover:opacity-100'
                  }`} 
                />

                {/* CARD BODY */}
                <div>
                  {/* Top Bar: Icon Container & Card Number */}
                  <div className="flex items-center justify-between pb-6 mb-6 border-b border-neutral-100">
                    <div className="w-12 h-12 rounded-2xl bg-[#670EF7]/10 border border-[#670EF7]/20 flex items-center justify-center text-[#670EF7] group-hover:bg-[#670EF7] group-hover:text-white transition-all duration-300">
                      <Icon className="w-5 h-5" />
                    </div>

                    <span 
                      className="text-2xl sm:text-3xl font-black font-mono text-neutral-300 group-hover:text-[#670EF7]/70 transition-colors"
                      style={{ fontFamily: "'Inter', sans-serif" }}
                    >
                      {service.id}
                    </span>
                  </div>

                  {/* Title (H3) */}
                  <h3 
                    className="text-xl sm:text-2xl font-bold tracking-tight text-[#08080C] mb-3 group-hover:text-[#670EF7] transition-colors"
                    style={{ fontFamily: "'Inter', sans-serif" }}
                  >
                    {service.title}
                  </h3>

                  {/* Short Grid Copy */}
                  <p 
                    className="text-sm sm:text-base text-neutral-600 font-normal leading-relaxed mb-6"
                    style={{ fontFamily: "'Poppins', sans-serif" }}
                  >
                    {service.gridCopy}
                  </p>
                </div>

                {/* CARD FOOTER: Direct Destination Link */}
                <div className="pt-5 border-t border-neutral-100 flex flex-col gap-3">
                  <Link
                    href={service.link}
                    className="text-xs sm:text-sm font-bold uppercase tracking-wider text-[#08080C] hover:text-[#670EF7] inline-flex items-center justify-between gap-2 pt-1 transition-colors group/link"
                    style={{ fontFamily: "'Poppins', sans-serif" }}
                  >
                    <span>{service.cta}</span>
                    <ArrowRight className="w-4 h-4 text-[#670EF7] transform group-hover/link:translate-x-1 transition-transform" />
                  </Link>
                </div>

              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
}