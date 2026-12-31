"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  Layers,
  Workflow,
  Database,
  ShieldCheck,
  Sparkles,
  Gauge,
  CheckCircle2,
  Sliders,
  Code2,
  Info,
  type LucideIcon,
} from "lucide-react";

export type ServiceScopeVariant = "ledger" | "rows" | "bento" | "stack";
export type ServiceHeaderLayout = "default" | "split" | "split-reversed";

export interface ScopeCardItem {
  title: string;
  description: string;
  href?: string;
  linkText?: string;
}

export interface ServiceScopeCTA {
  text?: string;
  href?: string;
  target?: string;
  onClick?: () => void;
}

export interface ServiceScopeSectionProps {
  variant?: ServiceScopeVariant;
  id?: string;
  eyebrow: string;
  h2: string;
  intro: string;
  cards: ScopeCardItem[];
  scopeNote?: string;
  cta?: ServiceScopeCTA | boolean;
  ctaText?: string;
  ctaHref?: string;
  ctaVariant?: "blue" | "purple" | "dark";
  onCtaClick?: () => void;
  headerLayout?: ServiceHeaderLayout;
  centerHeader?: boolean;
  headerClassName?: string;
  titleClassName?: string;
  introClassName?: string;
  ctaClassName?: string;
}

const SCOPE_ICONS: LucideIcon[] = [
  Layers,
  Sliders,
  Code2,
  Database,
  Workflow,
  Gauge,
  ShieldCheck,
  Sparkles,
];

const AUTO_MS = 5000;

function getDockGridCols(count: number): string {
  if (count <= 3) return "grid-cols-1 sm:grid-cols-3";
  if (count === 4) return "grid-cols-1 sm:grid-cols-2 lg:grid-cols-4";
  if (count === 5) return "grid-cols-1 sm:grid-cols-2 lg:grid-cols-5";
  if (count === 6) return "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6";
  return "grid-cols-1 sm:grid-cols-2 lg:grid-cols-4";
}

function ScopeWorkspacePreview({
  card,
  index,
  total,
  Icon,
}: {
  card: ScopeCardItem;
  index: number;
  total: number;
  Icon: LucideIcon;
}) {
  const num = String(index + 1).padStart(2, "0");

  return (
    <div className="space-y-4">
      {/* Top Preview Status Bar */}
      <div className="flex items-center justify-between border-b border-gray-200 pb-3">
        <div className="flex items-center gap-2 text-xs font-poppins font-semibold text-[#08080C]">
          <Icon className="w-4 h-4 text-blue-600" />
          <span className="truncate">{card.title}</span>
        </div>
        <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-emerald-50 border border-emerald-200 text-[11px] font-poppins font-medium text-emerald-700 shrink-0">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
          Included in Scope
        </span>
      </div>

      {/* 3 Structured Execution Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        {[
          { label: "Deliverable", value: `Module ${num}`, accent: "text-blue-600" },
          { label: "Architecture", value: "Production-Ready", accent: "text-[#08080C]" },
          { label: "Quality Gate", value: "Verified", accent: "text-emerald-600" },
        ].map((stat, i) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.07, duration: 0.28 }}
            className="rounded-xl bg-white border border-gray-200/90 p-3.5 shadow-xs"
          >
            <p className="text-[11px] font-poppins text-gray-500">{stat.label}</p>
            <p className={`text-sm sm:text-base font-bold font-inter mt-1 ${stat.accent}`}>
              {stat.value}
            </p>
          </motion.div>
        ))}
      </div>

      {/* Execution Steps Preview */}
      <div className="space-y-2">
        {[
          { step: "Requirements & Architecture Alignment", state: "Scoped" },
          { step: "Implementation, Integration & Review", state: "Built" },
          { step: "Pre-Launch Validation & Handover", state: "Verified" },
        ].map((row, i) => (
          <motion.div
            key={row.step}
            initial={{ opacity: 0, x: 10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.12 + i * 0.07, duration: 0.28 }}
            className="flex items-center justify-between rounded-xl bg-white border border-gray-200/80 px-4 py-2.5 text-xs font-poppins shadow-xs"
          >
            <span className="flex items-center gap-2 text-[#08080C] font-medium">
              <CheckCircle2 className="w-3.5 h-3.5 text-blue-600 shrink-0" />
              {row.step}
            </span>
            <span className="px-2.5 py-0.5 rounded-full bg-blue-50 border border-blue-200 text-blue-700 text-[11px] font-medium shrink-0">
              {row.state}
            </span>
          </motion.div>
        ))}
      </div>

      {/* Bottom Progress Indicator */}
      <div className="pt-1 flex items-center justify-between text-[11px] font-poppins text-gray-500">
        <span>Capability {num} of {String(total).padStart(2, "0")}</span>
        <span className="text-blue-600 font-medium">End-to-End Delivery</span>
      </div>
    </div>
  );
}

