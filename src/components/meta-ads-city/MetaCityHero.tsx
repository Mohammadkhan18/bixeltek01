"use client";

import React from "react";
import {
  ArrowDownRight,
  Bookmark,
  Heart,
  MapPin,
  MessageCircle,
  Phone,
  Send,
  TrendingDown,
  TrendingUp,
} from "lucide-react";
import type { MetaAdsCityPageData } from "@/data/meta-ads-city/types";
import { CONTAINER, CtaButton, Eyebrow, Icon, PlaceholderFlag } from "./primitives";

/* ───────────────────────── helpers ───────────────────────── */

type Tone = "mint" | "blue" | "peach" | "rose";

/** Same pastel family as the process + scope sections so the page feels like one system */
const TONE = {
  mint: {
    card: "border-emerald-100 bg-gradient-to-br from-emerald-50 to-[#D6F5E6]",
    pin: "from-emerald-300 to-emerald-600 shadow-[0_6px_14px_-2px_rgba(5,150,105,0.55)]",
  },
  blue: {
    card: "border-blue-100 bg-gradient-to-br from-blue-50 to-[#DAE4FF]",
    pin: "from-sky-300 to-blue-600 shadow-[0_6px_14px_-2px_rgba(37,99,235,0.55)]",
  },
  peach: {
    card: "border-orange-100 bg-gradient-to-br from-orange-50 to-[#FFE4CC]",
    pin: "from-orange-300 to-orange-600 shadow-[0_6px_14px_-2px_rgba(234,88,12,0.55)]",
  },
  rose: {
    card: "border-rose-100 bg-gradient-to-br from-rose-50 to-[#FFDAE5]",
    pin: "from-pink-300 to-rose-500 shadow-[0_6px_14px_-2px_rgba(225,29,72,0.5)]",
  },
} as const;

const CARD_BASE =
  "relative rounded-2xl border p-4 shadow-[0_26px_50px_-26px_rgba(8,8,12,0.3),0_2px_8px_-2px_rgba(8,8,12,0.06)] transition-transform duration-300 hover:-translate-y-1";

function FloatCard({
  tone,
  pinX = 50,
  className = "",
  children,
}: {
  tone: Tone;
  pinX?: number;
  className?: string;
  children: React.ReactNode;
}) {
  const t = TONE[tone];
  return (
    <div className={`${CARD_BASE} ${t.card} ${className}`}>
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -top-2.5 z-10 -translate-x-1/2"
        style={{ left: `${pinX}%` }}
      >
        <span className={`relative block h-5 w-5 rounded-full bg-gradient-to-b ${t.pin}`}>
          <span className="absolute left-[3px] top-[3px] h-1.5 w-1.5 rounded-full bg-white/60 blur-[1px]" />
        </span>
      </span>
      {children}
    </div>
  );
}

