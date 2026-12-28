'use client';

import React, { useEffect, useRef, useState } from 'react';
import Image, { StaticImageData } from 'next/image';
import { motion, useReducedMotion } from 'framer-motion';
import { ChevronRight, ArrowUpRight } from 'lucide-react';

// Real logo assets
import strapiLogo from '@/assets/strapi-logo.png';
import wordpressLogo from '@/assets/wordpress-color-svgrepo-com.png';
import googleLogo from '@/assets/2993685_brand_brands_google_logo_logos_icon.png';
import bigcommerceLogo from '@/assets/big-commerce.webp';
import hostingerLogo from '@/assets/Hostinger-logo.png';

interface HeroGrowthSystemProps {
  onOpenAudit: () => void;
  onOpenBooking?: () => void;
  videoSrc?: string;
  videoPoster?: string;
}

interface PartnerBadge {
  id: string;
  name: string;
  badgeLabel: string;
  src: StaticImageData | string;
  scale?: number;
}

const partners: PartnerBadge[] = [
  {
    id: 'google',
    name: 'Google',
    badgeLabel: 'Google Partner',
    src: googleLogo,
    scale: 1,
  },
  {
    id: 'strapi',
    name: 'Strapi',
    badgeLabel: 'Strapi Partner',
    src: strapiLogo,
    scale: 1,
  },
  {
    id: 'wordpress',
    name: 'WordPress',
    badgeLabel: 'Partner Agency',
    src: wordpressLogo,
    scale: 0.95,
  },
  {
    id: 'bigcommerce',
    name: 'BigCommerce',
    badgeLabel: 'Agency Partner',
    src: bigcommerceLogo,
    scale: 1,
  },
  {
    id: 'hostinger',
    name: 'Hostinger',
    badgeLabel: 'Partner Agency',
    src: hostingerLogo,
    scale: 1,
  },
];

const HERO_VIDEOS = [
  '/videos/factory.mp4',
  '/videos/dental.mp4',
  '/videos/construction-site.mp4',
  '/videos/pharma.mp4',
  '/videos/industry.mp4',
];

const SLIDE_DURATION_MS = 4300;

