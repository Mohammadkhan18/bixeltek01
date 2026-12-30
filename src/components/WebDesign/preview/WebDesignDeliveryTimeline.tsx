"use client";

import React, { useState } from "react";
import {
  CheckCircle2,
  Code2,
  Globe,
  ShieldCheck,
  ShoppingBag,
} from "lucide-react";
import Eyebrow from "@/components/pillar/Eyebrow";
import type { BuildDeliveryAndInclusionsProps } from "@/components/pillar/BuildDeliveryAndInclusions";

const timelineIcons = [Code2, Globe, ShoppingBag];

// Website theme accents: Emerald, Bixeltek Blue (#1B3BD9 / #3B82F6), Bixeltek Violet (#670EF7)
const timelineThemes = [
  {
    dotBg: "bg-emerald-400",
    dotShadow: "shadow-[0_0_16px_rgba(52,211,153,0.8)]",
    activeIconBg: "bg-emerald-500 text-white shadow-[0_0_28px_rgba(16,185,129,0.55)]",
    activePill: "bg-emerald-500 text-white shadow-[0_0_20px_rgba(16,185,129,0.45)]",
    ringOuter: "bg-emerald-500/10 border-emerald-400/20",
    ringMid: "bg-emerald-500/15 border-emerald-400/25",
    ringInner: "bg-emerald-500/25 border-emerald-400/35",
  },
  {
    dotBg: "bg-[#3B82F6]",
    dotShadow: "shadow-[0_0_18px_rgba(59,130,246,0.9)]",
    activeIconBg: "bg-[#1B3BD9] text-white shadow-[0_0_30px_rgba(27,59,217,0.75)]",
    activePill: "bg-[#1B3BD9] text-white shadow-[0_0_24px_rgba(27,59,217,0.65)]",
    ringOuter: "bg-[#1B3BD9]/15 border-[#3B82F6]/25",
    ringMid: "bg-[#1B3BD9]/25 border-[#3B82F6]/35",
    ringInner: "bg-[#1B3BD9]/35 border-[#3B82F6]/45",
  },
  {
    dotBg: "bg-[#8B5CF6]",
    dotShadow: "shadow-[0_0_16px_rgba(139,92,246,0.85)]",
    activeIconBg: "bg-[#670EF7] text-white shadow-[0_0_28px_rgba(103,14,247,0.65)]",
    activePill: "bg-[#670EF7] text-white shadow-[0_0_22px_rgba(103,14,247,0.55)]",
    ringOuter: "bg-[#670EF7]/15 border-[#8B5CF6]/25",
    ringMid: "bg-[#670EF7]/25 border-[#8B5CF6]/35",
    ringInner: "bg-[#670EF7]/35 border-[#8B5CF6]/45",
  },
];

