"use client";

import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Sparkles, CheckCircle2, Clock, ArrowRight, X } from "lucide-react";
import ContactFromNew from "@/components/ContactFormNew";

export interface TechStackItem {
  name: string;
  category?: string;
  description: string;
  /** A rendered icon element, e.g. <SiGoogleanalytics /> */
  icon: React.ReactNode;
}

export interface ServiceFinalCTAProps {
  id?: string;
  eyebrow: string;
  h2: string;
  intro: string;
  sectionSubtitle?: string;
  tools?: TechStackItem[];
  supportingCopy?: string;
}

export default function ServiceFinalCTA({
  id = "plan-project",
  eyebrow,
  h2,
  intro,
  sectionSubtitle = "Measurement & Technology Stack",
  tools = [],
  supportingCopy,
}: ServiceFinalCTAProps) {
  const hasCards = Boolean(tools && tools.length > 0);
  const [isModalOpen, setIsModalOpen] = useState(false);

  useEffect(() => {
    if (!isModalOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setIsModalOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [isModalOpen]);

  return (
    <section
      id={id}
      className="scroll-mt-24 py-24 sm:py-28 lg:py-32 bg-[#08080C] text-white relative border-t border-white/[0.08] overflow-hidden"
    >
      {/* Precision Structural Coordinate Mesh */}
      <div
        className="absolute inset-0 pointer-events-none opacity-[0.08]"
        style={{
          backgroundImage: `
            linear-gradient(rgba(255, 255, 255, 0.05) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255, 255, 255, 0.05) 1px, transparent 1px)
          `,
          backgroundSize: "120px 120px",
        }}
      />

      {/* Ambient Purple/Blue Glow */}
      <div
        className="absolute top-0 left-0 w-full h-full pointer-events-none z-0"
        style={{
          backgroundImage: `
            radial-gradient(
              circle at 20% 15%,
              rgba(139, 69, 255, 0.28) 0%,
              rgba(103, 14, 247, 0.1) 40%,
              transparent 75%
            )
          `,
        }}
      />

      {/* Top Accent Highlight */}
      <div className="absolute inset-x-0 top-0 h-[1px] bg-gradient-to-r from-transparent via-[#8B45FF] to-transparent opacity-80 shadow-[0_0_20px_rgba(103,14,247,0.7)]" />

      {/* Main Content Wrapper */}
      <div className="relative w-full lg:max-w-[90%] mx-auto px-4 sm:px-6 lg:px-8 z-10">
        {hasCards ? (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            {/* Left Column: Heading, Stack & Next Steps */}
            <div className="lg:col-span-6 space-y-7">
              <div className="space-y-4">
                {/* Eyebrow Badge */}
                <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-[#8C45FF]/30 bg-[#8C45FF]/10 text-neutral-200 text-xs font-poppins font-semibold uppercase tracking-wider">
                  <Sparkles className="w-3.5 h-3.5 text-[#8C45FF]" />
                  <span>{eyebrow}</span>
                </div>

                {/* Title */}
                <h2 className="text-3xl md:text-4xl lg:text-5xl font-extrabold font-inter text-white tracking-tight leading-[1.15]">
                  {h2}
                </h2>

                {/* Intro */}
                <p className="text-base md:text-lg text-neutral-300 font-poppins leading-relaxed">
                  {intro}
                </p>

                {/* Supporting Copy Callout */}
                {supportingCopy && (
                  <div className="p-4 rounded-xl bg-white/[0.04] border border-[#8C45FF]/30 text-xs sm:text-sm text-neutral-300 font-poppins leading-relaxed">
                    {supportingCopy}
                  </div>
                )}
              </div>

              {/* Dynamic Tools / Points Grid */}
              <div className="pt-2 space-y-3">
                {sectionSubtitle && (
                  <div className="text-xs font-bold uppercase tracking-wider text-neutral-400 font-poppins flex items-center gap-2 mb-3">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#8C45FF]" />
                    <span>{sectionSubtitle}</span>
                  </div>
                )}

                <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
                  {tools.map((tool, idx) => (
                    <div
                      key={`${tool.name}-${idx}`}
                      className="group relative p-4 rounded-xl border border-white/[0.08] bg-white/[0.02] hover:bg-white/[0.06] hover:border-[#8C45FF]/40 transition-all duration-300 flex flex-col justify-between"
                    >
                      <div>
                        {/* Top: Icon + Optional Category */}
                        <div className="flex items-center justify-between gap-2 mb-2.5">
                          <div className="w-9 h-9 rounded-lg border border-white/20 bg-white/10 flex items-center justify-center text-white transition-transform duration-300 group-hover:scale-110 [&>svg]:w-5 [&>svg]:h-5">
                            {tool.icon}
                          </div>
                          {tool.category && (
                            <span className="text-[10px] font-semibold text-neutral-400 font-poppins uppercase tracking-wider">
                              {tool.category}
                            </span>
                          )}
                        </div>

                        {/* Title */}
                        <h4 className="text-sm font-bold font-inter text-white mb-1">
                          {tool.name}
                        </h4>

                        {/* Description */}
                        <p className="text-xs text-neutral-400 font-poppins leading-relaxed">
                          {tool.description}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Structured Kickoff Strip */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2">
                {[
                  { step: "01", label: "Scope & Goals Review" },
                  { step: "02", label: "Architecture & Quote" },
                  { step: "03", label: "Sprint Kickoff" },
                ].map((item) => (
                  <div
                    key={item.step}
                    className="flex items-center gap-2.5 px-3.5 py-3 rounded-xl bg-white/[0.03] border border-white/[0.08]"
                  >
                    <span className="text-[11px] font-poppins font-bold text-[#8C45FF]">
                      {item.step}
                    </span>
                    <span className="text-xs font-poppins font-medium text-neutral-200">
                      {item.label}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Right Column: Structured Lead Form Shell */}
            <div className="lg:col-span-6 rounded-3xl border border-white/[0.12] bg-white/[0.04] backdrop-blur-md p-2.5 sm:p-3.5 shadow-2xl">
              <div className="flex items-center justify-between gap-3 px-4 py-3 mb-2 rounded-2xl bg-white/[0.04] border border-white/[0.08]">
                <div className="flex items-center gap-2 text-xs font-poppins font-semibold text-white">
                  <CheckCircle2 className="w-4 h-4 text-[#8C45FF]" />
                  <span>Project Scope &amp; Inquiry</span>
                </div>
                <div className="inline-flex items-center gap-1.5 text-[11px] font-poppins text-emerald-400">
                  <Clock className="w-3.5 h-3.5" />
                  <span>Reply within 24h</span>
                </div>
              </div>
              <ContactFromNew />
            </div>
          </div>
        ) : (
          <div className="max-w-5xl mx-auto text-center flex flex-col items-center space-y-6 py-4">
            {/* Eyebrow Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-[#8C45FF]/30 bg-[#8C45FF]/10 text-neutral-200 text-xs sm:text-sm font-poppins font-semibold uppercase tracking-wider">
              <Sparkles className="w-3.5 h-3.5 text-[#8C45FF]" />
              <span>{eyebrow}</span>
            </div>

            {/* Title */}
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-extrabold font-inter text-white tracking-tight leading-[1.12]">
              {h2}
            </h2>

            {/* Intro */}
            <p className="text-lg md:text-xl text-neutral-300 font-poppins leading-relaxed max-w-3xl mx-auto">
              {intro}
            </p>

            {/* Supporting Copy Callout */}
            {supportingCopy && (
              <div className="px-5 py-4 rounded-xl bg-white/[0.04] border border-[#8C45FF]/30 text-sm sm:text-base text-neutral-300 font-poppins leading-relaxed max-w-2xl mx-auto">
                {supportingCopy}
              </div>
            )}

            {/* Talk To an Expert Button */}
            <div className="pt-2">
              <button
                type="button"
                onClick={() => setIsModalOpen(true)}
                className="inline-flex items-center justify-center gap-2.5 px-8 py-4 rounded-full bg-blue-600 hover:bg-blue-500 text-white font-poppins font-semibold text-base shadow-lg shadow-blue-600/30 hover:shadow-blue-500/40 transition duration-300 cursor-pointer group"
              >
                <span>Talk To an Expert</span>
                <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Centered Popup Modal when no cards are present */}
      <AnimatePresence>
        {isModalOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={() => setIsModalOpen(false)}
            className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm"
            role="dialog"
            aria-modal="true"
            aria-label="Talk To an Expert"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 12 }}
              transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-3xl bg-[#0D0F16] border border-white/15 p-3 sm:p-4 shadow-2xl"
            >
              <div className="flex items-center justify-between gap-3 px-4 py-3 mb-2">
                <div>
                  <span className="text-[11px] font-poppins font-semibold uppercase tracking-wider text-blue-400">
                    {eyebrow}
                  </span>
                  <h3 className="text-lg sm:text-xl font-bold font-inter text-white">
                    Talk To an Expert
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  aria-label="Close form modal"
                  className="w-9 h-9 rounded-full bg-white/10 hover:bg-white/20 border border-white/15 flex items-center justify-center text-gray-300 hover:text-white transition-colors cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <ContactFromNew />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}