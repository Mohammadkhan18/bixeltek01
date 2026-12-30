"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight, Smartphone } from "lucide-react";
import Eyebrow from "@/components/pillar/Eyebrow";

export interface MobileStackPanel {
  title: string;
  description: string;
}

export interface MobileStackHubSectionProps {
  id?: string;
  eyebrow: string;
  h2: string;
  intro: string;
  panels: MobileStackPanel[];
  supportingLink?: {
    text: string;
    destination: string;
  };
  singleLineTitle?: boolean;
}

export default function MobileStackHubSection({
  id = "mobile-frameworks",
  eyebrow,
  h2,
  intro,
  panels,
  supportingLink,
  singleLineTitle = false,
}: MobileStackHubSectionProps) {
  const [leftCard, centerCard, rightCard] = panels;

  return (
    <section
      id={id}
      className="scroll-mt-24 relative overflow-hidden border-t border-gray-800/80 bg-[#08080C] py-20 text-white md:py-28"
    >
      {/* Subtle Ambient Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/2 h-[420px] w-[520px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#1B3BD9]/12 blur-[140px]"
      />

      <div className="relative z-10 mx-auto w-full px-4 sm:px-6 lg:max-w-[90%] lg:px-8">
        {/* Centered Header */}
        <div
          className={`${
            singleLineTitle ? "max-w-6xl" : "max-w-3xl"
          } mx-auto text-center`}
        >
          <Eyebrow dark accentTone="violet">
            {eyebrow}
          </Eyebrow>
          <h2
            className={`mt-4 font-inter text-3xl font-bold leading-[1.15] tracking-tight text-white sm:text-4xl lg:text-5xl ${
              singleLineTitle ? "xl:whitespace-nowrap" : ""
            }`}
          >
            {h2}
          </h2>
          <p className="mx-auto mt-4 max-w-3xl font-poppins text-base leading-relaxed text-slate-300 md:text-lg">
            {intro}
          </p>
        </div>

        {/* Desktop Hub-and-Connector Layout (Same Structure as Designed Around the Buyer) */}
        <div className="relative mx-auto mt-16 hidden max-w-5xl lg:block">
          <div className="relative h-[560px] w-full">
            {/* SVG Stepped Connector Lines from Central Hub to 3 Cards */}
            <svg
              viewBox="0 0 1000 560"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 h-full w-full"
            >
              <defs>
                <linearGradient id="mobileLineLeft" x1="1" y1="1" x2="0" y2="0">
                  <stop offset="0%" stopColor="#3B82F6" stopOpacity="0.95" />
                  <stop offset="100%" stopColor="#1B3BD9" stopOpacity="0.35" />
                </linearGradient>
                <linearGradient id="mobileLineCenter" x1="0" y1="1" x2="0" y2="0">
                  <stop offset="0%" stopColor="#3B82F6" stopOpacity="0.95" />
                  <stop offset="100%" stopColor="#60A5FA" stopOpacity="0.45" />
                </linearGradient>
                <linearGradient id="mobileLineRight" x1="0" y1="1" x2="1" y2="0">
                  <stop offset="0%" stopColor="#3B82F6" stopOpacity="0.95" />
                  <stop offset="100%" stopColor="#670EF7" stopOpacity="0.4" />
                </linearGradient>
              </defs>

              {/* Left Card Connector */}
              <path
                d="M 462 430 L 462 278 Q 462 260 444 260 L 320 260"
                stroke="url(#mobileLineLeft)"
                strokeWidth="1.5"
                strokeLinecap="round"
              />
              {/* Top-Center Card Connector */}
              <path
                d="M 500 420 L 500 155"
                stroke="url(#mobileLineCenter)"
                strokeWidth="1.5"
                strokeLinecap="round"
              />
              {/* Right Card Connector */}
              <path
                d="M 538 430 L 538 278 Q 538 260 556 260 L 680 260"
                stroke="url(#mobileLineRight)"
                strokeWidth="1.5"
                strokeLinecap="round"
              />
            </svg>

            {/* Left Card */}
            {leftCard && (
              <div className="absolute left-0 top-[185px] w-[32%] rounded-2xl border border-[#3B82F6]/35 bg-gradient-to-l from-[#10172A]/95 via-[#0C1120]/90 to-[#0B0E17]/75 p-5 text-right shadow-[0_0_28px_rgba(27,59,217,0.12)] backdrop-blur-sm transition-all duration-300 hover:border-[#3B82F6]/70">
                <h3 className="font-inter text-base font-bold text-white">
                  {leftCard.title}
                </h3>
                <p className="mt-2 font-poppins text-xs leading-relaxed text-slate-300 sm:text-sm">
                  {leftCard.description}
                </p>
              </div>
            )}

            {/* Top-Center Card */}
            {centerCard && (
              <div className="absolute left-1/2 top-0 w-[38%] -translate-x-1/2 rounded-2xl border border-[#3B82F6]/40 bg-gradient-to-b from-[#111930]/95 via-[#0C1120]/90 to-[#0B0E17]/80 p-5 text-center shadow-[0_0_30px_rgba(59,130,246,0.14)] backdrop-blur-sm transition-all duration-300 hover:border-[#60A5FA]/70">
                <h3 className="font-inter text-base font-bold text-white">
                  {centerCard.title}
                </h3>
                <p className="mt-2 font-poppins text-xs leading-relaxed text-slate-300 sm:text-sm">
                  {centerCard.description}
                </p>
              </div>
            )}

            {/* Right Card */}
            {rightCard && (
              <div className="absolute right-0 top-[185px] w-[32%] rounded-2xl border border-[#670EF7]/40 bg-gradient-to-r from-[#13142B]/95 via-[#0E1122]/90 to-[#0B0E17]/75 p-5 text-left shadow-[0_0_28px_rgba(103,14,247,0.14)] backdrop-blur-sm transition-all duration-300 hover:border-[#8B5CF6]/70">
                <h3 className="font-inter text-base font-bold text-white">
                  {rightCard.title}
                </h3>
                <p className="mt-2 font-poppins text-xs leading-relaxed text-slate-300 sm:text-sm">
                  {rightCard.description}
                </p>
              </div>
            )}

            {/* Central Layered 3D Pedestal + Glowing Icon Hub */}
            <div className="absolute bottom-2 left-1/2 flex -translate-x-1/2 flex-col items-center">
              <div className="relative z-20 -mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-[#3B82F6] via-[#1B3BD9] to-[#670EF7] text-white shadow-[0_0_40px_rgba(59,130,246,0.75)] ring-4 ring-[#08080C]/60">
                <Smartphone className="h-7 w-7" aria-hidden="true" />
              </div>
              <div className="relative z-10 h-14 w-56 rounded-[100%] border border-[#60A5FA]/45 bg-gradient-to-b from-[#3B82F6]/35 via-[#1B3BD9]/30 to-[#0B0E18]/90 shadow-[0_0_40px_rgba(27,59,217,0.45)]" />
              <div className="-mt-7 h-20 w-80 rounded-[100%] border border-[#3B82F6]/30 bg-gradient-to-b from-[#60A5FA]/30 via-[#1B3BD9]/25 to-[#08080C]/95 shadow-[0_12px_50px_rgba(27,59,217,0.35)]" />
            </div>
          </div>
        </div>

        {/* Tablet & Mobile Fallback Grid */}
        <div className="mt-12 grid grid-cols-1 gap-4 md:grid-cols-3 lg:hidden">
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

        {/* Supporting CTA Link */}
        {supportingLink && (
          <div className="mt-10 flex justify-center">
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