export default function WebDesignDeliveryTimeline({
  timelines,
  inclusions,
  hostingNote,
}: BuildDeliveryAndInclusionsProps) {
  const [activeIndex, setActiveIndex] = useState<number>(
    timelines.length > 1 ? 1 : 0
  );

  return (
    <section
      id="delivery-and-inclusions"
      className="scroll-mt-32 border-t border-gray-200 bg-white py-20 md:py-28"
    >
      <div className="mx-auto w-full px-4 sm:px-6 lg:max-w-[90%] lg:px-8">
        {/* Top Block: DELIVERY TIMELINES (Horizontal Milestone Structure) */}
        <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-[#08080C] px-6 py-12 text-white shadow-2xl sm:px-10 md:px-12 md:py-16">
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
              DELIVERY TIMELINES
            </Eyebrow>
            <h2 className="mt-4 font-inter text-3xl font-bold leading-[1.15] tracking-tight text-white sm:text-4xl">
              How Long a Build Takes
            </h2>
            <p className="mt-4 font-poppins text-base leading-relaxed text-slate-300">
              Clear milestone timelines agreed before development starts, depending on platform and complexity.
            </p>
          </div>

          {/* Horizontal Timeline Track (Matches Reference Image Structure) */}
          <div className="relative z-10 mt-14">
            {/* Continuous Horizontal Line across nodes on desktop */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute left-0 right-0 top-[152px] hidden h-[1.5px] bg-gradient-to-r from-white/10 via-white/35 to-white/10 md:block"
            />

            <div className="grid grid-cols-1 gap-12 md:grid-cols-3 md:gap-6">
              {timelines.map((t, idx) => {
                const isActive = idx === activeIndex;
                const Icon = timelineIcons[idx % timelineIcons.length];
                const theme = timelineThemes[idx % timelineThemes.length];

                return (
                  <button
                    key={t.scope}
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
                            : "h-28 w-28 border-white/[0.05] bg-white/[0.02] scale-95 opacity-80"
                        }`}
                      />
                      {/* Middle Ring */}
                      <span
                        aria-hidden="true"
                        className={`absolute rounded-full border transition-all duration-500 ${
                          isActive
                            ? `h-24 w-24 ${theme.ringMid} scale-100 opacity-100`
                            : "h-20 w-20 border-white/[0.06] bg-white/[0.03] scale-95 opacity-80"
                        }`}
                      />
                      {/* Inner Ring */}
                      <span
                        aria-hidden="true"
                        className={`absolute rounded-full border transition-all duration-500 ${
                          isActive
                            ? `h-14 w-14 ${theme.ringInner} scale-100 opacity-100`
                            : "h-12 w-12 border-white/[0.08] bg-white/[0.04] scale-95 opacity-80"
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

                    {/* 3. Duration Pill (Below Dot) */}
                    <div
                      className={`relative z-10 -mt-2 inline-flex items-center justify-center rounded-lg px-4 py-1.5 font-inter text-sm font-bold tracking-wide transition-all duration-300 ${
                        isActive
                          ? theme.activePill
                          : "border border-white/10 bg-white/[0.08] text-slate-300 group-hover:bg-white/[0.12]"
                      }`}
                    >
                      {t.duration}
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
                        {t.scope}
                      </h3>
                      <p
                        className={`mt-2 font-poppins text-xs leading-relaxed transition-colors duration-300 sm:text-sm ${
                          isActive
                            ? "text-slate-200"
                            : "text-slate-400 group-hover:text-slate-300"
                        }`}
                      >
                        {t.details}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Bottom Block: STANDARD DELIVERABLES (Preserved Content) */}
        <div className="mt-16">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div>
              <Eyebrow>STANDARD DELIVERABLES</Eyebrow>
              <h2 className="mt-4 font-inter text-3xl font-bold leading-[1.15] tracking-tight text-[#08080C] sm:text-4xl">
                What Every Build Includes
              </h2>
              <p className="mt-3 max-w-2xl font-poppins text-base leading-relaxed text-gray-600">
                Every website and store ships production-ready with full asset ownership and post-launch support.
              </p>
            </div>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {inclusions.map((inc) => (
              <div
                key={inc.title}
                className="rounded-2xl border border-gray-200/90 bg-[#FAFAFC] p-5"
              >
                <div className="flex items-center gap-2.5">
                  <CheckCircle2
                    className="h-5 w-5 shrink-0 text-emerald-600"
                    aria-hidden="true"
                  />
                  <h3 className="font-inter text-base font-bold text-[#08080C]">
                    {inc.title}
                  </h3>
                </div>
                <p className="mt-2 font-poppins text-sm leading-relaxed text-gray-600">
                  {inc.description}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-6 flex items-start gap-3 rounded-2xl border border-blue-200/80 bg-blue-50/50 p-5">
            <ShieldCheck
              className="mt-0.5 h-5 w-5 shrink-0 text-[#1B3BD9]"
              aria-hidden="true"
            />
            <p className="font-poppins text-sm leading-relaxed text-gray-700">
              <strong className="font-semibold text-[#08080C]">
                Hosting &amp; maintenance:
              </strong>{" "}
              {hostingNote}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
