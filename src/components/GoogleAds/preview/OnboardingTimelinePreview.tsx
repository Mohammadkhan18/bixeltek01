"use client";

import React from "react";
import { motion } from "framer-motion";
import {
  ClipboardCheck,
  Rocket,
  BarChart3,
  TrendingUp,
} from "lucide-react";
import { onboardingTimelinePreviewData } from "@/data/googleAdsPreviewData";

const stageIcons = [ClipboardCheck, Rocket, BarChart3, TrendingUp];

export default function OnboardingTimelinePreview() {
  return (
    <section
      id="process"
      className="scroll-mt-24 py-24 bg-gradient-to-b from-white via-[#F8FAFF] to-white text-[#08080C] relative border-t border-gray-200 overflow-hidden"
    >
      <div className="w-full lg:max-w-[90%] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header & Intro */}
        <div className="max-w-none mb-16 lg:mb-20 mx-auto md:text-center">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-50 border border-blue-200 text-blue-600 text-xs font-poppins font-semibold uppercase tracking-wider mb-4">
            <span className="w-1.5 h-1.5 rounded-full bg-blue-600" />
            <span>{onboardingTimelinePreviewData.eyebrow}</span>
          </div>
          <h2 className="text-3xl md:text-4xl lg:text-[42px] xl:text-[44px] xl:whitespace-nowrap font-bold font-inter text-[#08080C] tracking-tight leading-[1.15] mb-5">
            {onboardingTimelinePreviewData.h2}
          </h2>
          <p className="text-base md:text-lg text-gray-700 font-poppins leading-relaxed max-w-4xl mx-auto">
            {onboardingTimelinePreviewData.intro}
          </p>
        </div>

        {/* Staggered S-Wave Timeline Cards */}
        <div className="relative lg:pb-8">
          {/* Desktop Curved S-Wave Connector Path */}
          <svg
            aria-hidden="true"
            viewBox="0 0 1200 420"
            fill="none"
            preserveAspectRatio="none"
            className="hidden lg:block absolute inset-0 w-full h-full pointer-events-none z-0"
          >
            <defs>
              <linearGradient
                id="engagementPathGrad"
                x1="0%"
                y1="0%"
                x2="100%"
                y2="0%"
              >
                <stop offset="0%" stopColor="#93C5FD" stopOpacity="0.45" />
                <stop offset="50%" stopColor="#818CF8" stopOpacity="0.45" />
                <stop offset="100%" stopColor="#A78BFA" stopOpacity="0.45" />
              </linearGradient>
            </defs>
            <path
              d="M 180 95 L 255 95 Q 290 95 290 130 L 290 275 Q 290 310 325 310 L 575 310 Q 610 310 610 275 L 610 130 Q 610 95 645 95 L 875 95 Q 910 95 910 130 L 910 275 Q 910 310 945 310 L 1030 310"
              stroke="url(#engagementPathGrad)"
              strokeWidth="8"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12 items-start relative z-10">
            {onboardingTimelinePreviewData.stages.map((stage, idx) => {
              const Icon = stageIcons[idx % stageIcons.length];
              const isLower = idx % 2 === 1;

              return (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: idx * 0.1 }}
                  className={`group w-full max-w-[270px] mx-auto bg-white rounded-2xl border border-gray-100/90 shadow-[0_18px_50px_rgba(15,23,42,0.06)] hover:shadow-[0_24px_60px_rgba(37,99,235,0.12)] hover:border-blue-200 transition-all duration-300 p-5 sm:p-6 flex flex-col items-center text-center ${
                    isLower ? "lg:mt-20" : "lg:mt-0"
                  }`}
                >
                  {/* Hexagon Icon Badge */}
                  <div className="relative w-14 h-[62px] flex items-center justify-center mb-4 drop-shadow-[0_10px_18px_rgba(37,99,235,0.28)] group-hover:scale-105 transition-transform duration-300">
                    <svg
                      viewBox="0 0 64 72"
                      fill="none"
                      aria-hidden="true"
                      className="w-full h-full"
                    >
                      <defs>
                        <linearGradient
                          id={`hexGrad-${idx}`}
                          x1="0"
                          y1="0"
                          x2="64"
                          y2="72"
                          gradientUnits="userSpaceOnUse"
                        >
                          <stop offset="0%" stopColor="#2563EB" />
                          <stop offset="100%" stopColor="#4F46E5" />
                        </linearGradient>
                      </defs>
                      <path
                        d="M32 2L60 18V54L32 70L4 54V18L32 2Z"
                        fill={`url(#hexGrad-${idx})`}
                      />
                    </svg>
                    <Icon
                      className="w-6 h-6 text-white absolute"
                      aria-hidden="true"
                    />
                  </div>

                  {/* Stage Tag */}
                  <span className="text-[11px] font-semibold uppercase tracking-widest text-blue-600 font-poppins mb-1.5">
                    {stage.stageNumber}
                  </span>

                  {/* Title */}
                  <h3 className="text-base sm:text-lg font-bold font-inter text-[#08080C] group-hover:text-blue-600 transition-colors leading-snug">
                    {stage.title}
                  </h3>

                  {/* Short Accent Divider */}
                  <div className="w-7 h-0.5 rounded-full bg-blue-600 my-2.5" />

                  {/* Description */}
                  <p className="text-xs sm:text-sm text-gray-600 font-poppins leading-relaxed">
                    {stage.description}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
