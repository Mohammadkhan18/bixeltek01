"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Info, Layers, Network, Code2 } from "lucide-react";

interface BuildCard {
  title: string;
  description: string;
}

interface ChooseYourBuildSectionProps {
  id?: string;
  eyebrow: string;
  h2: string;
  intro: string;
  cards: BuildCard[];
  scopeNote?: string;
  ctaText?: string;
  ctaHref?: string;
}

const cardIcons = [Layers, Network, Code2];

export default function ChooseYourBuildSection({
  id = "choose-your-build",
  eyebrow,
  h2,
  intro,
  cards,
  scopeNote,
  ctaText = "Plan My Custom Website",
  ctaHref = "#contact-us",
}: ChooseYourBuildSectionProps) {
  return (
    <section
      id={id}
      className="scroll-mt-24 py-24 sm:py-28 bg-[#08080C] text-white relative border-t border-white/[0.08] overflow-hidden"
    >
      {/* Ambient Website Purple/Blue Glow */}
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none bg-[radial-gradient(ellipse_60%_50%_at_50%_20%,rgba(103,14,247,0.16),transparent),radial-gradient(ellipse_50%_50%_at_80%_75%,rgba(37,99,235,0.12),transparent)]"
      />

      <div className="w-full lg:max-w-[90%] mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 lg:gap-10 mb-14 md:mb-16">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#670EF7]/15 border border-[#8B45FF]/30 text-[#C4B5FD] text-xs font-poppins font-semibold uppercase tracking-wider mb-4">
              <span className="w-1.5 h-1.5 rounded-full bg-[#8B45FF]" />
              <span>{eyebrow}</span>
            </div>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold font-inter tracking-tight leading-[1.15] mb-5 text-white">
              {h2}
            </h2>
            <p className="text-base md:text-lg font-poppins leading-relaxed text-neutral-300">
              {intro}
            </p>
          </div>

          {ctaText && (
            <div className="flex-shrink-0 lg:mb-2">
              <Link
                href={ctaHref}
                className="group inline-flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-full font-poppins font-medium text-sm sm:text-base bg-[#670EF7] hover:bg-[#8B45FF] text-white shadow-lg shadow-[#670EF7]/25 transition duration-300 shrink-0"
              >
                <span>{ctaText}</span>
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </Link>
            </div>
          )}
        </div>

        {/* 3 Frosted Glass Feature Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          {cards.map((card, idx) => {
            const BgIcon = cardIcons[idx % cardIcons.length];
            return (
              <motion.article
                key={card.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.55, delay: idx * 0.1 }}
                className="group relative rounded-2xl border border-white/15 bg-gradient-to-b from-white/[0.08] via-white/[0.04] to-white/[0.02] backdrop-blur-xl p-7 sm:p-9 min-h-[340px] flex flex-col justify-between shadow-[0_20px_50px_rgba(0,0,0,0.45)] hover:border-[#8B45FF]/50 transition-all duration-300 overflow-hidden"
              >
                {/* Top Specular Edge */}
                <div
                  aria-hidden="true"
                  className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/30 to-transparent"
                />

                {/* Large Light-Shade Background Icon */}
                <div
                  aria-hidden="true"
                  className="absolute inset-0 flex items-center justify-center pointer-events-none select-none"
                >
                  <BgIcon
                    className="w-60 h-60 text-white/[0.06] group-hover:text-[#C4B5FD]/[0.1] group-hover:scale-105 transition-all duration-500"
                    strokeWidth={1.2}
                  />
                </div>

                {/* Top Label + Title */}
                <div className="relative z-10 space-y-2">
                  <span className="text-xs font-poppins font-semibold uppercase tracking-[0.18em] text-[#C4B5FD] block">
                    BUILD 0{idx + 1}
                  </span>
                  <h3 className="text-2xl sm:text-3xl font-bold font-inter text-white tracking-tight">
                    {card.title}
                  </h3>
                  <div className="w-full h-px bg-gradient-to-r from-white/20 via-white/10 to-transparent pt-0 mt-4" />
                </div>

                {/* Bottom Description */}
                <p className="relative z-10 text-base sm:text-[17px] text-neutral-200 font-poppins leading-relaxed pt-8">
                  {card.description}
                </p>
              </motion.article>
            );
          })}
        </div>

        {/* Scope Note */}
        {scopeNote && (
          <div className="mt-8 p-5 sm:p-6 rounded-2xl bg-white/[0.04] border border-white/10 flex items-start gap-3.5 text-sm text-neutral-300 font-poppins">
            <Info className="w-4 h-4 text-[#8B45FF] flex-shrink-0 mt-0.5" />
            <p className="leading-relaxed">{scopeNote}</p>
          </div>
        )}
      </div>
    </section>
  );
}
