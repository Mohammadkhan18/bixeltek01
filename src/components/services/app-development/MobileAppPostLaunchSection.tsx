"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowRight,
  Wrench,
  Activity,
  GitBranch,
  UploadCloud,
  TrendingUp,
  ShieldCheck,
  CheckCircle2,
  Sparkles,
  Wifi,
  BatteryCharging,
  type LucideIcon,
} from "lucide-react";
import type { PostLaunchItem } from "@/components/services/common/ServicePostLaunchSection";

export interface MobileAppPostLaunchSectionProps {
  id?: string;
  eyebrow: string;
  h2: string;
  intro?: string;
  items: PostLaunchItem[];
  ctaText?: string;
  ctaHref?: string;
}

const POST_LAUNCH_ICONS: LucideIcon[] = [
  Wrench,
  Activity,
  GitBranch,
  UploadCloud,
  TrendingUp,
  ShieldCheck,
];

interface StagePreviewConfig {
  badge: string;
  metricLabel: string;
  metricValue: string;
  metricDelta: string;
  bars: { label: string; value: string; percent: number }[];
  footerNote: string;
}

const STAGE_PREVIEWS: StagePreviewConfig[] = [
  {
    badge: "Stability Monitor",
    metricLabel: "Crash-Free Sessions",
    metricValue: "99.94%",
    metricDelta: "+0.4% this release",
    bars: [
      { label: "iOS Production", value: "99.96%", percent: 96 },
      { label: "Android Production", value: "99.91%", percent: 93 },
      { label: "Hotfix SLA", value: "Resolved < 4h", percent: 88 },
    ],
    footerNote: "Automated crash triage & regression checks active",
  },
  {
    badge: "Telemetry & Speed",
    metricLabel: "Cold Start Time",
    metricValue: "0.82s",
    metricDelta: "-340ms vs v1.0",
    bars: [
      { label: "Frame Stability", value: "60 FPS", percent: 95 },
      { label: "API P95 Latency", value: "48 ms", percent: 90 },
      { label: "Memory Footprint", value: "Optimal", percent: 84 },
    ],
    footerNote: "Real-device performance traces across OS versions",
  },
  {
    badge: "Sprint Iteration",
    metricLabel: "Release Cadence",
    metricValue: "Bi-Weekly",
    metricDelta: "User-feedback driven",
    bars: [
      { label: "User Requests Triaged", value: "100%", percent: 94 },
      { label: "Feature Rollout", value: "Staged 25% -> 100%", percent: 82 },
      { label: "QA Verification", value: "Passed", percent: 98 },
    ],
    footerNote: "Prioritized roadmap shaped by real usage patterns",
  },
  {
    badge: "Store Compliance",
    metricLabel: "Store Release Status",
    metricValue: "Live v2.4",
    metricDelta: "iOS & Android synced",
    bars: [
      { label: "Apple App Store", value: "Approved", percent: 100 },
      { label: "Google Play Store", value: "100% Rollout", percent: 100 },
      { label: "SDK Target Level", value: "Up to Date", percent: 95 },
    ],
    footerNote: "Metadata, screenshots & review guidelines managed",
  },
  {
    badge: "Retention & Growth",
    metricLabel: "Onboarding Completion",
    metricValue: "+28%",
    metricDelta: "Post-launch uplift",
    bars: [
      { label: "Day-7 Retention", value: "Improved", percent: 86 },
      { label: "Core Flow Drop-off", value: "-19%", percent: 78 },
      { label: "Push Re-engagement", value: "Active", percent: 89 },
    ],
    footerNote: "Funnel refinements based on live customer journeys",
  },
  {
    badge: "Security & OS Sync",
    metricLabel: "Platform Readiness",
    metricValue: "Verified",
    metricDelta: "Zero critical CVEs",
    bars: [
      { label: "OS Compatibility", value: "Latest iOS / Android", percent: 97 },
      { label: "Dependency Patches", value: "Automated", percent: 92 },
      { label: "API & Auth Hardening", value: "TLS 1.3", percent: 96 },
    ],
    footerNote: "Continuous dependency, SDK & security patching",
  },
];

const AUTO_ADVANCE_MS = 4500;

