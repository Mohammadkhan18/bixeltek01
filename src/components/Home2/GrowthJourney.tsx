'use client';

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import teamImg from '@/assets/bixeltek-team-3.jpeg'

export default function GrowthJourney() {
  return (
    <section className="relative w-full py-16 md:py-28 bg-[#FFFFFF] text-[#08080C] overflow-hidden border-b border-neutral-200">
  
      {/* Standard Section Container */}
      <div className="relative w-full lg:max-w-[90%] mx-auto px-6 md:px-12 lg:px-16 z-10">
  
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 sm:gap-12 lg:gap-16 items-center">
          
          {/* LEFT: Architectural Visual Asset */}
          <div className="lg:col-span-5 relative w-full h-[360px] sm:h-[440px] lg:h-[500px] rounded-3xl overflow-hidden border border-neutral-200 shadow-xl group">
            <Image
              src={teamImg} 
              alt="From Traditional to Digital Scale"
              fill
              className="object-cover transition-transform duration-700 group-hover:scale-105"
              sizes="(max-width: 1024px) 100vw, 42vw"
              priority
            />
            {/* Subtle Gradient Overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-[#08080C]/40 via-transparent to-transparent pointer-events-none" />
          </div>

          {/* RIGHT: Editorial Content */}
          <div className="lg:col-span-7 flex flex-col items-start text-left">
            <div 
              className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-neutral-100 border border-neutral-200/80 mb-6"
              style={{ fontFamily: "'Poppins', sans-serif" }}
            >
              <span className="w-2 h-2 rounded-full bg-[#670EF7]" />
              <span className="text-xs uppercase tracking-widest font-semibold text-neutral-600">
                WHAT WE DO
              </span>
            </div>

            <h2 
              className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-extrabold tracking-tight text-[#08080C] leading-[1.1] mb-6"
              style={{ fontFamily: "'Inter', sans-serif" }}
            >
              What Bixeltek Does for{' '}
              <span className="bg-gradient-to-r from-[#670EF7] to-[#8B45FF] bg-clip-text text-transparent">
                Growing Businesses
              </span>
            </h2>

            <div 
              className="space-y-4 text-base sm:text-lg text-[#71717A] font-normal leading-relaxed mb-8"
              style={{ fontFamily: "'Poppins', sans-serif" }}
            >
              <p>
                Every stage of a business brings a different digital problem. A new business has to get found and win its first customers. A growing business needs a website, online store and marketing that keep up with demand. An established company often has a strong name offline but a website, app or set of tools that no longer matches the quality of its work.
              </p>
              <p>
                Bixeltek fixes the part that is holding you back. We are one team for website design and development, ecommerce, mobile and web apps, ERP and CRM integrations, automation, and digital marketing through Google Ads, SEO and Meta Ads. Sometimes the answer is a faster website or a better Google Ads account. Sometimes it is an app, a connected CRM or a new way to handle enquiries. We agree the problem first, then build, run and improve the work with you.
              </p>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
} 