export default function HeroGrowthSystem({ 
  onOpenAudit, 
  onOpenBooking,
  videoPoster = '/abstract-flowing-neon-wave-background.jpg' 
}: HeroGrowthSystemProps) {
  const shouldReduceMotion = useReducedMotion();
  const transition = { duration: 0.7, ease: [0.16, 1, 0.3, 1] };
  const staggerDelay = 0.08;
  const yOffset = shouldReduceMotion ? 0 : 18;
  const [activeIndex, setActiveIndex] = useState(0);
  const videoRefs = useRef<(HTMLVideoElement | null)[]>([]);

  useEffect(() => {
    videoRefs.current.forEach((video, idx) => {
      if (!video) return;
      if (idx === activeIndex) {
        if (video.readyState >= 2) {
          video.currentTime = 0;
        }
        video.play().catch(() => {});
      } else {
        video.pause();
      }
    });
  }, [activeIndex]);

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % HERO_VIDEOS.length);
    }, SLIDE_DURATION_MS);

    return () => clearInterval(interval);
  }, []);

  return (
    <section className="relative w-full min-h-screen flex items-center bg-[#08080C] text-white overflow-hidden pt-28 md:pt-32 pb-16 border-b border-white/[0.08]">
      
      {/* Background Visual Layer */}
      <div 
        className="absolute inset-0 pointer-events-none overflow-hidden z-0 select-none"
        aria-hidden="true"
      >
        <div className="absolute inset-0 w-full h-full pointer-events-none overflow-hidden">
          {HERO_VIDEOS.map((src, idx) => (
            <video
              key={src}
              ref={(el) => {
                videoRefs.current[idx] = el;
              }}
              src={src}
              autoPlay={idx === 0}
              loop
              muted
              playsInline
              preload="auto"
              poster={videoPoster}
              className={`absolute inset-0 w-full h-full object-cover object-center brightness-[0.8] transition-opacity duration-700 ease-in-out ${
                idx === activeIndex ? 'opacity-100' : 'opacity-0'
              }`}
            />
          ))}
          <div className="absolute inset-0 bg-black/30" />
        </div>

        {/* Global Micro-Grid Coordinate Dots for Structural Texture */}
        <div 
          className="absolute inset-0 pointer-events-none opacity-20 sm:opacity-30"
          style={{
            backgroundImage: 'radial-gradient(rgba(139, 69, 255, 0.3) 1px, transparent 1px)',
            backgroundSize: '36px 36px',
            maskImage: 'radial-gradient(ellipse 70% 60% at 75% 50%, black 20%, transparent 80%)',
            WebkitMaskImage: 'radial-gradient(ellipse 70% 60% at 75% 50%, black 20%, transparent 80%)',
          }}
        />
      </div>

      <div className="relative lg:max-w-[90%] mx-auto z-10 px-6 drop-shadow-[0_2px_10px_rgba(0,0,0,0.45)]">
        <div className="lg:max-w-[62%] flex flex-col items-start">
          
          {/* Eyebrow */}
          <motion.div
            initial={{ opacity: 0, y: yOffset }}
            animate={{ opacity: 1, y: 0 }}
            transition={transition}
            className="hidden md:inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full border border-[#670EF7]/30 bg-[#0C0C14]/80 backdrop-blur-md mb-7 shadow-xs"
            style={{ fontFamily: "'Poppins', sans-serif" }}
          >
            <span className="w-2 h-2 rounded-full bg-[#670EF7] shadow-[0_0_8px_#670EF7]" />
            <span className="text-[10px] md:text-sm font-semibold tracking-wider uppercase text-white">
              Digital Transformation &amp; Growth · Since 2021
            </span>
          </motion.div>

          {/* Display H1 Heading */}
          <motion.h1
            initial={{ opacity: 0, y: yOffset }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ ...transition, delay: staggerDelay }}
            className="text-3xl sm:text-4xl md:text-5xl xl:text-6xl font-extrabold tracking-tight text-white leading-[1.08] mb-6 drop-shadow-sm"
            style={{ fontFamily: "'Inter', sans-serif" }}
          >
            Websites, Apps, Automation and Digital Marketing{' '}
            <span className="text-white">
              That Bring Your Business More Customers
            </span>
          </motion.h1>

          {/* Supporting Body Copy */}
          <motion.p
            initial={{ opacity: 0, y: yOffset }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ ...transition, delay: staggerDelay * 2 }}
            className="text-base sm:text-lg md:text-xl text-white font-normal leading-relaxed mb-9 max-w-4xl"
            style={{ fontFamily: "'Poppins', sans-serif" }}
          >
            Bixeltek is a digital transformation and growth company. Since 2021 we have built websites, online stores, apps and ERP and CRM integrations, kept them secure, and run the Google Ads, SEO and Meta Ads that bring customers to them, for businesses in India, Saudi Arabia, Canada, the USA, the UAE and Germany.
          </motion.p>

          {/* Conversion CTA Group */}
          <motion.div
            initial={{ opacity: 0, y: yOffset }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ ...transition, delay: staggerDelay * 3 }}
            className="flex flex-col md:flex-row items-stretch md:items-center gap-4 md:gap-5 mb-10 w-full sm:w-auto"
            style={{ fontFamily: "'Poppins', sans-serif" }}
          >
            {/* Primary Action Button */}
            <button
              onClick={onOpenAudit}
              className="w-full md:w-auto px-8 py-4 bg-[#670EF7] hover:bg-[#8B45FF] text-white rounded-full font-bold text-sm sm:text-base shadow-[0_8px_25px_rgba(103,14,247,0.35)] hover:shadow-[0_12px_32px_rgba(139,69,255,0.45)] transition-all duration-300 flex items-center justify-center gap-2 group cursor-pointer"
            >
              <span>Get a Free Digital Growth Audit</span>
              <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>

            {/* Secondary Action: Opens Region Selector Modal */}
            <button
              onClick={onOpenBooking ?? onOpenAudit}
              className="w-full md:w-auto px-7 py-4 rounded-full border border-white/20 hover:border-white/40 hover:bg-white/5 text-white font-semibold text-sm sm:text-base transition-all duration-300 text-center inline-flex items-center justify-center gap-2 cursor-pointer group"
            >
              <span>Book a 30-minute call</span>
              <ArrowUpRight className="w-4 h-4 text-[#8C45FF] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </button>
          </motion.div>

          {/* Partner Badges Strip */}
          <motion.div
            initial={{ opacity: 0, y: yOffset }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ ...transition, delay: staggerDelay * 3.5 }}
            className="w-full pt-4"
          >
            <div className="flex flex-wrap items-center gap-x-6 gap-y-4 sm:gap-x-8">
              {partners.map((partner) => (
                <div
                  key={partner.id}
                  className="flex flex-col items-center gap-2.5 opacity-80 hover:opacity-100 transition-opacity duration-200"
                >
                  <div className="relative h-6 w-auto flex items-center justify-center brightness-0 invert">
                    <Image
                      src={partner.src}
                      alt={partner.name}
                      width={90}
                      height={24}
                      className="max-h-8 w-auto object-contain"
                      style={{
                        transform: `scale(${partner.scale ?? 1})`,
                      }}
                    />
                  </div>

                  <div className="flex flex-col pl-2">
                    <span 
                      className="text-[11px] uppercase tracking-wider text-white font-semibold leading-tight"
                      style={{ fontFamily: "'Poppins', sans-serif" }}
                    >
                      {partner.badgeLabel}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}