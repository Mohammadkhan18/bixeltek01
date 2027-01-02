"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight, ShoppingBag } from "lucide-react";
import Eyebrow from "@/components/pillar/Eyebrow";

export interface BuyerExperiencePanel {
  title: string;
  description: string;
}

export interface EcommerceBuyerExperienceSectionProps {
  id?: string;
  eyebrow: string;
  h2: string;
  intro: string;
  panels: BuyerExperiencePanel[];
  icon?: React.ReactNode;
  supportingNote?: string;
  supportingLink?: {
    text: string;
    destination: string;
  };
}

export default function EcommerceBuyerExperienceSection({
  id = "experience",
  eyebrow,
  h2,
  intro,
  panels,
  icon,
  supportingNote,
  supportingLink,
}: EcommerceBuyerExperienceSectionProps) {
  const [topLeft, bottomLeft, topRight, bottomRight] = panels;

  return (
    <section
      id={id}
      className="scroll-mt-24 relative overflow-hidden border-t border-gray-800/80 bg-[#08080C] py-20 text-white md:py-28"
    >
      {/* Subtle Ambient Glows */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/2 h-[420px] w-[520px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#1B3BD9]/12 blur-[140px]"
      />

      <div className="relative z-10 mx-auto w-full px-4 sm:px-6 lg:max-w-[90%] lg:px-8">
        {/* Centered Header */}
        <div className="mx-auto max-w-3xl text-center">
          <Eyebrow dark accentTone="violet">
            {eyebrow}
          </Eyebrow>
          <h2 className="mt-4 font-inter text-3xl font-bold leading-[1.15] tracking-tight text-white sm:text-4xl lg:text-5xl">
            {h2}
          </h2>
          <p className="mt-4 font-poppins text-base leading-relaxed text-slate-300 md:text-lg">
            {intro}
          </p>
        </div>

        {/* Desktop Hub-and-Connector Layout (Matches Reference Image Structure) */}
        <div className="relative mx-auto mt-16 hidden max-w-5xl lg:block">
          <div className="relative h-[580px] w-full">
            {/* SVG Stepped Connector Lines from Central Hub to 4 Cards */}
            <svg
              viewBox="0 0 1000 580"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 h-full w-full"
            >
              <defs>
                <linearGradient id="buyerLineLeft" x1="1" y1="1" x2="0" y2="0">
                  <stop offset="0%" stopColor="#3B82F6" stopOpacity="0.95" />
                  <stop offset="100%" stopColor="#1B3BD9" stopOpacity="0.35" />
                </linearGradient>
                <linearGradient id="buyerLineRight" x1="0" y1="1" x2="1" y2="0">
                  <stop offset="0%" stopColor="#3B82F6" stopOpacity="0.95" />
                  <stop offset="100%" stopColor="#670EF7" stopOpacity="0.4" />
                </linearGradient>
              </defs>

              {/* Top-Left Connector */}
              <path
                d="M 474 445 L 474 94 Q 474 76 456 76 L 390 76"
                stroke="url(#buyerLineLeft)"
                strokeWidth="1.5"
                strokeLinecap="round"
              />
              {/* Bottom-Left Connector */}
              <path
                d="M 454 456 L 454 328 Q 454 310 436 310 L 340 310"
                stroke="url(#buyerLineLeft)"
                strokeWidth="1.5"
                strokeLinecap="round"
              />
              {/* Top-Right Connector */}
              <path
                d="M 526 445 L 526 94 Q 526 76 544 76 L 610 76"
                stroke="url(#buyerLineRight)"
                strokeWidth="1.5"
                strokeLinecap="round"
              />
              {/* Bottom-Right Connector */}
              <path
                d="M 546 456 L 546 328 Q 546 310 564 310 L 660 310"
                stroke="url(#buyerLineRight)"
                strokeWidth="1.5"
                strokeLinecap="round"
              />
            </svg>

            {/* Top-Left Card */}
            {topLeft && (
              <div className="absolute left-[6%] top-0 w-[33%] rounded-2xl border border-[#3B82F6]/35 bg-gradient-to-l from-[#10172A]/95 via-[#0C1120]/90 to-[#0B0E17]/75 p-5 text-right shadow-[0_0_28px_rgba(27,59,217,0.12)] backdrop-blur-sm transition-all duration-300 hover:border-[#3B82F6]/70">
                <h3 className="font-inter text-base font-bold text-white">
                  {topLeft.title}
                </h3>
                <p className="mt-2 font-poppins text-xs leading-relaxed text-slate-300 sm:text-sm">
                  {topLeft.description}
                </p>
              </div>
            )}

            {/* Bottom-Left Card */}
            {bottomLeft && (
              <div className="absolute left-0 top-[235px] w-[34%] rounded-2xl border border-[#3B82F6]/35 bg-gradient-to-l from-[#10172A]/95 via-[#0C1120]/90 to-[#0B0E17]/75 p-5 text-right shadow-[0_0_28px_rgba(27,59,217,0.12)] backdrop-blur-sm transition-all duration-300 hover:border-[#3B82F6]/70">
                <h3 className="font-inter text-base font-bold text-white">
                  {bottomLeft.title}
                </h3>
                <p className="mt-2 font-poppins text-xs leading-relaxed text-slate-300 sm:text-sm">
                  {bottomLeft.description}
                </p>
              </div>
            )}

            {/* Top-Right Card */}
            {topRight && (
              <div className="absolute right-[6%] top-0 w-[33%] rounded-2xl border border-[#670EF7]/40 bg-gradient-to-r from-[#13142B]/95 via-[#0E1122]/90 to-[#0B0E17]/75 p-5 text-left shadow-[0_0_28px_rgba(103,14,247,0.14)] backdrop-blur-sm transition-all duration-300 hover:border-[#8B5CF6]/70">
                <h3 className="font-inter text-base font-bold text-white">
                  {topRight.title}
                </h3>
                <p className="mt-2 font-poppins text-xs leading-relaxed text-slate-300 sm:text-sm">
                  {topRight.description}
                </p>
              </div>
            )}

            {/* Bottom-Right Card */}
            {bottomRight && (
              <div className="absolute right-0 top-[235px] w-[34%] rounded-2xl border border-[#670EF7]/40 bg-gradient-to-r from-[#13142B]/95 via-[#0E1122]/90 to-[#0B0E17]/75 p-5 text-left shadow-[0_0_28px_rgba(103,14,247,0.14)] backdrop-blur-sm transition-all duration-300 hover:border-[#8B5CF6]/70">
                <h3 className="font-inter text-base font-bold text-white">
                  {bottomRight.title}
                </h3>
                <p className="mt-2 font-poppins text-xs leading-relaxed text-slate-300 sm:text-sm">
                  {bottomRight.description}
                </p>
              </div>
            )}

            {/* Central Layered 3D Pedestal + Glowing Icon Hub */}
            <div className="absolute bottom-2 left-1/2 flex -translate-x-1/2 flex-col items-center">
              {/* Floating Center Icon Badge */}
              <div className="relative z-20 -mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-[#3B82F6] via-[#1B3BD9] to-[#670EF7] text-white shadow-[0_0_40px_rgba(59,130,246,0.75)] ring-4 ring-[#08080C]/60">
                {icon ?? <ShoppingBag className="h-7 w-7" aria-hidden="true" />}
              </div>

              {/* Upper Pedestal Disc */}
              <div className="relative z-10 h-14 w-56 rounded-[100%] border border-[#60A5FA]/45 bg-gradient-to-b from-[#3B82F6]/35 via-[#1B3BD9]/30 to-[#0B0E18]/90 shadow-[0_0_40px_rgba(27,59,217,0.45)]" />

              {/* Lower Pedestal Disc */}
              <div className="-mt-7 h-20 w-80 rounded-[100%] border border-[#3B82F6]/30 bg-gradient-to-b from-[#60A5FA]/30 via-[#1B3BD9]/25 to-[#08080C]/95 shadow-[0_12px_50px_rgba(27,59,217,0.35)]" />
            </div>
          </div>
        </div>

        {/* Tablet & Mobile Fallback Grid */}
        <div className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:hidden">
          {panels.map((panel) => (
            <div
              key={panel.title}
              className="rounded-2xl border border-[#3B82F6]/30 bg-[#0D1221]/90 p-5"
            >
              <h3 className="font-inter text-base font-bold text-white">
                {panel.title}
              </h3>
              <p className="mt-2 font-poppins text-sm leading-relaxed text-slate-300">
                {panel.description}
              </p>
            </div>
          ))}
        </div>

        {supportingNote && (
          <p className="mx-auto mt-10 max-w-2xl text-center font-poppins text-xs leading-relaxed text-slate-400 sm:text-sm">
            {supportingNote}
          </p>
        )}

        {supportingLink && (
          <div className="mt-8 flex justify-center">
            <Link
              href={supportingLink.destination}
              className="inline-flex items-center gap-2 rounded-xl border border-[#3B82F6]/40 bg-[#1B3BD9]/20 px-6 py-3 font-inter text-sm font-semibold text-white transition-all hover:border-[#3B82F6] hover:bg-[#1B3BD9] hover:shadow-[0_0_24px_rgba(27,59,217,0.5)]"
            >
              <span>{supportingLink.text}</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        )}
      </div>
    </section>
  );
}