export default function MobileAppPostLaunchSection({
  id = "post-launch",
  eyebrow,
  h2,
  intro,
  items = [],
  ctaText = "Discuss My App",
  ctaHref = "#plan-project",
}: MobileAppPostLaunchSectionProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    if (isPaused || items.length <= 1) return;
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % items.length);
    }, AUTO_ADVANCE_MS);
    return () => clearInterval(timer);
  }, [isPaused, items.length]);

  const safeIndex = items.length > 0 ? activeIndex % items.length : 0;
  const activePreview = STAGE_PREVIEWS[safeIndex % STAGE_PREVIEWS.length];
  const ActiveIcon = POST_LAUNCH_ICONS[safeIndex % POST_LAUNCH_ICONS.length];

  return (
    <section
      id={id}
      className="scroll-mt-24 relative py-20 md:py-28 bg-[#08080C] text-white border-t border-white/10 overflow-hidden"
    >
      {/* Ambient Background Glows */}
      <div className="absolute top-16 -left-32 w-[460px] h-[460px] bg-blue-600/12 rounded-full blur-[150px] pointer-events-none" />
      <div className="absolute bottom-10 -right-24 w-[420px] h-[420px] bg-[#670EF7]/12 rounded-full blur-[150px] pointer-events-none" />

      <div className="relative z-10 w-full lg:max-w-[90%] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-5xl mx-auto text-center flex flex-col items-center mb-14 md:mb-16"
        >
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-500/10 border border-blue-500/25 text-blue-400 text-xs font-poppins font-semibold uppercase tracking-wider mb-5">
            <span className="w-1.5 h-1.5 rounded-full bg-blue-400 animate-pulse" />
            <span>{eyebrow}</span>
          </div>

          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold font-inter text-white tracking-tight leading-[1.15] mb-5">
            {h2}
          </h2>

          {intro && (
            <p className="text-base md:text-lg text-gray-300 font-poppins leading-relaxed max-w-3xl mx-auto">
              {intro}
            </p>
          )}
        </motion.div>

        {/* Interactive Split: Animated Mobile Telemetry Device (Left) + Interactive Timeline Stepper (Right) */}
        <div
          className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center"
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
        >
          {/* Left: Animated Mobile Device Showcase */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5 flex flex-col items-center"
          >
            <div className="relative w-full max-w-[360px] rounded-[2.5rem] p-3 bg-gradient-to-b from-white/15 via-white/5 to-white/10 border border-white/15 shadow-[0_24px_80px_-15px_rgba(37,99,235,0.28)]">
              {/* Inner Phone Screen */}
              <div className="relative rounded-[2rem] bg-[#0D1018] border border-white/10 overflow-hidden p-5 min-h-[450px] flex flex-col justify-between">
                {/* Top Status Bar & Dynamic Island */}
                <div>
                  <div className="flex items-center justify-between text-[11px] font-poppins text-gray-400 mb-5">
                    <span className="font-semibold text-gray-300">9:41</span>
                    <div className="w-24 h-5 rounded-full bg-black border border-white/10 flex items-center justify-center gap-1.5">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                      <span className="text-[9px] text-gray-400 uppercase tracking-wider">
                        Live Ops
                      </span>
                    </div>
                    <div className="flex items-center gap-1.5 text-gray-300">
                      <Wifi className="w-3.5 h-3.5" />
                      <BatteryCharging className="w-3.5 h-3.5" />
                    </div>
                  </div>

                  {/* Animated Screen Content per Active Stage */}
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={safeIndex}
                      initial={{ opacity: 0, y: 14, scale: 0.98 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: -14, scale: 0.98 }}
                      transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
                    >
                      {/* Stage Badge */}
                      <div className="flex items-center justify-between gap-2 mb-4">
                        <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-blue-500/15 border border-blue-500/30 text-blue-300 text-[11px] font-poppins font-medium">
                          <ActiveIcon className="w-3.5 h-3.5" />
                          <span>{activePreview.badge}</span>
                        </span>
                        <span className="text-[11px] font-poppins font-semibold text-gray-500">
                          0{safeIndex + 1} / 0{items.length}
                        </span>
                      </div>

                      {/* Primary Metric Card */}
                      <div className="rounded-2xl bg-gradient-to-br from-blue-600/20 via-[#670EF7]/10 to-transparent border border-blue-500/25 p-4 mb-4">
                        <p className="text-[11px] font-poppins uppercase tracking-wider text-gray-400 mb-1">
                          {activePreview.metricLabel}
                        </p>
                        <div className="flex items-baseline justify-between gap-2">
                          <span className="text-3xl font-bold font-inter text-white tracking-tight">
                            {activePreview.metricValue}
                          </span>
                          <span className="text-xs font-poppins font-medium text-emerald-400">
                            {activePreview.metricDelta}
                          </span>
                        </div>
                      </div>

                      {/* Animated Telemetry Bars */}
                      <div className="space-y-3 mb-4">
                        {activePreview.bars.map((bar, barIdx) => (
                          <div
                            key={bar.label}
                            className="rounded-xl bg-white/[0.03] border border-white/5 p-3"
                          >
                            <div className="flex items-center justify-between text-xs font-poppins mb-2">
                              <span className="text-gray-300">{bar.label}</span>
                              <span className="text-blue-300 font-semibold">
                                {bar.value}
                              </span>
                            </div>
                            <div className="h-1.5 w-full rounded-full bg-white/10 overflow-hidden">
                              <motion.div
                                initial={{ width: 0 }}
                                animate={{ width: `${bar.percent}%` }}
                                transition={{
                                  duration: 0.65,
                                  delay: barIdx * 0.08,
                                  ease: [0.22, 1, 0.36, 1],
                                }}
                                className="h-full rounded-full bg-gradient-to-r from-blue-500 to-[#670EF7]"
                              />
                            </div>
                          </div>
                        ))}
                      </div>
                    </motion.div>
                  </AnimatePresence>
                </div>

                {/* Bottom Device Footer & CTA */}
                <div className="pt-3 border-t border-white/10">
                  <div className="flex items-center gap-2 text-[11px] font-poppins text-gray-400 mb-3">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 flex-shrink-0" />
                    <span className="truncate">{activePreview.footerNote}</span>
                  </div>

                  {ctaText && (
                    <Link
                      href={ctaHref}
                      className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-poppins font-semibold text-xs transition-all duration-200 group shadow-lg shadow-blue-600/25"
                    >
                      <span>{ctaText}</span>
                      <ArrowRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-1" />
                    </Link>
                  )}
                </div>
              </div>
            </div>

            {/* Subtle Phase Dots */}
            <div className="flex items-center gap-2 mt-5">
              {items.map((item, idx) => (
                <button
                  key={item.title}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  aria-label={`View ${item.title}`}
                  className={`h-1.5 rounded-full transition-all duration-300 ${
                    idx === safeIndex
                      ? "w-7 bg-blue-500"
                      : "w-1.5 bg-white/20 hover:bg-white/40"
                  }`}
                />
              ))}
            </div>
          </motion.div>

          {/* Right: Interactive Animated Timeline / Accordion */}
          <div className="lg:col-span-7 space-y-3">
            {items.map((item, index) => {
              const IconComponent =
                POST_LAUNCH_ICONS[index % POST_LAUNCH_ICONS.length];
              const isActive = index === safeIndex;
              const stepNumber = String(index + 1).padStart(2, "0");

              return (
                <motion.button
                  key={item.title}
                  type="button"
                  onClick={() => setActiveIndex(index)}
                  onMouseEnter={() => setActiveIndex(index)}
                  initial={{ opacity: 0, x: 16 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{
                    duration: 0.4,
                    delay: index * 0.05,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className={`relative w-full text-left rounded-2xl p-5 md:p-6 transition-all duration-300 overflow-hidden border ${
                    isActive
                      ? "bg-white/[0.06] border-blue-500/50 shadow-lg shadow-blue-950/30"
                      : "bg-white/[0.02] border-white/10 hover:bg-white/[0.04] hover:border-white/20"
                  }`}
                >
                  {/* Animated Active Left Indicator */}
                  {isActive && (
                    <motion.div
                      layoutId="activePostLaunchBar"
                      transition={{ type: "spring", stiffness: 380, damping: 32 }}
                      className="absolute left-0 top-3 bottom-3 w-1 rounded-r-full bg-gradient-to-b from-blue-400 to-[#670EF7]"
                    />
                  )}

                  <div className="flex items-start gap-4">
                    <div
                      className={`w-11 h-11 rounded-xl flex items-center justify-center flex-shrink-0 transition-all duration-300 border ${
                        isActive
                          ? "bg-blue-600 text-white border-blue-400 shadow-md shadow-blue-600/30"
                          : "bg-white/[0.04] text-gray-400 border-white/10"
                      }`}
                    >
                      <IconComponent className="w-5 h-5" />
                    </div>

                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between gap-3">
                        <h3
                          className={`text-base md:text-lg font-semibold font-inter transition-colors ${
                            isActive ? "text-white" : "text-gray-200"
                          }`}
                        >
                          {item.title}
                        </h3>

                        <div className="flex items-center gap-2 flex-shrink-0">
                          {isActive && (
                            <span className="hidden sm:inline-flex items-center gap-1 text-[11px] font-poppins font-medium text-blue-400">
                              <Sparkles className="w-3 h-3" />
                              Active
                            </span>
                          )}
                          <span
                            className={`text-xs font-poppins font-semibold tracking-wider ${
                              isActive ? "text-blue-400" : "text-gray-500"
                            }`}
                          >
                            {stepNumber}
                          </span>
                        </div>
                      </div>

                      <AnimatePresence initial={false}>
                        {isActive && (
                          <motion.div
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: "auto" }}
                            exit={{ opacity: 0, height: 0 }}
                            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                            className="overflow-hidden"
                          >
                            <p className="pt-2.5 text-sm md:text-[15px] text-gray-300 font-poppins leading-relaxed">
                              {item.description}
                            </p>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  </div>

                  {/* Auto-advance progress bar on active item */}
                  {isActive && !isPaused && (
                    <motion.div
                      key={`progress-${safeIndex}`}
                      initial={{ width: "0%" }}
                      animate={{ width: "100%" }}
                      transition={{ duration: AUTO_ADVANCE_MS / 1000, ease: "linear" }}
                      className="absolute bottom-0 left-0 h-[2px] bg-gradient-to-r from-blue-500 to-[#670EF7]"
                    />
                  )}
                </motion.button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
