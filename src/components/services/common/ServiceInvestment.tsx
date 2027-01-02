"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowRight,
  ShieldCheck,
  Layers,
  Smartphone,
  Palette,
  Server,
  CheckSquare,
  Rocket,
  Sparkles,
  TrendingUp,
  type LucideIcon,
} from "lucide-react";

export interface InvestmentFactorCardItem {
  title: string;
  description: string;
}

export interface ServiceInvestmentProps {
  id?: string;
  eyebrow: string;
  h2: string;
  intro: string;
  cards: InvestmentFactorCardItem[];
  closingCopy?: string;
  buttonText: string;
  buttonHref: string;
}

const FACTOR_ICONS: LucideIcon[] = [
  Layers,
  Smartphone,
  Palette,
  Server,
  CheckSquare,
  Rocket,
  Sparkles,
  TrendingUp,
];

interface SpokeGeometry {
  d: string;
  sx: number;
  sy: number;
  ex: number;
  ey: number;
}

function buildSpokeGeometry(
  side: "left" | "right",
  indexInSide: number,
  countInSide: number
): SpokeGeometry {
  let sy = 220;
  let ey = 220;

  if (countInSide === 2) {
    sy = indexInSide === 0 ? 100 : 340;
    ey = indexInSide === 0 ? 180 : 260;
  } else if (countInSide === 3) {
    sy = indexInSide === 0 ? 100 : indexInSide === 1 ? 220 : 340;
    ey = indexInSide === 0 ? 180 : indexInSide === 1 ? 220 : 260;
  } else if (countInSide > 3) {
    sy = 68 + (indexInSide / (countInSide - 1)) * 304;
    ey = 175 + (indexInSide / (countInSide - 1)) * 90;
  }

  if (side === "left") {
    return {
      d: `M 240 ${sy} C 288 ${sy}, 290 ${ey}, 338 ${ey}`,
      sx: 240,
      sy,
      ex: 338,
      ey,
    };
  }
  return {
    d: `M 760 ${sy} C 712 ${sy}, 710 ${ey}, 662 ${ey}`,
    sx: 760,
    sy,
    ex: 662,
    ey,
  };
}

