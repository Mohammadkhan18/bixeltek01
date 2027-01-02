"use client";

import React from "react";
import Link from "next/link";
import {
  ArrowRight,
  FileCheck2,
  RefreshCw,
  Settings2,
} from "lucide-react";
import Eyebrow from "@/components/pillar/Eyebrow";

export interface ObservabilityPointItem {
  title: string;
  description: string;
}

export interface ErpObservabilityInfographicProps {
  id?: string;
  eyebrow: string;
  h2: string;
  intro: string;
  points: ObservabilityPointItem[];
  icons?: React.ReactNode[];
  ctaText?: string;
  ctaHref?: string;
}

const nodeIcons = [FileCheck2, RefreshCw, Settings2];

export default function ErpObservabilityInfographic({
  id = "post-launch",
  eyebrow,
  h2,
  intro,
  points,
  icons,
  ctaText = "Plan Your Integration",
  ctaHref = "#plan-project",
}: ErpObservabilityInfographicProps) {
  return (
    <section
      id={id}
      className="scroll-mt-24 relative overflow-hidden border-t border-gray-800/80 bg-[#08080C] py-20 text-white md:py-28"
    >
      {/* Subtle Website Theme Ambient Glows */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/4 top-1/3 h-80 w-80 rounded-full bg-[#1B3BD9]/15 blur-[130px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-1/4 right-1/4 h-80 w-80 rounded-full bg-[#670EF7]/15 blur-[130px]"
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

        {/* Chevron Cards Row (Matches Reference Image Structure) */}
        <div className="mx-auto mt-16 grid max-w-6xl grid-cols-1 gap-8 md:grid-cols-3 md:gap-5 lg:gap-7">
          {points.map((point, idx) => {
            const Icon = nodeIcons[idx % nodeIcons.length];
            const gradId = `chevronGrad-${idx}`;
            const innerGradId = `chevronInnerGrad-${idx}`;
            const strokeGradId = `chevronStrokeGrad-${idx}`;
            const glowId = `chevronGlow-${idx}`;

            return (
              <div
                key={point.title}
                className="group relative flex min-h-[260px] items-center justify-center px-8 py-10 md:px-7 lg:px-9"
              >
                {/* Chevron SVG Frame with Open Left, Layered Gradient & Glowing Corner Dots */}
                <svg
                  viewBox="0 0 360 250"
                  preserveAspectRatio="none"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 h-full w-full overflow-visible"
                >
                  <defs>
                    <linearGradient id={gradId} x1="0" y1="0.5" x2="1" y2="0.5">
                      <stop offset="0%" stopColor="#08080C" stopOpacity="0.1" />
                      <stop offset="55%" stopColor="#1B3BD9" stopOpacity="0.32" />
                      <stop offset="100%" stopColor="#670EF7" stopOpacity="0.65" />
                    </linearGradient>
                    <linearGradient id={innerGradId} x1="0" y1="0.5" x2="1" y2="0.5">
                      <stop offset="0%" stopColor="#1B3BD9" stopOpacity="0" />
                      <stop offset="60%" stopColor="#3B82F6" stopOpacity="0.22" />
                      <stop offset="100%" stopColor="#8B5CF6" stopOpacity="0.45" />
                    </linearGradient>
                    <linearGradient id={strokeGradId} x1="0" y1="0.5" x2="1" y2="0.5">
                      <stop offset="0%" stopColor="#E0E7FF" stopOpacity="0.95" />
                      <stop offset="50%" stopColor="#60A5FA" stopOpacity="0.85" />
                      <stop offset="100%" stopColor="#A78BFA" stopOpacity="0.95" />
                    </linearGradient>
                    <radialGradient id={glowId} cx="0.5" cy="0.5" r="0.5">
                      <stop offset="0%" stopColor="#FFFFFF" stopOpacity="1" />
                      <stop offset="35%" stopColor="#818CF8" stopOpacity="0.7" />
                      <stop offset="100%" stopColor="#670EF7" stopOpacity="0" />
                    </radialGradient>
                  </defs>

                  {/* Outer Chevron Fill */}
                  <path
                    d="M 16 14 L 266 14 Q 278 14 286 24 L 348 117 Q 353 125 348 133 L 286 226 Q 278 236 266 236 L 16 236 L 68 125 Z"
                    fill={`url(#${gradId})`}
                  />

                  {/* Layered Inner Chevron Accent */}
                  <path
                    d="M 165 14 L 236 14 Q 248 14 256 24 L 316 117 Q 321 125 316 133 L 256 226 Q 248 236 236 236 L 165 236 L 222 125 Z"
                    fill={`url(#${innerGradId})`}
                  />

                  {/* Open-Left Glowing Chevron Outline */}
                  <path
                    d="M 16 14 L 266 14 Q 278 14 286 24 L 348 117 Q 353 125 348 133 L 286 226 Q 278 236 266 236 L 16 236"
                    stroke={`url(#${strokeGradId})`}
                    strokeWidth="2.2"
                    strokeLinecap="round"
                  />

                  {/* Top-Left Glowing Node Dot */}
                  <circle cx="16" cy="14" r="16" fill={`url(#${glowId})`} />
                  <circle cx="16" cy="14" r="4.5" fill="#FFFFFF" />

                  {/* Bottom-Left Glowing Node Dot */}
                  <circle cx="16" cy="236" r="16" fill={`url(#${glowId})`} />
                  <circle cx="16" cy="236" r="4.5" fill="#FFFFFF" />
                </svg>

                {/* Centered Content Inside Chevron */}
                <div className="relative z-10 flex max-w-[235px] flex-col items-center pr-4 text-center">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-white/10 text-indigo-200 ring-1 ring-white/20 backdrop-blur-sm transition-transform duration-300 group-hover:scale-110">
                    {icons?.[idx] ?? <Icon className="h-6 w-6" aria-hidden="true" />}
                  </div>
                  <h3 className="mt-4 font-inter text-sm font-bold tracking-wide text-white sm:text-base">
                    {point.title}
                  </h3>
                  <p className="mt-2 font-poppins text-xs leading-relaxed text-slate-300">
                    {point.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        {/* CTA Button */}
        {ctaText && ctaHref && (
          <div className="mt-14 flex justify-center">
            <Link
              href={ctaHref}
              className="inline-flex items-center gap-2 rounded-xl border border-[#3B82F6]/40 bg-[#1B3BD9] px-6 py-3 font-inter text-sm font-semibold text-white shadow-[0_0_24px_rgba(27,59,217,0.45)] transition-all hover:bg-[#1530b8]"
            >
              <span>{ctaText}</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        )}
      </div>
    </section>
  );
}
