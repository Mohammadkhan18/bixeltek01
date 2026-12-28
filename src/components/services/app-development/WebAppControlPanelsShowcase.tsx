"use client";

import React from "react";
import Image, { StaticImageData } from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { CheckCircle2, ArrowRight } from "lucide-react";

interface ControlPanelItem {
  title: string;
  description: string;
}

interface WebAppControlPanelsShowcaseProps {
  id?: string;
  eyebrow: string;
  h2: string;
  intro: string;
  panels: ControlPanelItem[];
  image: StaticImageData | string;
  imageAlt: string;
  supportingNote?: string;
  supportingLink?: {
    text: string;
    destination: string;
  };
}

export default function WebAppControlPanelsShowcase({
  id = "web-app-control-panels",
  eyebrow,
  h2,
  intro,
  panels,
  image,
  imageAlt,
  supportingNote,
  supportingLink,
}: WebAppControlPanelsShowcaseProps) {
  return (
    <section
      id={id}
      className="scroll-mt-24 py-24 sm:py-32 bg-[#08080C] text-white relative border-t border-white/[0.08] overflow-hidden"
    >
      {/* Subtle Ambient Glow */}
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none bg-[radial-gradient(ellipse_55%_45%_at_30%_55%,rgba(103,14,247,0.14),transparent),radial-gradient(ellipse_45%_45%_at_75%_60%,rgba(37,99,235,0.1),transparent)]"
      />

      <div className="w-full lg:max-w-[90%] max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Centered Header */}
        <div className="max-w-3xl mx-auto text-center mb-14 sm:mb-16 space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#670EF7]/15 border border-[#8B45FF]/30 text-[#C4B5FD] text-xs font-poppins font-semibold uppercase tracking-[0.18em]">
            <span className="w-1.5 h-1.5 rounded-full bg-[#8B45FF]" />
            <span>{eyebrow}</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold font-inter tracking-tight leading-[1.12] text-white">
            {h2}
          </h2>
        </div>

        {/* 2-Column Layout: Dotted Globe + Image Left | Dark Glass Card Right */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Column: Dotted Globe Backdrop + Control Panel Image + Intro */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-6 relative flex flex-col items-center text-center lg:text-left lg:items-start"
          >
            {/* Dotted Globe SVG Backdrop */}
            <div className="relative w-full flex flex-col items-center justify-center">
              <svg
                aria-hidden="true"
                viewBox="0 0 440 440"
                fill="none"
                className="w-[320px] sm:w-[400px] h-[320px] sm:h-[400px] opacity-30 pointer-events-none select-none"
              >
                <defs>
                  <linearGradient id="globeStroke" x1="0" y1="0" x2="440" y2="440">
                    <stop offset="0%" stopColor="#C4B5FD" />
                    <stop offset="100%" stopColor="#3B82F6" />
                  </linearGradient>
                </defs>
                <circle cx="220" cy="220" r="205" stroke="url(#globeStroke)" strokeWidth="1.5" strokeDasharray="3 8" />
                <circle cx="220" cy="220" r="175" stroke="url(#globeStroke)" strokeWidth="1.2" strokeDasharray="2 9" />
                <ellipse cx="220" cy="220" rx="205" ry="72" stroke="url(#globeStroke)" strokeWidth="1.2" strokeDasharray="3 8" />
                <ellipse cx="220" cy="220" rx="205" ry="135" stroke="url(#globeStroke)" strokeWidth="1.2" strokeDasharray="3 8" />
                <ellipse cx="220" cy="220" rx="85" ry="205" stroke="url(#globeStroke)" strokeWidth="1.2" strokeDasharray="3 8" />
                <ellipse cx="220" cy="220" rx="145" ry="205" stroke="url(#globeStroke)" strokeWidth="1.2" strokeDasharray="3 8" />
              </svg>

              {/* Glowing Control Panel Image Centered Over Globe */}
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="relative w-full max-w-md rounded-2xl border border-white/15 bg-[#0D101B]/90 p-2 shadow-[0_0_70px_rgba(103,14,247,0.3)]">
                  <Image
                    src={image}
                    alt={imageAlt}
                    className="w-full h-auto rounded-xl object-cover"
                  />
                </div>
              </div>
            </div>

            {/* Supporting Caption & Link Below Globe */}
            <div className="mt-4 space-y-3 max-w-lg mx-auto lg:mx-0">
              <p className="text-sm sm:text-base text-neutral-300 font-poppins leading-relaxed">
                {intro}
              </p>
              {supportingNote && (
                <p className="text-xs sm:text-sm text-neutral-400 font-poppins leading-relaxed">
                  {supportingNote}
                </p>
              )}
              {supportingLink && (
                <div className="pt-1">
                  <Link
                    href={supportingLink.destination}
                    className="group inline-flex items-center gap-2 text-sm font-semibold font-poppins text-[#C4B5FD] hover:text-white transition-colors"
                  >
                    <span>{supportingLink.text}</span>
                    <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                  </Link>
                </div>
              )}
            </div>
          </motion.div>

          {/* Right Column: Single Dark Glass Card with 4 Check-Listed Items */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="lg:col-span-6 rounded-3xl border border-white/10 bg-[#0D101B]/90 backdrop-blur-xl p-7 sm:p-10 shadow-[0_25px_70px_rgba(0,0,0,0.5)]"
          >
            <div className="space-y-6">
              {panels.map((panel, idx) => (
                <div
                  key={panel.title}
                  className={`flex items-start gap-4 ${
                    idx !== panels.length - 1 ? "pb-6 border-b border-white/[0.06]" : ""
                  }`}
                >
                  <div className="w-6 h-6 rounded-full bg-white text-[#08080C] flex items-center justify-center flex-shrink-0 mt-0.5 shadow-[0_0_16px_rgba(139,69,255,0.4)]">
                    <CheckCircle2 className="w-4 h-4 text-[#670EF7]" strokeWidth={2.5} />
                  </div>
                  <div className="space-y-1">
                    <h3 className="text-base sm:text-lg font-bold font-inter text-white">
                      {panel.title}
                    </h3>
                    <p className="text-sm text-neutral-300 font-poppins leading-relaxed">
                      {panel.description}
                    </p>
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
