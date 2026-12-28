"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  Palette,
  LayoutGrid,
  Puzzle,
  Rocket,
  Database,
  RefreshCw,
  ArrowRight,
  Info,
} from "lucide-react";

interface DecisionPanel {
  title: string;
  description: string;
}

interface ShopifyBeforeWeBuildSectionProps {
  id?: string;
  eyebrow: string;
  h2: string;
  intro: string;
  panels: DecisionPanel[];
  iconSet?: "shopify" | "woocommerce";
  supportingNote?: string;
  supportingLink?: {
    text: string;
    destination: string;
  };
}

const iconSets = {
  shopify: [Palette, LayoutGrid, Puzzle, Rocket],
  woocommerce: [Palette, Puzzle, Database, RefreshCw],
};

function GlowingCircleIcon({
  Icon,
  size = "lg",
}: {
  Icon: React.ElementType;
  size?: "sm" | "lg";
}) {
  if (size === "sm") {
    return (
      <div className="w-12 h-12 rounded-full border border-[#8B45FF]/30 bg-gradient-to-br from-[#670EF7]/20 to-[#2563EB]/10 flex items-center justify-center shadow-[0_0_24px_rgba(103,14,247,0.25)] ring-1 ring-white/10">
        <Icon className="w-5 h-5 text-[#C4B5FD]" strokeWidth={1.75} />
      </div>
    );
  }

  return (
    <div className="relative flex-shrink-0 w-28 h-28 sm:w-32 sm:h-32 rounded-full border border-[#8B45FF]/35 bg-gradient-to-br from-[#161932] via-[#0F1123] to-[#090A14] flex items-center justify-center shadow-[0_0_45px_rgba(103,14,247,0.28),inset_0_1px_1px_rgba(255,255,255,0.18)] group-hover:scale-105 group-hover:border-[#8B45FF]/60 transition-all duration-500">
      <div
        aria-hidden="true"
        className="absolute inset-2 rounded-full border border-white/10 pointer-events-none"
      />
      <Icon
        className="w-11 h-11 sm:w-12 sm:h-12 text-[#A78BFA] drop-shadow-[0_0_14px_rgba(139,69,255,0.55)]"
        strokeWidth={1.6}
      />
    </div>
  );
}

export default function ShopifyBeforeWeBuildSection({
  id = "shopify-decisions",
  eyebrow,
  h2,
  intro,
  panels,
  iconSet = "shopify",
  supportingNote,
  supportingLink,
}: ShopifyBeforeWeBuildSectionProps) {
  const decisionIcons = iconSets[iconSet];
  return (
    <section
      id={id}
      className="scroll-mt-24 py-24 sm:py-32 bg-[#08080C] text-white relative border-t border-white/[0.08] overflow-hidden"
    >
      {/* Ambient Website Purple/Blue Glow */}
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none bg-[radial-gradient(ellipse_60%_45%_at_50%_15%,rgba(103,14,247,0.14),transparent),radial-gradient(ellipse_50%_50%_at_80%_80%,rgba(37,99,235,0.1),transparent)]"
      />

      <div className="w-full lg:max-w-[90%] max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Centered Section Header */}
        <div className="max-w-3xl mx-auto text-center mb-14 sm:mb-16 space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#670EF7]/15 border border-[#8B45FF]/30 text-[#C4B5FD] text-xs font-poppins font-semibold uppercase tracking-wider">
            <span className="w-1.5 h-1.5 rounded-full bg-[#8B45FF]" />
            <span>{eyebrow}</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold font-inter tracking-tight leading-[1.12] text-white">
            {h2}
          </h2>
          <p className="text-base sm:text-lg text-neutral-300 font-poppins leading-relaxed">
            {intro}
          </p>
        </div>

        {/* Asymmetrical 2-Row Bento Grid (7+5, 5+7) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {panels.map((panel, idx) => {
            const Icon = decisionIcons[idx % decisionIcons.length];
            const isWide = idx === 0 || idx === 3;
            const colSpan = isWide ? "lg:col-span-7" : "lg:col-span-5";

            return (
              <motion.article
                key={panel.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.55, delay: idx * 0.08 }}
                className={`${colSpan} group relative rounded-3xl border border-white/[0.12] bg-gradient-to-br from-[#121324] via-[#0B0C16] to-[#080910] p-7 sm:p-9 overflow-hidden shadow-[0_20px_50px_rgba(0,0,0,0.45)] hover:border-[#8B45FF]/45 transition-all duration-300`}
              >
                {/* Radial Card Glow */}
                <div
                  aria-hidden="true"
                  className="absolute -top-24 -right-24 w-72 h-72 rounded-full bg-[#670EF7]/15 blur-3xl pointer-events-none group-hover:bg-[#670EF7]/25 transition-colors duration-500"
                />

                {/* Large Light-Shade Background Watermark Icon */}
                <div
                  aria-hidden="true"
                  className="absolute -bottom-8 -right-6 pointer-events-none select-none"
                >
                  <Icon
                    className="w-52 h-52 text-white/[0.035] group-hover:text-[#C4B5FD]/[0.07] transition-colors duration-500"
                    strokeWidth={1}
                  />
                </div>

                {isWide ? (
                  /* Wide Card: small badge top-left, text bottom-left, large circle right */
                  <div className="relative z-10 h-full min-h-[240px] flex flex-col justify-between gap-6">
                    <div>
                      <GlowingCircleIcon Icon={Icon} size="sm" />
                    </div>
                    <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6">
                      <div className="space-y-2.5 max-w-md">
                        <h3 className="text-xl sm:text-2xl font-bold font-inter text-white tracking-tight">
                          {panel.title}
                        </h3>
                        <p className="text-sm sm:text-base text-neutral-300 font-poppins leading-relaxed">
                          {panel.description}
                        </p>
                      </div>
                      <div className="self-start sm:self-end">
                        <GlowingCircleIcon Icon={Icon} size="lg" />
                      </div>
                    </div>
                  </div>
                ) : (
                  /* Narrow Card: text top, large circle centered bottom */
                  <div className="relative z-10 h-full min-h-[240px] flex flex-col justify-between gap-8">
                    <div className="space-y-2.5">
                      <h3 className="text-xl sm:text-2xl font-bold font-inter text-white tracking-tight">
                        {panel.title}
                      </h3>
                      <p className="text-sm sm:text-base text-neutral-300 font-poppins leading-relaxed">
                        {panel.description}
                      </p>
                    </div>
                    <div className="flex justify-center pt-2">
                      <GlowingCircleIcon Icon={Icon} size="lg" />
                    </div>
                  </div>
                )}
              </motion.article>
            );
          })}
        </div>

        {/* Supporting Note & Link */}
        {(supportingNote || supportingLink) && (
          <div className="mt-8 p-5 sm:p-6 rounded-2xl bg-white/[0.04] border border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-sm text-neutral-300 font-poppins">
            {supportingNote && (
              <div className="flex items-start sm:items-center gap-3">
                <Info className="w-4 h-4 text-[#8B45FF] flex-shrink-0 mt-0.5 sm:mt-0" />
                <p className="leading-relaxed">{supportingNote}</p>
              </div>
            )}
            {supportingLink && (
              <Link
                href={supportingLink.destination}
                className="inline-flex items-center gap-2 text-sm font-semibold text-[#C4B5FD] hover:text-white transition-colors shrink-0"
              >
                <span>{supportingLink.text}</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            )}
          </div>
        )}
      </div>
    </section>
  );
}
