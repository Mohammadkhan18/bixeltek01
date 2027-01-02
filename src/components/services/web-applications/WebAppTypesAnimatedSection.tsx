"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowRight,
  BarChart3,
  CheckCircle2,
  FileSearch,
  GitBranch,
  Layers,
  Pause,
  Play,
  ShieldCheck,
  Users,
  Webhook,
  type LucideIcon,
} from "lucide-react";
import Eyebrow from "@/components/pillar/Eyebrow";
export interface WebAppScopeItem {
  title: string;
  description: string;
  href?: string;
  linkText?: string;
}

export interface WebAppTypesAnimatedSectionProps {
  id?: string;
  eyebrow: string;
  h2: string;
  intro: string;
  cards: WebAppScopeItem[];
  ctaText?: string;
  ctaHref?: string;
}

const APP_TYPE_META: {
  icon: LucideIcon;
  tag: string;
  accent: string;
  glow: string;
}[] = [
  {
    icon: ShieldCheck,
    tag: "Role-Based Workspace",
    accent: "from-[#1B3BD9] to-[#3B82F6]",
    glow: "rgba(59, 130, 246, 0.28)",
  },
  {
    icon: Users,
    tag: "External Access",
    accent: "from-[#670EF7] to-[#A855F7]",
    glow: "rgba(168, 85, 247, 0.28)",
  },
  {
    icon: GitBranch,
    tag: "Automated Handoffs",
    accent: "from-[#0EA5E9] to-[#1B3BD9]",
    glow: "rgba(14, 165, 233, 0.28)",
  },
  {
    icon: BarChart3,
    tag: "Live Telemetry",
    accent: "from-[#10B981] to-[#3B82F6]",
    glow: "rgba(16, 185, 129, 0.26)",
  },
  {
    icon: FileSearch,
    tag: "Searchable Records",
    accent: "from-[#8B5CF6] to-[#EC4899]",
    glow: "rgba(236, 72, 153, 0.25)",
  },
  {
    icon: Webhook,
    tag: "Two-Way Sync",
    accent: "from-[#1B3BD9] to-[#670EF7]",
    glow: "rgba(103, 14, 247, 0.30)",
  },
];

const AUTO_CYCLE_MS = 5200;

