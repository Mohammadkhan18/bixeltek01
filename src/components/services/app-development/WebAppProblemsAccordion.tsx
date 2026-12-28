"use client";

import React, { useState } from "react";
import { ArrowRight } from "lucide-react";
import Link from "next/link";

interface ProblemCard {
  title: string;
  description: string;
}

interface WebAppProblemsAccordionProps {
  id?: string;
  eyebrow: string;
  h2: string;
  intro: string;
  cards: ProblemCard[];
}

const ACCENT_THEMES = [
  {
    bg: "bg-blue-50/50",
    activeBg: "bg-blue-50/75",
    border: "border-blue-200/80",
    activeBorder: "border-blue-400",
    badge: "bg-blue-600 text-white",
    pill: "bg-blue-100 text-blue-700",
    watermark: "text-blue-200/60",
    btn: "bg-blue-600 hover:bg-blue-700 text-white",
    tag: "SPREADSHEETS",
  },
  {
    bg: "bg-purple-50/50",
    activeBg: "bg-purple-50/75",
    border: "border-purple-200/80",
    activeBorder: "border-purple-400",
    badge: "bg-[#670EF7] text-white",
    pill: "bg-purple-100 text-purple-700",
    watermark: "text-purple-200/60",
    btn: "bg-[#670EF7] hover:bg-[#580bd4] text-white",
    tag: "CLIENT UPDATES",
  },
  {
    bg: "bg-emerald-50/50",
    activeBg: "bg-emerald-50/75",
    border: "border-emerald-200/80",
    activeBorder: "border-emerald-400",
    badge: "bg-emerald-600 text-white",
    pill: "bg-emerald-100 text-emerald-700",
    watermark: "text-emerald-200/60",
    btn: "bg-emerald-600 hover:bg-emerald-700 text-white",
    tag: "APPROVALS",
  },
  {
    bg: "bg-amber-50/50",
    activeBg: "bg-amber-50/75",
    border: "border-amber-200/80",
    activeBorder: "border-amber-400",
    badge: "bg-amber-600 text-white",
    pill: "bg-amber-100 text-amber-800",
    watermark: "text-amber-200/60",
    btn: "bg-amber-600 hover:bg-amber-700 text-white",
    tag: "DATA SILOS",
  },
  {
    bg: "bg-rose-50/50",
    activeBg: "bg-rose-50/75",
    border: "border-rose-200/80",
    activeBorder: "border-rose-400",
    badge: "bg-rose-600 text-white",
    pill: "bg-rose-100 text-rose-700",
    watermark: "text-rose-200/60",
    btn: "bg-rose-600 hover:bg-rose-700 text-white",
    tag: "REPORTING",
  },
  {
    bg: "bg-sky-50/50",
    activeBg: "bg-sky-50/75",
    border: "border-sky-200/80",
    activeBorder: "border-sky-400",
    badge: "bg-sky-600 text-white",
    pill: "bg-sky-100 text-sky-700",
    watermark: "text-sky-200/60",
    btn: "bg-sky-600 hover:bg-sky-700 text-white",
    tag: "MVP & SAAS",
  },
];