export default function ServiceScopeSection({
  id = "service-scope",
  eyebrow,
  h2,
  intro,
  cards = [],
  scopeNote,
  cta,
  ctaText,
  ctaHref = "#plan-project",
  ctaVariant = "blue",
  onCtaClick,
  titleClassName = "",
  introClassName = "",
}: ServiceScopeSectionProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    if (isPaused || cards.length <= 1) return;
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % cards.length);
    }, AUTO_MS);
    return () => clearInterval(timer);
  }, [isPaused, cards.length]);

  const safeIndex = cards.length > 0 ? activeIndex % cards.length : 0;
  const activeCard = cards[safeIndex];
  const ActiveIcon = SCOPE_ICONS[safeIndex % SCOPE_ICONS.length];

  const resolvedCtaObj = typeof cta === "object" ? cta : undefined;
  const resolvedCtaText = resolvedCtaObj?.text || ctaText;
  const resolvedCtaHref = resolvedCtaObj?.href || ctaHref;
  const resolvedCtaClick = resolvedCtaObj?.onClick || onCtaClick;
  const hasCta = Boolean(resolvedCtaText && (resolvedCtaClick || resolvedCtaHref));

  const ctaBtnClass =
    ctaVariant === "purple"
      ? "bg-[#670EF7] hover:bg-[#5b0dd8] shadow-[#670EF7]/25"
      : ctaVariant === "dark"
      ? "bg-[#08080C] hover:bg-gray-900 shadow-gray-900/20"
      : "bg-blue-600 hover:bg-blue-500 shadow-blue-600/25";

  return (
    <section
      id={id}
      className="scroll-mt-24 relative py-20 md:py-28 bg-white text-[#08080C] border-t border-gray-200 overflow-hidden"
    >
      {/* Subtle Ambient Glows */}
      <div className="absolute top-12 left-1/4 w-[480px] h-[480px] bg-blue-100/50 rounded-full blur-[150px] pointer-events-none" />
      <div className="absolute bottom-12 right-1/4 w-[420px] h-[420px] bg-[#670EF7]/5 rounded-full blur-[150px] pointer-events-none" />

      <div
        className="relative z-10 w-full lg:max-w-[90%] mx-auto px-4 sm:px-6 lg:px-8"
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
      >
        {/* Centered Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-4xl mx-auto text-center flex flex-col items-center mb-12 md:mb-14"
        >
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-50 border border-blue-200 text-blue-600 text-xs font-poppins font-semibold uppercase tracking-wider mb-5">
            <span className="w-1.5 h-1.5 rounded-full bg-blue-600 animate-pulse" />
            <span>{eyebrow}</span>
          </div>

          <h2
            className={`text-3xl md:text-4xl lg:text-5xl font-bold font-inter text-[#08080C] tracking-tight leading-[1.15] mb-5 ${titleClassName}`}
          >
            {h2}
          </h2>

          <p
            className={`text-base md:text-lg text-gray-600 font-poppins leading-relaxed max-w-2xl mx-auto ${introClassName}`}
          >
            {intro}
          </p>
        </motion.div>

        {/* Interactive Animated App Shell Window */}
        {cards.length > 0 && (
          <div className="max-w-7xl mx-auto rounded-3xl bg-white border border-gray-200 shadow-[0_20px_70px_-20px_rgba(15,23,42,0.12)] overflow-hidden">
            {/* Top App Chrome Bar */}
            <div className="border-b border-gray-200 bg-gray-50/80 px-5 sm:px-6 py-3.5 flex items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <div className="flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-red-400" />
                  <span className="w-2.5 h-2.5 rounded-full bg-amber-400" />
                  <span className="w-2.5 h-2.5 rounded-full bg-emerald-400" />
                </div>
                <span className="hidden sm:inline-block text-xs font-poppins text-gray-500 pl-2 border-l border-gray-200 truncate max-w-xs">
                  {eyebrow}
                </span>
              </div>

              <div className="flex items-center gap-2">
                <span className="text-xs font-poppins text-gray-500 mr-1">
                  {String(safeIndex + 1).padStart(2, "0")} /{" "}
                  {String(cards.length).padStart(2, "0")}
                </span>
                <button
                  type="button"
                  onClick={() =>
                    setActiveIndex((prev) => (prev - 1 + cards.length) % cards.length)
                  }
                  aria-label="Previous scope item"
                  className="w-8 h-8 rounded-full bg-white hover:bg-gray-100 border border-gray-200 flex items-center justify-center text-gray-600 hover:text-[#08080C] transition-colors cursor-pointer"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() =>
                    setActiveIndex((prev) => (prev + 1) % cards.length)
                  }
                  aria-label="Next scope item"
                  className="w-8 h-8 rounded-full bg-white hover:bg-gray-100 border border-gray-200 flex items-center justify-center text-gray-600 hover:text-[#08080C] transition-colors cursor-pointer"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Full-Width Wrapped Interactive Dock */}
            <div className="border-b border-gray-200 bg-gray-50/40 px-4 sm:px-6 py-3">
              <div className={`grid ${getDockGridCols(cards.length)} gap-2`}>
                {cards.map((card, idx) => {
                  const Icon = SCOPE_ICONS[idx % SCOPE_ICONS.length];
                  const isSelected = idx === safeIndex;

                  return (
                    <button
                      key={`${card.title}-${idx}`}
                      type="button"
                      onClick={() => setActiveIndex(idx)}
                      className={`relative w-full inline-flex items-center justify-start gap-2.5 px-3.5 py-2.5 rounded-xl text-xs font-poppins font-medium text-left transition-colors cursor-pointer ${
                        isSelected
                          ? "text-white"
                          : "text-gray-600 hover:text-[#08080C] hover:bg-gray-100/80"
                      }`}
                    >
                      {isSelected && (
                        <motion.span
                          layoutId={`scopeDockPill-${id}`}
                          transition={{ type: "spring", stiffness: 380, damping: 32 }}
                          className="absolute inset-0 rounded-xl bg-blue-600 shadow-md shadow-blue-600/25"
                        />
                      )}
                      <Icon className="relative z-10 w-4 h-4 flex-shrink-0" />
                      <span className="relative z-10 leading-snug">
                        {card.title}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Animated Split Workspace Body */}
            <div className="p-6 sm:p-10 lg:p-12">
              <AnimatePresence mode="wait">
                {activeCard && (
                  <motion.div
                    key={`${activeCard.title}-${safeIndex}`}
                    initial={{ opacity: 0, y: 14 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -14 }}
                    transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                    className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center"
                  >
                    {/* Left: Narrative */}
                    <div className="lg:col-span-5 space-y-5">
                      <div className="flex items-center gap-3.5">
                        <div className="w-12 h-12 rounded-2xl bg-blue-50 border border-blue-200 flex items-center justify-center text-blue-600">
                          <ActiveIcon className="w-6 h-6" />
                        </div>
                        <span className="text-xs font-poppins font-semibold uppercase tracking-widest text-blue-600">
                          Scope {String(safeIndex + 1).padStart(2, "0")} /{" "}
                          {String(cards.length).padStart(2, "0")}
                        </span>
                      </div>

                      <h3 className="text-2xl sm:text-3xl font-bold font-inter text-[#08080C] tracking-tight">
                        {activeCard.title}
                      </h3>

                      <p className="text-sm sm:text-base text-gray-600 font-poppins leading-relaxed">
                        {activeCard.description}
                      </p>

                      {activeCard.href && activeCard.linkText && (
                        <div className="pt-2">
                          <Link
                            href={activeCard.href}
                            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-blue-50 hover:bg-blue-600 border border-blue-200 hover:border-blue-600 text-blue-700 hover:text-white font-poppins font-semibold text-xs sm:text-sm transition-all duration-200 group"
                          >
                            <span>{activeCard.linkText}</span>
                            <ArrowUpRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                          </Link>
                        </div>
                      )}
                    </div>

                    {/* Right: Live Animated Scope Canvas */}
                    <div className="lg:col-span-7 rounded-2xl bg-[#F8FAFC] border border-gray-200/90 p-5 sm:p-6">
                      <ScopeWorkspacePreview
                        card={activeCard}
                        index={safeIndex}
                        total={cards.length}
                        Icon={ActiveIcon}
                      />
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Bottom Scope Note / CTA Bar (if provided) */}
            {(scopeNote || hasCta) && (
              <div className="border-t border-gray-200 bg-gray-50/70 px-6 sm:px-10 py-5 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-4">
                {scopeNote && (
                  <div className="flex items-start sm:items-center gap-2.5 text-xs sm:text-sm text-gray-600 font-poppins max-w-3xl">
                    <Info className="w-4 h-4 text-blue-600 flex-shrink-0 mt-0.5 sm:mt-0" />
                    <span>{scopeNote}</span>
                  </div>
                )}

                {hasCta && (
                  resolvedCtaClick ? (
                    <button
                      type="button"
                      onClick={resolvedCtaClick}
                      className={`inline-flex items-center justify-center gap-2 px-7 py-3 rounded-full text-white font-poppins font-semibold text-sm shadow-lg transition-all duration-200 cursor-pointer flex-shrink-0 ${ctaBtnClass}`}
                    >
                      <span>{resolvedCtaText}</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  ) : (
                    <Link
                      href={resolvedCtaHref || "#plan-project"}
                      className={`inline-flex items-center justify-center gap-2 px-7 py-3 rounded-full text-white font-poppins font-semibold text-sm shadow-lg transition-all duration-200 flex-shrink-0 ${ctaBtnClass}`}
                    >
                      <span>{resolvedCtaText}</span>
                      <ArrowRight className="w-4 h-4" />
                    </Link>
                  )
                )}
              </div>
            )}

            {/* Bottom Auto-Progress Bar */}
            {!isPaused && cards.length > 1 && (
              <div className="h-[2px] w-full bg-gray-100">
                <motion.div
                  key={`progress-${safeIndex}`}
                  initial={{ width: "0%" }}
                  animate={{ width: "100%" }}
                  transition={{ duration: AUTO_MS / 1000, ease: "linear" }}
                  className="h-full bg-gradient-to-r from-blue-600 to-[#670EF7]"
                />
              </div>
            )}
          </div>
        )}
      </div>
    </section>
  );
}
