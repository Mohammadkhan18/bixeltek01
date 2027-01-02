"use client";

import React, { useState } from "react";
import Image, { type StaticImageData } from "next/image";
import Link from "next/link";
import { ArrowLeftRight, ArrowRight, Clock, PackageCheck } from "lucide-react";
import Eyebrow from "@/components/pillar/Eyebrow";

export interface EcommerceTimelinePanel {
  title: string;
  description: string;
}

export interface EcommerceTimelineSectionProps {
  id?: string;
  eyebrow: string;
  h2: string;
  intro: string;
  panels: EcommerceTimelinePanel[];
  image?: StaticImageData | string;
  imageAlt?: string;
  supportingLink?: {
    text: string;
    destination: string;
  };
}

const timelineIcons = [Clock, PackageCheck, ArrowLeftRight];
const timelinePills = ["45 Days", "Inclusions", "Migrations"];

// Website theme accents: Emerald, Bixeltek Blue (#1B3BD9 / #3B82F6), Bixeltek Violet (#670EF7)
const timelineThemes = [
  {
    dotBg: "bg-emerald-400",
    dotShadow: "shadow-[0_0_16px_rgba(52,211,153,0.8)]",
    activeIconBg:
      "bg-emerald-500 text-white shadow-[0_0_28px_rgba(16,185,129,0.55)]",
    activePill:
      "bg-emerald-500 text-white shadow-[0_0_20px_rgba(16,185,129,0.45)]",
    ringOuter: "bg-emerald-500/10 border-emerald-400/20",
    ringMid: "bg-emerald-500/15 border-emerald-400/25",
    ringInner: "bg-emerald-500/25 border-emerald-400/35",
  },
  {
    dotBg: "bg-[#3B82F6]",
    dotShadow: "shadow-[0_0_18px_rgba(59,130,246,0.9)]",
    activeIconBg:
      "bg-[#1B3BD9] text-white shadow-[0_0_30px_rgba(27,59,217,0.75)]",
    activePill:
      "bg-[#1B3BD9] text-white shadow-[0_0_24px_rgba(27,59,217,0.65)]",
    ringOuter: "bg-[#1B3BD9]/15 border-[#3B82F6]/25",
    ringMid: "bg-[#1B3BD9]/25 border-[#3B82F6]/35",
    ringInner: "bg-[#1B3BD9]/35 border-[#3B82F6]/45",
  },
  {
    dotBg: "bg-[#8B5CF6]",
    dotShadow: "shadow-[0_0_16px_rgba(139,92,246,0.85)]",
    activeIconBg:
      "bg-[#670EF7] text-white shadow-[0_0_28px_rgba(103,14,247,0.65)]",
    activePill:
      "bg-[#670EF7] text-white shadow-[0_0_22px_rgba(103,14,247,0.55)]",
    ringOuter: "bg-[#670EF7]/15 border-[#8B5CF6]/25",
    ringMid: "bg-[#670EF7]/25 border-[#8B5CF6]/35",
    ringInner: "bg-[#670EF7]/35 border-[#8B5CF6]/45",
  },
];

