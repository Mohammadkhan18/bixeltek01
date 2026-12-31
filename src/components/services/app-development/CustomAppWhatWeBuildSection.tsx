"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  Users,
  Kanban,
  Database,
  BarChart3,
  Workflow,
  PlugZap,
  CheckCircle2,
  Lock,
  ShieldCheck,
  Activity,
} from "lucide-react";

export interface WhatWeBuildCard {
  title: string;
  description: string;
  href?: string;
  linkText?: string;
}

export interface CustomAppWhatWeBuildSectionProps {
  id?: string;
  eyebrow: string;
  h2: string;
  intro: string;
  cards: WhatWeBuildCard[];
}

const TILE_ICONS = [Users, Kanban, Database, BarChart3, Workflow, PlugZap];
const AUTO_MS = 5000;

function WorkspaceCanvas({ index }: { index: number }) {
  switch (index) {
    case 0:
      // Customer Portals
      return (
        <div className="space-y-4">
          <div className="flex items-center justify-between border-b border-gray-200 pb-3">
            <div className="flex items-center gap-2 text-xs font-poppins text-emerald-700 font-medium">
              <Lock className="w-3.5 h-3.5" />
              <span>Portal Session · Role: Client Partner</span>
            </div>
            <span className="px-2.5 py-0.5 rounded-full bg-blue-50 border border-blue-200 text-[11px] font-poppins text-blue-700 font-medium">
              SSO Verified
            </span>
          </div>

          <div className="grid grid-cols-3 gap-3">
            {[
              { label: "Open Requests", value: "04", accent: "text-blue-600" },
              { label: "Records", value: "Synced", accent: "text-emerald-600" },
              { label: "Invoices", value: "All Paid", accent: "text-[#08080C]" },
            ].map((stat, i) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.08, duration: 0.3 }}
                className="rounded-xl bg-white border border-gray-200/90 p-3.5 shadow-xs"
              >
                <p className="text-[11px] font-poppins text-gray-500">
                  {stat.label}
                </p>
                <p className={`text-base sm:text-lg font-bold font-inter mt-1 ${stat.accent}`}>
                  {stat.value}
                </p>
              </motion.div>
            ))}
          </div>

          <div className="space-y-2">
            {[
              { title: "Service Request #1084", status: "In Progress", badge: "bg-blue-50 text-blue-700 border border-blue-200" },
              { title: "Compliance Document Pack", status: "Ready to Download", badge: "bg-emerald-50 text-emerald-700 border border-emerald-200" },
            ].map((row, i) => (
              <motion.div
                key={row.title}
                initial={{ opacity: 0, x: 10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.15 + i * 0.08, duration: 0.3 }}
                className="flex items-center justify-between rounded-xl bg-white border border-gray-200/80 px-4 py-3 text-xs font-poppins shadow-xs"
              >
                <span className="text-[#08080C] font-medium">{row.title}</span>
                <span className={`px-2.5 py-0.5 rounded-full text-[11px] font-medium ${row.badge}`}>
                  {row.status}
                </span>
              </motion.div>
            ))}
          </div>
        </div>
      );

    case 1:
      // Internal Tools & CRMs
      return (
        <div className="space-y-4">
          <div className="flex items-center justify-between border-b border-gray-200 pb-3 text-xs font-poppins">
            <span className="text-[#08080C] font-semibold">Internal Pipeline Workspace</span>
            <span className="text-blue-600 font-medium">Role-Based Access</span>
          </div>
          <div className="grid grid-cols-3 gap-3">
            {[
              { col: "New Leads", count: "12", items: ["Inbound Demo", "Partner Referral"] },
              { col: "In Review", count: "06", items: ["Scope Sign-off", "Tech Audit"] },
              { col: "Approved", count: "09", items: ["Sprint Ready", "Onboarding"] },
            ].map((col, colIdx) => (
              <motion.div
                key={col.col}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: colIdx * 0.08, duration: 0.32 }}
                className="rounded-xl bg-white border border-gray-200/90 p-3 space-y-2.5 shadow-xs"
              >
                <div className="flex items-center justify-between text-[11px] font-poppins">
                  <span className="text-[#08080C] font-semibold">{col.col}</span>
                  <span className="px-1.5 py-0.5 rounded bg-blue-50 text-blue-700 border border-blue-200 text-[10px] font-semibold">
                    {col.count}
                  </span>
                </div>
                {col.items.map((item) => (
                  <div
                    key={item}
                    className="rounded-lg bg-gray-50 border border-gray-200/70 px-2.5 py-2 text-[11px] font-poppins text-gray-700"
                  >
                    {item}
                  </div>
                ))}
              </motion.div>
            ))}
          </div>
        </div>
      );

    case 2:
      // ERP Systems on ERPNext & Frappe
      return (
        <div className="space-y-4">
          <div className="flex items-center justify-between border-b border-gray-200 pb-3 text-xs font-poppins">
            <span className="text-[#08080C] font-semibold">Frappe &amp; ERPNext Core Modules</span>
            <span className="inline-flex items-center gap-1.5 text-emerald-700 font-medium">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
              SalesGrid Synced
            </span>
          </div>
          <div className="grid grid-cols-2 gap-3">
            {[
              { name: "Custom DocTypes", meta: "Tailored Data Models" },
              { name: "Inventory & Stock", meta: "Multi-Warehouse" },
              { name: "Accounting & Billing", meta: "Automated Ledgers" },
              { name: "SalesGrid CRM", meta: "<60s Lead Routing" },
            ].map((mod, i) => (
              <motion.div
                key={mod.name}
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: i * 0.07, duration: 0.28 }}
                className="rounded-xl bg-white border border-gray-200/90 p-3.5 shadow-xs"
              >
                <div className="flex items-center gap-2 text-xs font-inter font-semibold text-[#08080C]">
                  <Database className="w-3.5 h-3.5 text-blue-600" />
                  <span>{mod.name}</span>
                </div>
                <p className="text-[11px] font-poppins text-gray-500 mt-1">
                  {mod.meta}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      );

    case 3:
      // Dashboards
      return (
        <div className="space-y-4">
          <div className="flex items-center justify-between border-b border-gray-200 pb-3 text-xs font-poppins">
            <span className="text-[#08080C] font-semibold flex items-center gap-2">
              <Activity className="w-3.5 h-3.5 text-blue-600" />
              Live Operational Telemetry
            </span>
            <span className="text-emerald-600 font-semibold">+34% Efficiency</span>
          </div>
          <div className="rounded-xl bg-white border border-gray-200/90 p-4 shadow-xs">
            <div className="flex items-end justify-between gap-2.5 h-32">
              {[38, 56, 48, 72, 66, 88, 80, 96].map((h, i) => (
                <motion.div
                  key={i}
                  initial={{ height: 0 }}
                  animate={{ height: `${h}%` }}
                  transition={{
                    duration: 0.55,
                    delay: i * 0.05,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className={`flex-1 rounded-t-lg ${
                    i >= 6
                      ? "bg-gradient-to-t from-blue-600 to-[#670EF7]"
                      : "bg-blue-100"
                  }`}
                />
              ))}
            </div>
          </div>
        </div>
      );

    case 4:
      // Workflow & Service Platforms
      return (
        <div className="space-y-3.5">
          <div className="flex items-center justify-between border-b border-gray-200 pb-3 text-xs font-poppins">
            <span className="text-[#08080C] font-semibold">Multi-Step Job Execution</span>
            <span className="text-blue-600 font-medium">Audit Trail Active</span>
          </div>
          {[
            { step: "01 · Intake & Assignment", owner: "Ops Lead", state: "Done" },
            { step: "02 · Field / Team Execution", owner: "Assigned", state: "Active" },
            { step: "03 · Client Sign-Off & Alert", owner: "Automated", state: "Queued" },
          ].map((item, i) => (
            <motion.div
              key={item.step}
              initial={{ opacity: 0, x: 12 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.08, duration: 0.3 }}
              className="flex items-center justify-between rounded-xl bg-white border border-gray-200/90 px-4 py-3 text-xs font-poppins shadow-xs"
            >
              <div className="flex items-center gap-2.5">
                <CheckCircle2
                  className={`w-4 h-4 ${
                    i === 0
                      ? "text-emerald-600"
                      : i === 1
                      ? "text-blue-600"
                      : "text-gray-400"
                  }`}
                />
                <span className="text-[#08080C] font-medium">{item.step}</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-gray-500 text-[11px]">{item.owner}</span>
                <span className="px-2 py-0.5 rounded-full bg-gray-100 border border-gray-200 text-[10px] text-gray-700 font-medium">
                  {item.state}
                </span>
              </div>
            </motion.div>
          ))}
        </div>
      );

    case 5:
    default:
      // Integrations & APIs
      return (
        <div className="space-y-4">
          <div className="flex items-center justify-between border-b border-gray-200 pb-3 text-xs font-poppins">
            <span className="text-[#08080C] font-semibold">API &amp; System Connectivity</span>
            <span className="text-emerald-600 font-semibold">99.98% Delivery</span>
          </div>
          <div className="grid grid-cols-2 gap-3">
            {[
              { name: "REST & GraphQL", desc: "Typed endpoints & rate limits" },
              { name: "Event Webhooks", desc: "Real-time payload triggers" },
              { name: "Auth & Permissions", desc: "OAuth2 & role scopes" },
              { name: "Failure Handling", desc: "Dead-letter & retry queues" },
            ].map((api, i) => (
              <motion.div
                key={api.name}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.07, duration: 0.3 }}
                className="rounded-xl bg-white border border-gray-200/90 p-3.5 shadow-xs"
              >
                <div className="flex items-center gap-2 text-xs font-inter font-semibold text-[#08080C]">
                  <ShieldCheck className="w-3.5 h-3.5 text-blue-600" />
                  <span>{api.name}</span>
                </div>
                <p className="text-[11px] font-poppins text-gray-500 mt-1">
                  {api.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      );
  }
}

export default function CustomAppWhatWeBuildSection({
  id = "application-capabilities",
  eyebrow,
  h2,
  intro,
  cards,
}: CustomAppWhatWeBuildSectionProps) {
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
  const ActiveIcon = TILE_ICONS[safeIndex % TILE_ICONS.length];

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

          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold font-inter text-[#08080C] tracking-tight leading-[1.15] mb-5">
            {h2}
          </h2>

          <p className="text-base md:text-lg text-gray-600 font-poppins leading-relaxed max-w-2xl mx-auto">
            {intro}
          </p>
        </motion.div>

        {/* Interactive Animated App Shell Window */}
        <div className="max-w-7xl mx-auto rounded-3xl bg-white border border-gray-200 shadow-[0_20px_70px_-20px_rgba(15,23,42,0.12)] overflow-hidden">
          {/* Top App Chrome Bar */}
          <div className="border-b border-gray-200 bg-gray-50/80 px-5 sm:px-6 py-3.5 flex items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-red-400" />
                <span className="w-2.5 h-2.5 rounded-full bg-amber-400" />
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-400" />
              </div>
              <span className="hidden sm:inline-block text-xs font-poppins text-gray-500 pl-2 border-l border-gray-200">
                Custom App Architecture
              </span>
            </div>

            <div className="flex items-center gap-2">
              <span className="text-xs font-poppins text-gray-500 mr-1">
                {String(safeIndex + 1).padStart(2, "0")} / {String(cards.length).padStart(2, "0")}
              </span>
              <button
                type="button"
                onClick={() =>
                  setActiveIndex((prev) => (prev - 1 + cards.length) % cards.length)
                }
                aria-label="Previous capability"
                className="w-8 h-8 rounded-full bg-white hover:bg-gray-100 border border-gray-200 flex items-center justify-center text-gray-600 hover:text-[#08080C] transition-colors cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() =>
                  setActiveIndex((prev) => (prev + 1) % cards.length)
                }
                aria-label="Next capability"
                className="w-8 h-8 rounded-full bg-white hover:bg-gray-100 border border-gray-200 flex items-center justify-center text-gray-600 hover:text-[#08080C] transition-colors cursor-pointer"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Full-Width Wrapped Interactive App Dock */}
          <div className="border-b border-gray-200 bg-gray-50/40 px-4 sm:px-6 py-3">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-2">
              {cards.map((card, idx) => {
                const Icon = TILE_ICONS[idx % TILE_ICONS.length];
                const isSelected = idx === safeIndex;

                return (
                  <button
                    key={card.title}
                    type="button"
                    onClick={() => setActiveIndex(idx)}
                    className={`relative w-full inline-flex items-center justify-center sm:justify-start gap-2.5 px-3.5 py-2.5 rounded-xl text-xs font-poppins font-medium text-left transition-colors cursor-pointer ${
                      isSelected
                        ? "text-white"
                        : "text-gray-600 hover:text-[#08080C] hover:bg-gray-100/80"
                    }`}
                  >
                    {isSelected && (
                      <motion.span
                        layoutId="customAppDockPill"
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
                  key={activeCard.title}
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
                        Module {String(safeIndex + 1).padStart(2, "0")} /{" "}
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

                  {/* Right: Live Animated Product Canvas */}
                  <div className="lg:col-span-7 rounded-2xl bg-[#F8FAFC] border border-gray-200/90 p-5 sm:p-6">
                    <WorkspaceCanvas index={safeIndex} />
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Bottom Auto-Progress Bar */}
          {!isPaused && (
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
      </div>
    </section>
  );
}