export default function WebAppProblemsAccordion({
  id = "web-app-use-cases",
  eyebrow,
  h2,
  intro,
  cards,
}: WebAppProblemsAccordionProps) {
  const [activeIdx, setActiveIdx] = useState(0);

  return (
    <section
      id={id}
      className="scroll-mt-24 py-24 sm:py-32 bg-white text-[#08080C] relative border-t border-gray-200 overflow-hidden"
    >
      <div className="w-full lg:max-w-[92%] max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Centered Header */}
        <div className="max-w-3xl mx-auto text-center mb-14 sm:mb-16 space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-50 border border-blue-200 text-blue-600 text-xs font-poppins font-semibold uppercase tracking-wider">
            <span className="w-1.5 h-1.5 rounded-full bg-blue-600" />
            <span>{eyebrow}</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold font-inter tracking-tight leading-[1.12] text-[#08080C]">
            {h2}
          </h2>
          <p className="text-base sm:text-lg text-gray-600 font-poppins leading-relaxed">
            {intro}
          </p>
        </div>

        {/* Desktop Horizontal Expanding Accordion */}
        <div className="hidden lg:flex items-stretch gap-3 h-[420px]">
          {cards.map((card, idx) => {
            const theme = ACCENT_THEMES[idx % ACCENT_THEMES.length];
            const isActive = idx === activeIdx;
            const num = String(idx + 1).padStart(2, "0");

            return (
              <div
                key={card.title}
                role="button"
                tabIndex={0}
                onClick={() => setActiveIdx(idx)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    setActiveIdx(idx);
                  }
                }}
                aria-expanded={isActive}
                className={`relative rounded-2xl border transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] overflow-hidden cursor-pointer select-none ${
                  isActive
                    ? `flex-[4.5] ${theme.activeBg} ${theme.activeBorder} p-8 xl:p-10 flex flex-col justify-between shadow-[0_18px_50px_rgba(15,23,42,0.06)]`
                    : `w-[84px] xl:w-[96px] flex-shrink-0 ${theme.bg} ${theme.border} p-4 flex flex-col items-center justify-between hover:brightness-95`
                }`}
              >
                {/* Watermark Number */}
                <span
                  aria-hidden="true"
                  className={`absolute -bottom-5 right-3 font-inter font-black leading-none select-none pointer-events-none ${
                    isActive ? "text-[120px]" : "text-[76px]"
                  } ${theme.watermark}`}
                >
                  {num}
                </span>

                {isActive ? (
                  <>
                    <div className="relative z-10 space-y-5">
                      <div className="flex items-center justify-between gap-4">
                        <div className="inline-flex items-center gap-2.5">
                          <span
                            className={`px-2.5 py-1 rounded-full text-xs font-poppins font-bold ${theme.badge}`}
                          >
                            {num}
                          </span>
                          <span
                            className={`px-2.5 py-1 rounded-full text-[11px] font-poppins font-bold uppercase tracking-wider ${theme.pill}`}
                          >
                            {theme.tag}
                          </span>
                        </div>
                      </div>

                      <h3 className="text-2xl xl:text-3xl font-bold font-inter text-[#08080C] tracking-tight leading-snug">
                        {card.title}
                      </h3>

                      <p className="text-base xl:text-lg text-gray-700 font-poppins leading-relaxed max-w-2xl">
                        {card.description}
                      </p>
                    </div>

                    <div className="relative z-10 pt-6 border-t border-black/[0.06] flex items-center justify-between">
                      <Link
                        href="#final-cta"
                        onClick={(e) => e.stopPropagation()}
                        className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-semibold font-poppins transition-colors shadow-sm ${theme.btn}`}
                      >
                        <span>Discuss Your Web App</span>
                        <ArrowRight className="w-4 h-4" />
                      </Link>
                    </div>
                  </>
                ) : (
                  <>
                    <span
                      className={`relative z-10 w-8 h-8 rounded-full flex items-center justify-center text-xs font-poppins font-bold ${theme.badge}`}
                    >
                      {num}
                    </span>

                    <div className="relative z-10 flex-1 flex items-center justify-center w-full overflow-hidden">
                      <span className="-rotate-90 whitespace-nowrap text-sm font-bold font-inter text-[#08080C] tracking-tight">
                        {card.title}
                      </span>
                    </div>

                    <span
                      className={`relative z-10 px-2.5 py-1 rounded-full text-[10px] font-poppins font-bold uppercase tracking-wider truncate max-w-full ${theme.pill}`}
                    >
                      {theme.tag}
                    </span>
                  </>
                )}
              </div>
            );
          })}
        </div>

        {/* Mobile & Tablet Stacked Cards */}
        <div className="lg:hidden grid grid-cols-1 md:grid-cols-2 gap-5">
          {cards.map((card, idx) => {
            const theme = ACCENT_THEMES[idx % ACCENT_THEMES.length];
            const num = String(idx + 1).padStart(2, "0");

            return (
              <div
                key={card.title}
                className={`rounded-2xl border ${theme.activeBg} ${theme.border} p-6 space-y-3`}
              >
                <div className="flex items-center gap-2.5">
                  <span
                    className={`px-2.5 py-1 rounded-full text-xs font-poppins font-bold ${theme.badge}`}
                  >
                    {num}
                  </span>
                  <span
                    className={`px-2.5 py-1 rounded-full text-[11px] font-poppins font-bold uppercase tracking-wider ${theme.pill}`}
                  >
                    {theme.tag}
                  </span>
                </div>
                <h3 className="text-lg font-bold font-inter text-[#08080C]">
                  {card.title}
                </h3>
                <p className="text-sm text-gray-700 font-poppins leading-relaxed">
                  {card.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