export default function EcommerceTimelineSection({
  id = "timeline-inclusions",
  eyebrow,
  h2,
  intro,
  panels,
  image,
  imageAlt = "Ecommerce timelines, inclusions and migrations",
  supportingLink,
}: EcommerceTimelineSectionProps) {
  const [activeIndex, setActiveIndex] = useState<number>(
    panels.length > 1 ? 1 : 0
  );

  return (
    <section
      id={id}
      className="scroll-mt-24 relative overflow-hidden border-t border-gray-800/80 bg-[#08080C] py-20 text-white md:py-28"
    >
      <div className="mx-auto w-full px-4 sm:px-6 lg:max-w-[90%] lg:px-8">
        <div className="relative overflow-hidden rounded-3xl bg-[#0B0E18] px-6 py-12 sm:px-10 md:px-12 md:py-16">
          {/* Subtle Website Theme Ambient Glows */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-24 left-1/4 h-72 w-72 rounded-full bg-[#1B3BD9]/15 blur-[110px]"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-24 right-1/4 h-72 w-72 rounded-full bg-[#670EF7]/15 blur-[110px]"
          />

          {/* Section Header */}
          <div className="relative z-10 mx-auto max-w-2xl text-center">
            <Eyebrow dark accentTone="violet">
              {eyebrow}
            </Eyebrow>
            <h2 className="mt-4 font-inter text-3xl font-bold leading-[1.15] tracking-tight text-white sm:text-4xl">
              {h2}
            </h2>
            <p className="mt-4 font-poppins text-base leading-relaxed text-slate-300">
              {intro}
            </p>
          </div>

          {/* Horizontal Timeline Track (Same Structure as Web Design Delivery Timelines) */}
          <div className="relative z-10 mt-14">
            {/* Continuous Horizontal Line across nodes on desktop */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute left-0 right-0 top-[152px] hidden h-[1.5px] bg-gradient-to-r from-white/10 via-white/35 to-white/10 md:block"
            />

            <div className="grid grid-cols-1 gap-12 md:grid-cols-3 md:gap-6">
              {panels.map((panel, idx) => {
                const isActive = idx === activeIndex;
                const Icon = timelineIcons[idx % timelineIcons.length];
                const theme = timelineThemes[idx % timelineThemes.length];
                const pillLabel =
                  timelinePills[idx] ?? `Step 0${idx + 1}`;

                return (
                  <button
                    key={panel.title}
                    type="button"
                    onClick={() => setActiveIndex(idx)}
                    onMouseEnter={() => setActiveIndex(idx)}
                    className="group relative flex flex-col items-center text-center focus:outline-none"
                  >
                    {/* 1. Top Circular Icon Badge */}
                    <div
                      className={`relative z-10 flex h-14 w-14 items-center justify-center rounded-full transition-all duration-300 ${
                        isActive
                          ? `${theme.activeIconBg} scale-110`
                          : "border border-white/15 bg-white/[0.07] text-slate-400 group-hover:border-white/25 group-hover:text-slate-200"
                      }`}
                    >
                      <Icon className="h-6 w-6" aria-hidden="true" />
                    </div>

                    {/* 2. Concentric Target Rings + Center Dot on Horizontal Line */}
                    <div className="relative mt-6 flex h-36 w-36 items-center justify-center">
                      {/* Outer Ring */}
                      <span
                        aria-hidden="true"
                        className={`absolute rounded-full border transition-all duration-500 ${
                          isActive
                            ? `h-36 w-36 ${theme.ringOuter} scale-100 opacity-100`
                            : "h-28 w-28 scale-95 border-white/[0.05] bg-white/[0.02] opacity-80"
                        }`}
                      />
                      {/* Middle Ring */}
                      <span
                        aria-hidden="true"
                        className={`absolute rounded-full border transition-all duration-500 ${
                          isActive
                            ? `h-24 w-24 ${theme.ringMid} scale-100 opacity-100`
                            : "h-20 w-20 scale-95 border-white/[0.06] bg-white/[0.03] opacity-80"
                        }`}
                      />
                      {/* Inner Ring */}
                      <span
                        aria-hidden="true"
                        className={`absolute rounded-full border transition-all duration-500 ${
                          isActive
                            ? `h-14 w-14 ${theme.ringInner} scale-100 opacity-100`
                            : "h-12 w-12 scale-95 border-white/[0.08] bg-white/[0.04] opacity-80"
                        }`}
                      />
                      {/* Center Colored Dot */}
                      <span
                        aria-hidden="true"
                        className={`relative z-10 rounded-full transition-all duration-300 ${
                          theme.dotBg
                        } ${
                          isActive
                            ? `h-4 w-4 ${theme.dotShadow} scale-110`
                            : "h-3.5 w-3.5 opacity-85 group-hover:scale-110"
                        }`}
                      />
                    </div>

                    {/* 3. Pill Badge (Below Dot) */}
                    <div
                      className={`relative z-10 -mt-2 inline-flex items-center justify-center rounded-lg px-4 py-1.5 font-inter text-sm font-bold tracking-wide transition-all duration-300 ${
                        isActive
                          ? theme.activePill
                          : "border border-white/10 bg-white/[0.08] text-slate-300 group-hover:bg-white/[0.12]"
                      }`}
                    >
                      {pillLabel}
                    </div>

                    {/* 4. Title & Description (Below Pill) */}
                    <div className="mt-5 max-w-xs px-2">
                      <h3
                        className={`font-inter text-base font-bold transition-colors duration-300 sm:text-lg ${
                          isActive
                            ? "text-white"
                            : "text-slate-300 group-hover:text-white"
                        }`}
                      >
                        {panel.title}
                      </h3>
                      <p
                        className={`mt-2 font-poppins text-xs leading-relaxed transition-colors duration-300 sm:text-sm ${
                          isActive
                            ? "text-slate-200"
                            : "text-slate-400 group-hover:text-slate-300"
                        }`}
                      >
                        {panel.description}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Optional Visual Showcase */}
          {image && (
            <div className="relative z-10 mx-auto mt-12 max-w-4xl overflow-hidden rounded-2xl border border-white/10 bg-[#08080C]/80 p-2 shadow-2xl">
              <div className="relative aspect-[16/9] w-full overflow-hidden rounded-xl">
                <Image
                  src={image}
                  alt={imageAlt}
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 896px"
                />
              </div>
            </div>
          )}

          {/* Supporting CTA Link */}
          {supportingLink && (
            <div className="relative z-10 mt-12 flex justify-center">
              <Link
                href={supportingLink.destination}
                className="inline-flex items-center gap-2 rounded-xl border border-[#3B82F6]/40 bg-[#1B3BD9]/20 px-6 py-3 font-inter text-sm font-semibold text-white transition-all hover:border-[#3B82F6] hover:bg-[#1B3BD9] hover:shadow-[0_0_24px_rgba(27,59,217,0.5)]"
              >
                <span>{supportingLink.text}</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