export default function ServiceInvestment({
  id = "investment",
  eyebrow,
  h2,
  intro,
  cards,
  closingCopy,
  buttonText,
  buttonHref,
}: ServiceInvestmentProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    if (isPaused || cards.length <= 1) return;
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % cards.length);
    }, 4500);
    return () => clearInterval(timer);
  }, [isPaused, cards.length]);

  const safeIndex = cards.length > 0 ? activeIndex % cards.length : 0;
  const activeCard = cards[safeIndex];
  const ActiveIcon = FACTOR_ICONS[safeIndex % FACTOR_ICONS.length];

  const mid = Math.ceil(cards.length / 2);
  const leftCards = cards.slice(0, mid);
  const rightCards = cards.slice(mid);

  const spokes: SpokeGeometry[] = [
    ...leftCards.map((_, i) => buildSpokeGeometry("left", i, leftCards.length)),
    ...rightCards.map((_, i) =>
      buildSpokeGeometry("right", i, rightCards.length)
    ),
  ];

  const renderNode = (
    card: InvestmentFactorCardItem,
    globalIdx: number,
    align: "left" | "right"
  ) => {
    const IconComp = FACTOR_ICONS[globalIdx % FACTOR_ICONS.length];
    const isActive = globalIdx === safeIndex;
    const num = String(globalIdx + 1).padStart(2, "0");

    return (
      <motion.button
        key={`${card.title}-${globalIdx}`}
        type="button"
        onClick={() => setActiveIndex(globalIdx)}
        onMouseEnter={() => setActiveIndex(globalIdx)}
        whileHover={{ scale: 1.02 }}
        transition={{ duration: 0.2 }}
        className={`relative w-full text-left rounded-2xl p-4 sm:p-5 border transition-all duration-300 flex items-center gap-3.5 ${
          align === "right" ? "lg:flex-row-reverse lg:text-right" : ""
        } ${
          isActive
            ? "bg-blue-50/90 text-[#08080C] border-blue-500 shadow-lg shadow-blue-600/10"
            : "bg-white text-[#08080C] border-gray-200 hover:border-blue-300 shadow-xs"
        }`}
      >
        <div
          className={`w-11 h-11 rounded-xl flex items-center justify-center flex-shrink-0 border transition-colors duration-300 ${
            isActive
              ? "bg-blue-600 text-white border-blue-500 shadow-md shadow-blue-600/25"
              : "bg-blue-50 text-blue-600 border-blue-100"
          }`}
        >
          <IconComp className="w-5 h-5" />
        </div>

        <div className="flex-1 min-w-0">
          <span
            className={`block text-[10px] font-poppins font-bold uppercase tracking-widest mb-0.5 ${
              isActive ? "text-blue-600" : "text-gray-400"
            }`}
          >
            Factor {num}
          </span>
          <h3 className="text-sm sm:text-base font-bold font-inter leading-snug">
            {card.title}
          </h3>
        </div>
      </motion.button>
    );
  };

  return (
    <section
      id={id}
      className="scroll-mt-24 py-24 sm:py-28 bg-gradient-to-b from-white via-[#F8FAFF] to-white text-[#08080C] relative border-t border-gray-200 overflow-hidden"
    >
      {/* Subtle Ambient Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[560px] h-[560px] bg-blue-100/50 rounded-full blur-[150px] pointer-events-none" />

      <div
        className="relative z-10 w-full lg:max-w-[92%] mx-auto px-4 sm:px-6 lg:px-8"
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
      >
        {/* Centered Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-4xl mx-auto text-center flex flex-col items-center mb-14 md:mb-16"
        >
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-50 border border-blue-200 text-blue-600 text-xs font-poppins font-semibold uppercase tracking-wider mb-5">
            <span className="w-1.5 h-1.5 rounded-full bg-blue-600" />
            <span>{eyebrow}</span>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold font-inter text-[#08080C] tracking-tight leading-[1.15] mb-5">
            {h2}
          </h2>

          <p className="text-base sm:text-lg text-gray-600 font-poppins leading-relaxed max-w-3xl mx-auto">
            {intro}
          </p>
        </motion.div>

        {/* Hub-and-Spoke Interactive Cost Architecture */}
        <div className="relative max-w-7xl mx-auto">
          {/* Animated SVG Bezier Spokes (Desktop Only) */}
          <svg
            className="hidden lg:block absolute inset-0 w-full h-full pointer-events-none z-0"
            viewBox="0 0 1000 440"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            {spokes.map((spoke, idx) => {
              const isSelected = idx === safeIndex;
              return (
                <g key={idx}>
                  <path
                    d={spoke.d}
                    fill="none"
                    stroke={isSelected ? "#3B82F6" : "#CBD5E1"}
                    strokeWidth={isSelected ? "2.5" : "2"}
                    strokeOpacity={isSelected ? 0.65 : 0.85}
                  />
                  {isSelected && (
                    <motion.path
                      d={spoke.d}
                      fill="none"
                      stroke="url(#serviceInvestmentSpokeGrad)"
                      strokeWidth="3.5"
                      strokeLinecap="round"
                      strokeDasharray="12 24"
                      initial={{ strokeDashoffset: 36 }}
                      animate={{ strokeDashoffset: 0 }}
                      transition={{
                        repeat: Infinity,
                        duration: 1.1,
                        ease: "linear",
                      }}
                    />
                  )}
                  <circle
                    cx={spoke.sx}
                    cy={spoke.sy}
                    r={isSelected ? 4.5 : 3.5}
                    fill={isSelected ? "#3B82F6" : "#CBD5E1"}
                  />
                  <circle
                    cx={spoke.ex}
                    cy={spoke.ey}
                    r={isSelected ? 4.5 : 3.5}
                    fill={isSelected ? "#670EF7" : "#CBD5E1"}
                  />
                </g>
              );
            })}
            <defs>
              <linearGradient
                id="serviceInvestmentSpokeGrad"
                x1="0%"
                y1="0%"
                x2="100%"
                y2="0%"
              >
                <stop offset="0%" stopColor="#3B82F6" />
                <stop offset="100%" stopColor="#670EF7" />
              </linearGradient>
            </defs>
          </svg>

          {/* 3-Column Hub-and-Spoke Grid with Dedicated Connector Channels */}
          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-4 items-center lg:items-stretch">
            {/* Left Spokes */}
            <div className="lg:col-span-3 space-y-4 lg:space-y-0 lg:flex lg:flex-col lg:justify-between lg:py-10 order-2 lg:order-1">
              {leftCards.map((card, i) => renderNode(card, i, "left"))}
            </div>

            {/* Left Open Connector Channel */}
            <div
              className="hidden lg:block lg:col-span-1 lg:order-2"
              aria-hidden="true"
            />

            {/* Central Investment Core Hub */}
            <div className="lg:col-span-4 order-1 lg:order-3 flex justify-center">
              <div className="relative w-full rounded-[2rem] bg-transparent text-[#08080C] border border-blue-200/80 p-7 sm:p-10 shadow-lg shadow-blue-950/5 overflow-hidden">
                {/* Animated Orbital Ring Glow */}
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ repeat: Infinity, duration: 24, ease: "linear" }}
                  className="absolute -top-32 -right-32 w-72 h-72 rounded-full bg-gradient-to-tr from-blue-100/70 via-[#670EF7]/10 to-transparent blur-2xl pointer-events-none"
                />

                <AnimatePresence mode="wait">
                  {activeCard && (
                    <motion.div
                      key={activeCard.title}
                      initial={{ opacity: 0, scale: 0.97, y: 8 }}
                      animate={{ opacity: 1, scale: 1, y: 0 }}
                      exit={{ opacity: 0, scale: 0.97, y: -8 }}
                      transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                      className="relative z-10 text-center flex flex-col items-center"
                    >
                      <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-blue-50 to-indigo-50 border border-blue-200 flex items-center justify-center text-blue-600 mb-5 shadow-sm shadow-blue-600/10">
                        <ActiveIcon className="w-7 h-7" />
                      </div>

                      <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-50 border border-blue-200 text-blue-600 text-[11px] font-poppins font-semibold uppercase tracking-wider mb-3">
                        Cost Factor {String(safeIndex + 1).padStart(2, "0")} of{" "}
                        {String(cards.length).padStart(2, "0")}
                      </span>

                      <h3 className="text-2xl sm:text-3xl font-bold font-inter text-[#08080C] tracking-tight mb-3">
                        {activeCard.title}
                      </h3>

                      <p className="text-sm sm:text-base text-gray-600 font-poppins leading-relaxed max-w-lg mb-7">
                        {activeCard.description}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>

                {/* Core Footer: Scope Transparency + CTA */}
                <div className="relative z-10 pt-6 border-t border-gray-200 flex flex-col items-center text-center gap-4">
                  <div className="flex items-center gap-2 text-xs text-gray-500 font-poppins max-w-md">
                    <ShieldCheck className="w-4 h-4 text-blue-600 flex-shrink-0" />
                    <span>
                      {closingCopy ||
                        "We establish the scope and technical requirements before recommending an approach, so the proposed work reflects the actual needs of the business."}
                    </span>
                  </div>

                  <Link
                    href={buttonHref}
                    className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full bg-blue-600 hover:bg-blue-500 text-white font-poppins font-semibold text-sm shadow-lg shadow-blue-600/25 transition-all duration-200 group"
                  >
                    <span>{buttonText}</span>
                    <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
                  </Link>
                </div>
              </div>
            </div>

            {/* Right Open Connector Channel */}
            <div
              className="hidden lg:block lg:col-span-1 lg:order-4"
              aria-hidden="true"
            />

            {/* Right Spokes */}
            <div className="lg:col-span-3 space-y-4 lg:space-y-0 lg:flex lg:flex-col lg:justify-between lg:py-10 order-3 lg:order-5">
              {rightCards.map((card, i) => renderNode(card, i + mid, "right"))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