function Sparkline({ id }: { id: string }) {
  const d = "M0 6 L16 10 L32 8 L48 18 L64 15 L80 26 L96 23 L112 34";
  return (
    <svg viewBox="0 0 112 40" className="h-9 w-full" fill="none" aria-hidden="true">
      <defs>
        <linearGradient id={id} x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" stopColor="#059669" stopOpacity=".28" />
          <stop offset="1" stopColor="#059669" stopOpacity="0" />
        </linearGradient>
      </defs>
      <path d={`${d} L112 40 L0 40Z`} fill={`url(#${id})`} />
      <path className="mc-draw" d={d} stroke="#059669" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

/* ───────────────────────── component ───────────────────────── */

export default function MetaCityHero({ data }: { data: MetaAdsCityPageData["hero"] }) {
  const v = data.visual;
  const cards = v.cards;
  // "Sponsored · Hyderabad" → "Hyderabad" (keeps the component city-agnostic)
  const place = v.phone.sponsored.split("·").pop()?.trim() ?? "";

  return (
    <section id="hero" className="relative overflow-hidden bg-white pt-28 text-[#08080C] md:pt-36">
      {/* ── atmosphere ── */}
      <div className="mc-dots-light pointer-events-none absolute inset-0 opacity-50 [mask-image:linear-gradient(to_bottom,black,transparent_70%)]" />
      <div className="pointer-events-none absolute -left-40 top-10 h-[420px] w-[520px] rounded-full bg-blue-200/40 blur-[130px]" />
      <div className="pointer-events-none absolute -right-32 top-24 h-[420px] w-[460px] rounded-full bg-purple-200/40 blur-[130px]" />
      <div className="pointer-events-none absolute left-1/3 top-[420px] h-[300px] w-[420px] rounded-full bg-orange-100/60 blur-[120px]" />

      <div className={`${CONTAINER} relative z-10`}>
        {/* ───── copy (centred) ───── */}
        <div className="mx-auto flex max-w-4xl flex-col items-center text-center">

          <h1 className="mt-7 font-inter text-[2.45rem] font-bold leading-[1.06] tracking-[-0.035em] sm:text-6xl lg:text-[4.2rem]">
            {data.h1.before}
            <span className="relative inline-block whitespace-nowrap">
              <span className="bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 bg-clip-text text-transparent">
                {data.h1.highlight}
              </span>
              <svg
                className="absolute -bottom-2 left-0 w-full"
                viewBox="0 0 300 12"
                fill="none"
                preserveAspectRatio="none"
                aria-hidden="true"
              >
                <defs>
                  <linearGradient id="mcHeroHl" x1="0" x2="1">
                    <stop offset="0" stopColor="#2563eb" stopOpacity=".15" />
                    <stop offset=".35" stopColor="#4f46e5" />
                    <stop offset="1" stopColor="#9333ea" stopOpacity=".5" />
                  </linearGradient>
                </defs>
                <path
                  className="mc-draw"
                  d="M2 8 C 60 2, 140 2, 298 7"
                  stroke="url(#mcHeroHl)"
                  strokeWidth="3.5"
                  strokeLinecap="round"
                />
              </svg>
            </span>
            {data.h1.after}
          </h1>

          <div className="mt-8 max-w-3xl space-y-4 font-poppins">
            {data.body.map((p, i) => (
              <p
                key={i}
                className={
                  i === 0
                    ? "text-base leading-relaxed text-gray-700 md:text-lg"
                    : "text-sm leading-relaxed text-gray-500 md:text-base"
                }
              >
                {p}
              </p>
            ))}
          </div>

          <div className="mt-9 flex flex-wrap items-center justify-center gap-3.5">
            <CtaButton label={data.cta.label} source="hero" />
            <a
              href={data.secondaryLink.href}
              className="group inline-flex items-center gap-2 rounded-full border border-gray-300 bg-white px-6 py-[15px] font-poppins text-sm font-semibold text-gray-800 shadow-sm transition-all hover:border-gray-900 hover:shadow-md"
            >
              {data.secondaryLink.label}
              <ArrowDownRight className="h-4 w-4 text-blue-600 transition-transform group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
            </a>
          </div>
        </div>

        {/* ───── stage: phone on an arch, pinned cards around it ───── */}
        <div className="relative mx-auto mt-14 max-w-[1100px] md:mt-20 lg:h-[560px]">
          <PlaceholderFlag show={v.isPlaceholder} />

          {/* arch + rings */}
          <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
            <div className="absolute left-1/2 top-[60px] h-[440px] w-[440px] -translate-x-1/2 rounded-full bg-gradient-to-b from-[#DEE7FF] via-[#EFE8FF] to-white/0 lg:top-[90px] lg:h-[640px] lg:w-[640px]" />
            <div className="absolute left-1/2 top-[30px] h-[540px] w-[540px] -translate-x-1/2 rounded-full border border-gray-200/80 lg:top-[50px] lg:h-[760px] lg:w-[760px]" />
            <div className="absolute left-1/2 top-[0px] h-[640px] w-[640px] -translate-x-1/2 rounded-full border border-gray-100 lg:-top-[10px] lg:h-[900px] lg:w-[900px]" />

            {/* dashed "journey" lines: ad → cards (desktop) */}
            <svg viewBox="0 0 1100 560" preserveAspectRatio="none" className="absolute inset-0 hidden h-full w-full lg:block">
              {[
                "M255 112 C 330 112, 340 165, 412 175",
                "M838 142 C 770 142, 760 205, 690 215",
                "M252 392 C 330 392, 340 335, 412 325",
                "M862 382 C 780 382, 770 345, 690 335",
              ].map((d) => (
                <path key={d} d={d} stroke="#A9B2C7" strokeWidth="1.4" strokeDasharray="5 6" strokeLinecap="round" fill="none" />
              ))}
            </svg>
          </div>

          {/* phone (cropped at the bottom, fades into the page) */}
          <div className="relative mx-auto h-[430px] w-[290px] overflow-hidden lg:absolute lg:left-1/2 lg:top-0 lg:h-[560px] lg:-translate-x-1/2">
            <div className="absolute left-0 top-0 h-[640px] w-[290px] rounded-[46px] border border-[#1d1f2b] bg-[#0B0C12] p-[9px] shadow-[0_50px_100px_-30px_rgba(37,99,235,0.55)]">
              <div className="relative h-full overflow-hidden rounded-[37px] bg-white text-[#08080C]">
                {/* status bar */}
                <div className="relative flex items-center justify-between px-6 pb-1 pt-3 font-inter text-[11px] font-semibold">
                  <span>9:41</span>
                  <span className="absolute left-1/2 top-2.5 h-[22px] w-[80px] -translate-x-1/2 rounded-full bg-black" />
                  <span className="flex items-center gap-1">
                    <span className="h-1.5 w-3 rounded-[2px] bg-[#08080C]" />
                    <span className="h-2 w-4 rounded-[3px] border border-[#08080C] p-[1px]">
                      <span className="block h-full w-3/4 rounded-[1px] bg-[#08080C]" />
                    </span>
                  </span>
                </div>

                {/* app bar */}
                <div className="flex items-center justify-between px-4 pb-2 pt-2">
                  <span className="font-inter text-lg font-bold tracking-tight">Feed</span>
                  <div className="flex gap-3 text-gray-700">
                    <Heart className="h-5 w-5" />
                    <Send className="h-5 w-5" />
                  </div>
                </div>

                {/* stories */}
                <div className="flex gap-3 overflow-hidden px-4 pb-3">
                  {[0, 1, 2, 3, 4].map((i) => (
                    <div key={i} className="flex flex-col items-center gap-1">
                      <span
                        className={`flex h-[48px] w-[48px] items-center justify-center rounded-full p-[2px] ${
                          i === 0 ? "bg-gradient-to-tr from-blue-600 via-indigo-500 to-purple-500" : "bg-gray-200"
                        }`}
                      >
                        <span className="h-full w-full rounded-full border-2 border-white bg-gradient-to-br from-gray-100 to-gray-300" />
                      </span>
                      <span className="h-1.5 w-8 rounded-full bg-gray-200" />
                    </div>
                  ))}
                </div>

                {/* sponsored post */}
                <div className="border-t border-gray-100">
                  <div className="flex items-center gap-2.5 px-4 py-3">
                    <span className="flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-br from-blue-600 to-indigo-500 font-inter text-xs font-bold text-white">
                      {v.phone.brand.charAt(0)}
                    </span>
                    <div className="leading-tight">
                      <p className="font-inter text-[12px] font-bold">{v.phone.brand}</p>
                      <p className="font-poppins text-[10px] text-gray-500">{v.phone.sponsored}</p>
                    </div>
                  </div>

                  <div className="relative aspect-square overflow-hidden bg-gradient-to-br from-blue-600 via-indigo-600 to-purple-700">
                    <div className="absolute -right-10 -top-10 h-44 w-44 rounded-full bg-sky-300/40 blur-3xl" />
                    <div className="absolute -bottom-16 -left-10 h-48 w-48 rounded-full bg-fuchsia-400/30 blur-3xl" />
                    <div
                      className="absolute inset-0 opacity-25"
                      style={{
                        backgroundImage:
                          "linear-gradient(rgba(255,255,255,.2) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.2) 1px, transparent 1px)",
                        backgroundSize: "26px 26px",
                      }}
                    />
                    {/* concentric "reach" rings */}
                    <div className="absolute left-1/2 top-[44%] h-24 w-24 -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/30" />
                    <div className="absolute left-1/2 top-[44%] h-40 w-40 -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/15" />
                    <div className="absolute left-3 top-3 inline-flex items-center gap-1 rounded-full bg-white/95 px-2.5 py-1 font-poppins text-[10px] font-semibold text-[#08080C]">
                      <MapPin className="h-3 w-3 text-blue-600" /> {place}
                    </div>
                    <p className="absolute bottom-4 left-4 right-4 font-inter text-[22px] font-bold leading-[1.1] tracking-tight text-white">
                      {v.phone.headline}
                    </p>
                  </div>

                  <div className="flex items-center justify-between gap-3 bg-gray-50 px-4 py-2.5">
                    <p className="font-poppins text-[10px] leading-tight text-gray-500">{v.phone.subline}</p>
                    <span className="shrink-0 rounded-md bg-blue-600 px-3 py-1.5 font-poppins text-[11px] font-semibold text-white">
                      {v.phone.cta}
                    </span>
                  </div>
                  <div className="flex items-center justify-between px-4 py-2.5 text-gray-700">
                    <div className="flex gap-3.5">
                      <Heart className="h-5 w-5" />
                      <MessageCircle className="h-5 w-5" />
                      <Send className="h-5 w-5" />
                    </div>
                    <Bookmark className="h-5 w-5" />
                  </div>
                </div>
              </div>
            </div>
            <div className="pointer-events-none absolute inset-x-0 bottom-0 z-10 h-28 bg-gradient-to-t from-white via-white/85 to-transparent" />
          </div>

          {/* likes bubble (desktop) */}
          <span className="mc-float-2 absolute left-[calc(50%+112px)] top-[300px] z-20 hidden items-center gap-1.5 rounded-xl bg-[#08080C] px-3 py-1.5 font-poppins text-xs font-semibold text-white shadow-lg lg:flex">
            <Heart className="h-3.5 w-3.5 fill-red-500 text-red-500" />
            {v.phone.likes}
          </span>

          {/* cards – 2×2 grid on small screens, pinned around the phone on lg */}
          <div className="mt-8 grid grid-cols-2 gap-3 sm:gap-4 lg:contents">
            {/* cost per qualified lead */}
            <FloatCard tone="mint" pinX={42} className="mc-float lg:absolute lg:left-[3%] lg:top-[30px] lg:z-20 lg:w-[222px]">
              <p className="font-poppins text-[11px] font-medium text-emerald-900/70">{cards.cpl.label}</p>
              <p className="mt-1 flex items-center gap-1.5 font-inter text-3xl font-bold tracking-tight">
                <TrendingDown className="h-5 w-5 text-emerald-600" />
                {cards.cpl.value}
              </p>
              <Sparkline id="mc-hero-s1" />
              <p className="mt-1 font-poppins text-[10px] text-emerald-900/60">{cards.cpl.trend}</p>
            </FloatCard>

            {/* qualified enquiries */}
            <FloatCard tone="blue" pinX={58} className="mc-float-2 lg:absolute lg:right-[3%] lg:top-[60px] lg:z-20 lg:w-[230px]">
              <div className="flex items-center justify-between gap-2">
                <p className="font-poppins text-[11px] font-medium text-blue-900/70">{cards.enquiries.label}</p>
                <span className="flex shrink-0 items-center gap-0.5 rounded-full bg-white/80 px-1.5 py-0.5 font-poppins text-[10px] font-semibold text-emerald-700">
                  <TrendingUp className="h-2.5 w-2.5" />
                  {cards.enquiries.trend}
                </span>
              </div>
              <p className="mt-1 font-inter text-3xl font-bold tracking-tight">{cards.enquiries.value}</p>
              <div className="mt-3 flex h-9 items-end gap-1">
                {[38, 52, 44, 66, 58, 80, 100].map((h, i) => (
                  <span
                    key={i}
                    className={`flex-1 rounded-sm ${i === 6 ? "bg-blue-600" : "bg-blue-500/25"}`}
                    style={{ height: `${h}%` }}
                  />
                ))}
              </div>
            </FloatCard>

            {/* catchment radar */}
            <FloatCard tone="peach" pinX={55} className="mc-float-2 lg:absolute lg:left-0 lg:top-[290px] lg:z-20 lg:w-[252px]">
              <p className="flex items-center gap-1.5 font-poppins text-[11px] font-medium text-orange-900/70">
                <MapPin className="h-3 w-3 text-orange-600" /> {cards.catchment.label}
              </p>
              <div className="relative mx-auto mt-2 h-[88px] w-[88px]">
                {[88, 60, 32].map((s) => (
                  <span
                    key={s}
                    className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full border border-orange-400/35"
                    style={{ width: s, height: s }}
                  />
                ))}
                <span className="absolute left-1/2 top-1/2 h-2.5 w-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-orange-500">
                  <span className="mc-ping absolute inset-0 rounded-full bg-orange-500" />
                </span>
                {[
                  [18, 22],
                  [74, 30],
                  [24, 70],
                  [70, 72],
                  [50, 8],
                ].map(([x, y], i) => (
                  <span key={i} className="absolute h-1.5 w-1.5 rounded-full bg-blue-500" style={{ left: `${x}%`, top: `${y}%` }} />
                ))}
              </div>
              <div className="mt-3 flex flex-wrap gap-1">
                {cards.catchment.areas.slice(0, 4).map((a) => (
                  <span
                    key={a}
                    className="rounded-full border border-orange-200/80 bg-white/75 px-2 py-0.5 font-poppins text-[9px] font-medium text-orange-900"
                  >
                    {a}
                  </span>
                ))}
              </div>
            </FloatCard>

            {/* booked calls */}
            <FloatCard
              tone="rose"
              pinX={50}
              className="mc-float flex items-center gap-3 lg:absolute lg:right-[1%] lg:top-[330px] lg:z-20 lg:w-[220px]"
            >
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#08080C] text-white">
                <Phone className="h-4 w-4" />
              </span>
              <div>
                <p className="font-inter text-2xl font-bold leading-none">{cards.calls.value}</p>
                <p className="mt-1 font-poppins text-[10px] text-rose-900/70">{cards.calls.label}</p>
              </div>
            </FloatCard>
          </div>

          <p className="mt-5 text-center font-poppins text-[10px] font-semibold uppercase tracking-wider text-gray-400 lg:absolute lg:bottom-12 lg:left-1/2 lg:z-20 lg:mt-0 lg:-translate-x-1/2">
            {v.sampleLabel}
          </p>
        </div>

        {/* ───── proof rail ───── */}
        <div className="relative z-20 mt-8 grid gap-3 md:grid-cols-3 lg:-mt-6 lg:gap-4">
          {data.proofPoints.map((p, i) => {
            const accent = (["blue", "peach", "mint"] as const)[i % 3];
            const iconBg = {
              blue: "bg-blue-50 text-blue-600 border-blue-100",
              peach: "bg-orange-50 text-orange-600 border-orange-100",
              mint: "bg-emerald-50 text-emerald-600 border-emerald-100",
            }[accent];
            return (
              <div
                key={p.title}
                className="group flex items-start gap-4 rounded-2xl border border-gray-200 bg-white p-5 shadow-[0_20px_40px_-28px_rgba(8,8,12,0.3)] transition-all hover:-translate-y-0.5 hover:border-gray-300 md:p-6"
              >
                <span className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border ${iconBg}`}>
                  <Icon name={p.icon} className="h-5 w-5" />
                </span>
                <div>
                  <h3 className="font-inter text-[15px] font-semibold">{p.title}</h3>
                  <p className="mt-1 font-poppins text-sm leading-relaxed text-gray-600">{p.description}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <div className="h-16 md:h-24" />
    </section>
  );
}