function AnimatedBlueprintPreview({ index }: { index: number }) {
  switch (index % 6) {
    case 0:
      // Internal Business Portals: Role chips + animated task rows
      return (
        <div className="space-y-3">
          <div className="flex flex-wrap items-center gap-2">
            {["Ops Admin", "Finance Lead", "Field Staff"].map((role, i) => (
              <motion.span
                key={role}
                initial={{ opacity: 0, scale: 0.85 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: i * 0.1, duration: 0.35 }}
                className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[11px] font-poppins ${
                  i === 0
                    ? "border-blue-400/40 bg-blue-500/20 text-blue-200"
                    : "border-white/10 bg-white/5 text-slate-300"
                }`}
              >
                <span className="h-1.5 w-1.5 rounded-full bg-current" />
                {role}
              </motion.span>
            ))}
          </div>
          <div className="space-y-2">
            {[
              { label: "Vendor Onboarding Queue", status: "Active", pct: "84%" },
              { label: "Dispatch & Inventory Log", status: "Synced", pct: "100%" },
              { label: "Shift Handover Records", status: "Review", pct: "62%" },
            ].map((row, i) => (
              <motion.div
                key={row.label}
                initial={{ opacity: 0, x: -14 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.15 + i * 0.12, duration: 0.4 }}
                className="flex items-center justify-between rounded-xl border border-white/10 bg-white/[0.04] px-3.5 py-2.5"
              >
                <div className="flex items-center gap-2.5">
                  <span className="h-2 w-2 rounded-full bg-blue-400 animate-pulse" />
                  <span className="text-xs font-medium text-slate-200 font-poppins">
                    {row.label}
                  </span>
                </div>
                <span className="rounded-md bg-blue-500/15 px-2 py-0.5 text-[10px] font-semibold text-blue-300">
                  {row.status} · {row.pct}
                </span>
              </motion.div>
            ))}
          </div>
        </div>
      );

    case 1:
      // Customer & Partner Portals: Request journey with traveling pulse
      return (
        <div className="space-y-4">
          <div className="flex items-center justify-between text-[11px] font-poppins text-slate-400">
            <span>Client Request #4821</span>
            <span className="text-purple-300">Live Account Portal</span>
          </div>
          <div className="relative flex items-center justify-between pt-2 pb-1">
            <div className="absolute left-4 right-4 top-1/2 h-0.5 -translate-y-1/2 bg-white/10" />
            <motion.div
              className="absolute left-4 top-1/2 h-0.5 -translate-y-1/2 bg-gradient-to-r from-[#670EF7] to-[#A855F7]"
              initial={{ width: "0%" }}
              animate={{ width: "86%" }}
              transition={{ duration: 1.2, ease: "easeOut" }}
            />
            {["Submitted", "In Review", "Approved"].map((step, i) => (
              <motion.div
                key={step}
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ delay: i * 0.22 }}
                className="relative z-10 flex flex-col items-center gap-1.5"
              >
                <div className="flex h-8 w-8 items-center justify-center rounded-full border border-purple-400/50 bg-[#151226] text-purple-300 shadow-[0_0_16px_rgba(168,85,247,0.35)]">
                  <CheckCircle2 className="h-4 w-4" />
                </div>
                <span className="text-[11px] font-medium text-slate-200 font-poppins">
                  {step}
                </span>
              </motion.div>
            ))}
          </div>
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.55 }}
            className="rounded-xl border border-purple-400/20 bg-purple-500/10 px-3.5 py-2.5 text-xs text-purple-200 font-poppins"
          >
            Documents, invoices &amp; status updates available in one self-serve view.
          </motion.div>
        </div>
      );

    case 2:
      // Workflow & Operations Tools: Sequential approval nodes
      return (
        <div className="space-y-2.5">
          {[
            { stage: "01. Structured Intake Form", state: "Validated" },
            { stage: "02. Manager Approval Gate", state: "Signed Off" },
            { stage: "03. Automated Task Dispatch", state: "Triggered" },
          ].map((item, i) => (
            <motion.div
              key={item.stage}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.16, duration: 0.35 }}
              className="flex items-center justify-between rounded-xl border border-white/10 bg-white/[0.04] px-3.5 py-2.5"
            >
              <span className="text-xs font-medium text-slate-200 font-poppins">
                {item.stage}
              </span>
              <motion.span
                animate={{ opacity: [0.65, 1, 0.65] }}
                transition={{
                  repeat: Infinity,
                  duration: 2.2,
                  delay: i * 0.4,
                }}
                className="inline-flex items-center gap-1 rounded-full bg-sky-500/15 px-2.5 py-0.5 text-[10px] font-semibold text-sky-300"
              >
                <CheckCircle2 className="h-3 w-3" />
                {item.state}
              </motion.span>
            </motion.div>
          ))}
        </div>
      );

    case 3:
      // Dashboards & Business Intelligence: Animated bar chart
      return (
        <div className="space-y-3">
          <div className="flex items-center justify-between text-xs font-poppins">
            <span className="text-slate-300">Operational Throughput</span>
            <span className="font-semibold text-emerald-400">+28.4% MoM</span>
          </div>
          <div className="flex h-28 items-end gap-2.5 rounded-xl border border-white/10 bg-white/[0.03] px-4 pb-3 pt-5">
            {[42, 64, 55, 78, 70, 92, 86].map((height, i) => (
              <div key={i} className="flex flex-1 flex-col items-center gap-1 h-full justify-end">
                <motion.div
                  initial={{ height: 0 }}
                  animate={{ height: `${height}%` }}
                  transition={{
                    delay: i * 0.08,
                    duration: 0.65,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="w-full rounded-t-md bg-gradient-to-t from-[#1B3BD9] via-[#3B82F6] to-[#34D399]"
                />
              </div>
            ))}
          </div>
        </div>
      );

    case 4:
      // Reporting & Analytics Interfaces: Filter chips + cascading rows
      return (
        <div className="space-y-3">
          <div className="flex flex-wrap gap-1.5">
            {["Region: KSA", "Status: Cleared", "Q4 Export"].map((chip, i) => (
              <motion.span
                key={chip}
                initial={{ opacity: 0, x: -8 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.1 }}
                className="rounded-md border border-pink-400/30 bg-pink-500/15 px-2.5 py-1 text-[11px] font-medium text-pink-200 font-poppins"
              >
                {chip}
              </motion.span>
            ))}
          </div>
          <div className="space-y-1.5 rounded-xl border border-white/10 bg-white/[0.03] p-3">
            {[
              { id: "REC-904", metric: "99.2% SLA", tag: "Exported" },
              { id: "REC-905", metric: "14ms Query", tag: "Filtered" },
              { id: "REC-906", metric: "Role Scoped", tag: "Audited" },
            ].map((row, i) => (
              <motion.div
                key={row.id}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.18 + i * 0.12 }}
                className="flex items-center justify-between border-b border-white/5 pb-1.5 last:border-none last:pb-0 text-xs font-poppins"
              >
                <span className="text-slate-300 font-mono">{row.id}</span>
                <span className="text-slate-400">{row.metric}</span>
                <span className="text-pink-300 font-medium">{row.tag}</span>
              </motion.div>
            ))}
          </div>
        </div>
      );

    default:
      // API-Connected Applications: Bidirectional sync nodes
      return (
        <div className="space-y-3">
          <div className="flex items-center justify-between gap-2 rounded-xl border border-white/10 bg-white/[0.03] px-4 py-5">
            {["Web App", "API Layer", "ERP / CRM"].map((node, i) => (
              <React.Fragment key={node}>
                <motion.div
                  initial={{ scale: 0.88, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ delay: i * 0.14 }}
                  className="flex flex-col items-center gap-1.5 rounded-xl border border-indigo-400/35 bg-indigo-500/15 px-3 py-2.5 text-center"
                >
                  <Layers className="h-4 w-4 text-indigo-300" />
                  <span className="text-[11px] font-semibold text-white font-poppins">
                    {node}
                  </span>
                </motion.div>
                {i < 2 && (
                  <div className="relative h-0.5 flex-1 bg-white/15 overflow-hidden">
                    <motion.div
                      animate={{ x: ["-100%", "200%"] }}
                      transition={{
                        repeat: Infinity,
                        duration: 1.6,
                        ease: "linear",
                        delay: i * 0.4,
                      }}
                      className="h-full w-1/2 bg-gradient-to-r from-transparent via-indigo-400 to-transparent"
                    />
                  </div>
                )}
              </React.Fragment>
            ))}
          </div>
          <p className="text-center text-[11px] text-slate-400 font-poppins">
            Schema validation, rate-limit handling &amp; idempotent retries built in.
          </p>
        </div>
      );
  }
}

export default function WebAppTypesAnimatedSection({
  id = "web-app-scope",
  eyebrow,
  h2,
  intro,
  cards,
  ctaText = "Discuss Your Web App",
  ctaHref = "#final-cta",
}: WebAppTypesAnimatedSectionProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    if (isPaused || cards.length <= 1) return;
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % cards.length);
    }, AUTO_CYCLE_MS);
    return () => clearInterval(timer);
  }, [isPaused, cards.length]);

  const activeCard = cards[activeIndex] ?? cards[0];
  const meta = APP_TYPE_META[activeIndex % APP_TYPE_META.length];
  const ActiveIcon = meta.icon;

  return (
    <section
      id={id}
      className="scroll-mt-24 relative overflow-hidden border-t border-gray-800/80 bg-[#08080C] py-20 text-white md:py-28"
    >
      {/* Subtle Architectural Grid & Ambient Glows */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.06]"
        style={{
          backgroundImage:
            "linear-gradient(to right, #ffffff 1px, transparent 1px), linear-gradient(to bottom, #ffffff 1px, transparent 1px)",
          backgroundSize: "52px 52px",
        }}
      />
      <motion.div
        aria-hidden="true"
        animate={{ backgroundColor: meta.glow }}
        transition={{ duration: 0.7 }}
        className="pointer-events-none absolute right-1/4 top-1/3 h-96 w-96 rounded-full blur-[150px]"
      />

      <div className="relative z-10 mx-auto w-full px-4 sm:px-6 lg:max-w-[90%] lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mx-auto max-w-3xl text-center"
        >
          <Eyebrow dark accentTone="violet">
            {eyebrow}
          </Eyebrow>
          <h2 className="mt-4 font-inter text-3xl font-bold leading-[1.15] tracking-tight text-white sm:text-4xl lg:text-5xl">
            {h2}
          </h2>
          <p className="mt-4 font-poppins text-base leading-relaxed text-slate-300 md:text-lg">
            {intro}
          </p>
        </motion.div>

        {/* Interactive Kinetic Split Stage */}
        <div
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
          className="mx-auto mt-14 grid max-w-6xl grid-cols-1 gap-8 lg:grid-cols-12 lg:items-stretch"
        >
          {/* Left Rail: Interactive Selector List */}
          <div className="flex flex-col justify-between gap-2.5 lg:col-span-5">
            {cards.map((card, idx) => {
              const isActive = idx === activeIndex;
              const itemMeta = APP_TYPE_META[idx % APP_TYPE_META.length];
              const ItemIcon = itemMeta.icon;
              const num = String(idx + 1).padStart(2, "0");

              return (
                <button
                  key={card.title}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  className="group relative flex w-full items-center gap-4 rounded-2xl px-4 py-3.5 text-left transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
                >
                  {isActive && (
                    <motion.div
                      layoutId="webAppScopeActiveBg"
                      transition={{ type: "spring", stiffness: 360, damping: 32 }}
                      className="absolute inset-0 rounded-2xl border border-blue-500/40 bg-gradient-to-r from-[#1B3BD9]/25 via-[#670EF7]/15 to-transparent shadow-[0_0_28px_rgba(27,59,217,0.22)]"
                    />
                  )}
                  {!isActive && (
                    <div className="absolute inset-0 rounded-2xl border border-white/5 bg-white/[0.02] group-hover:border-white/15 group-hover:bg-white/[0.04] transition-colors" />
                  )}

                  <div
                    className={`relative z-10 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border transition-colors ${
                      isActive
                        ? "border-blue-400/50 bg-[#1B3BD9]/30 text-white"
                        : "border-white/10 bg-white/5 text-slate-400 group-hover:text-slate-200"
                    }`}
                  >
                    <ItemIcon className="h-4.5 w-4.5" aria-hidden="true" />
                  </div>

                  <div className="relative z-10 min-w-0 flex-1">
                    <div className="flex items-center gap-2">
                      <span
                        className={`font-mono text-[11px] font-semibold ${
                          isActive ? "text-blue-400" : "text-slate-500"
                        }`}
                      >
                        {num}
                      </span>
                      <span
                        className={`truncate font-inter text-sm font-semibold sm:text-base ${
                          isActive ? "text-white" : "text-slate-300 group-hover:text-white"
                        }`}
                      >
                        {card.title}
                      </span>
                    </div>
                    {isActive && !isPaused && (
                      <div className="mt-2 h-0.5 w-full overflow-hidden rounded-full bg-white/10">
                        <motion.div
                          key={`progress-${activeIndex}`}
                          initial={{ width: "0%" }}
                          animate={{ width: "100%" }}
                          transition={{
                            duration: AUTO_CYCLE_MS / 1000,
                            ease: "linear",
                          }}
                          className={`h-full bg-gradient-to-r ${itemMeta.accent}`}
                        />
                      </div>
                    )}
                  </div>
                </button>
              );
            })}
          </div>

          {/* Right Stage: Animated Blueprint Canvas */}
          <div className="relative flex flex-col justify-between overflow-hidden rounded-3xl border border-white/10 bg-[#0E0E16]/90 p-6 sm:p-8 lg:col-span-7 backdrop-blur-xl shadow-2xl">
            {/* Top Window Bar */}
            <div className="flex items-center justify-between border-b border-white/10 pb-4">
              <div className="flex items-center gap-2">
                <span className="h-2.5 w-2.5 rounded-full bg-rose-500/80" />
                <span className="h-2.5 w-2.5 rounded-full bg-amber-400/80" />
                <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/80" />
                <span className="ml-2 font-mono text-xs text-slate-400">
                  architecture://module-{String(activeIndex + 1).padStart(2, "0")}
                </span>
              </div>

              <button
                type="button"
                onClick={() => setIsPaused((p) => !p)}
                aria-label={isPaused ? "Resume auto-play" : "Pause auto-play"}
                className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/5 px-3 py-1 text-[11px] font-poppins text-slate-300 hover:bg-white/10 transition-colors"
              >
                {isPaused ? (
                  <>
                    <Play className="h-3 w-3" />
                    <span>Paused</span>
                  </>
                ) : (
                  <>
                    <Pause className="h-3 w-3" />
                    <span>Live</span>
                  </>
                )}
              </button>
            </div>

            {/* Animated Content Body */}
            <AnimatePresence mode="wait">
              <motion.div
                key={activeCard.title}
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.32, ease: "easeOut" }}
                className="my-6 space-y-6"
              >
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-indigo-400/30 bg-indigo-500/15 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-indigo-200 font-poppins">
                      {meta.tag}
                    </span>
                    <h3 className="mt-3 font-inter text-2xl font-bold text-white sm:text-3xl">
                      {activeCard.title}
                    </h3>
                  </div>
                  <div className="hidden sm:flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-white/15 bg-white/5 text-indigo-200">
                    <ActiveIcon className="h-6 w-6" aria-hidden="true" />
                  </div>
                </div>

                {/* Live Animated UI Preview */}
                <div className="rounded-2xl border border-white/10 bg-[#08080C]/80 p-4 sm:p-5">
                  <AnimatedBlueprintPreview index={activeIndex} />
                </div>

                <p className="font-poppins text-sm leading-relaxed text-slate-300 sm:text-base">
                  {activeCard.description}
                </p>
              </motion.div>
            </AnimatePresence>

            {/* Bottom Stage Footer */}
            <div className="flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-5">
              <div className="flex items-center gap-2">
                {cards.map((c, idx) => (
                  <button
                    key={c.title}
                    type="button"
                    aria-label={`Select ${c.title}`}
                    onClick={() => setActiveIndex(idx)}
                    className={`h-2 rounded-full transition-all ${
                      idx === activeIndex
                        ? "w-7 bg-blue-500"
                        : "w-2 bg-white/20 hover:bg-white/40"
                    }`}
                  />
                ))}
              </div>

              <Link
                href={ctaHref}
                className="inline-flex items-center gap-2 rounded-xl border border-[#3B82F6]/40 bg-[#1B3BD9] px-5 py-2.5 font-inter text-sm font-semibold text-white shadow-[0_0_24px_rgba(27,59,217,0.4)] transition-all hover:bg-[#1530b8]"
              >
                <span>{ctaText}</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
