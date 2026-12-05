"use client";

import React, { useEffect, useState } from "react";
import { ArrowLeft, ArrowRight, Info, Plus } from "lucide-react";
import type { MetaAdsCityPageData } from "@/data/meta-ads-city/types";
import { CONTAINER, Icon, SectionHeading } from "./primitives";

/** how long each workstream stays active while auto-playing */
const AUTOPLAY_MS = 6500;
/** radius (in % of the orbit box) the nodes sit on */
const ORBIT_R = 38;
/** radius of the "core" (spokes start here) */
const CORE_R = 14;

const pad = (n: number) => String(n).padStart(2, "0");

/**
 * "What we manage" – an orbit.
 * Your account sits in the core, every workstream orbits it as a node.
 * Tap / hover a node (or let it auto-play) and its detail opens in the panel.
 * Anything that is NOT in the base scope lives outside the ring as dashed "satellites".
 */
export default function MetaCityScope({
  data,
}: {
  data: MetaAdsCityPageData["scope"];
  /** kept so existing call-sites that pass `variant` keep working */
  variant?: string;
}) {
  const items = data.items;
  const n = items.length;

  const [active, setActive] = useState(0);
  const [auto, setAuto] = useState(true);
  const [paused, setPaused] = useState(false);

  // respect reduced-motion: no auto-advance
  useEffect(() => {
    if (typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setAuto(false);
    }
  }, []);

  if (n === 0) return null;

  const go = (i: number, manual = true) => {
    setActive(((i % n) + n) % n);
    if (manual) setAuto(false);
  };

  const current = items[active];

  const pts = items.map((_, i) => {
    const a = ((-90 + (360 / n) * i) * Math.PI) / 180;
    return {
      x: 50 + ORBIT_R * Math.cos(a),
      y: 50 + ORBIT_R * Math.sin(a),
      x0: 50 + CORE_R * Math.cos(a),
      y0: 50 + CORE_R * Math.sin(a),
    };
  });

  return (
    <section id="scope" className="relative scroll-mt-24 border-t border-gray-200 bg-gray-50 py-20 text-[#08080C] md:py-28">
      <style>{`
        @keyframes mcScopeFill { from { transform: scaleX(0); } to { transform: scaleX(1); } }
        @keyframes mcScopeIn { from { opacity: 0; transform: translateY(14px); } to { opacity: 1; transform: none; } }
        @keyframes mcScopeCore { 0%,100% { transform: scale(1); opacity: .55; } 50% { transform: scale(1.18); opacity: .15; } }
      `}</style>

      <div className={CONTAINER}>
        <div className="grid items-end gap-6 lg:grid-cols-12">
          <SectionHeading eyebrow={data.eyebrow} title={data.h2} className="lg:col-span-7" />
          <p className="font-poppins text-base leading-relaxed text-gray-600 md:text-lg lg:col-span-5">{data.intro}</p>
        </div>

        {/* ───────── the stage ───────── */}
        <div
          className="relative mt-12 overflow-hidden rounded-[32px] bg-[#08080C] p-5 text-white shadow-[0_40px_100px_-40px_rgba(8,8,12,0.7)] sm:p-8 md:mt-16 md:rounded-[44px] lg:p-14"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
          onFocus={() => setPaused(true)}
          onBlur={() => setPaused(false)}
        >
          <div className="mc-grid-bg pointer-events-none absolute inset-0 opacity-40" />
          <div className="pointer-events-none absolute -left-24 top-1/3 h-96 w-96 rounded-full bg-blue-600/25 blur-3xl" />
          <div className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full bg-indigo-500/20 blur-3xl" />

          <div className="relative grid items-center gap-10 lg:grid-cols-12 lg:gap-14">
            {/* ── orbit ── */}
            <div className="lg:col-span-6">
              <div className="relative mx-auto aspect-square w-full max-w-[440px] lg:max-w-[520px]">
                {/* static rings + spokes */}
                <svg viewBox="0 0 100 100" className="absolute inset-0 h-full w-full" aria-hidden="true">
                  <defs>
                    <linearGradient id="mcScopeGrad" x1="0" y1="0" x2="1" y2="1">
                      <stop offset="0%" stopColor="#3B82F6" />
                      <stop offset="100%" stopColor="#7DD3FC" />
                    </linearGradient>
                  </defs>
                  <circle cx="50" cy="50" r={ORBIT_R} fill="none" stroke="rgba(255,255,255,0.12)" strokeWidth="0.4" />
                  <circle cx="50" cy="50" r="25" fill="none" stroke="rgba(255,255,255,0.08)" strokeWidth="0.3" strokeDasharray="1 2.2" />
                  {pts.map((p, i) => (
                    <line
                      key={i}
                      x1={p.x0}
                      y1={p.y0}
                      x2={p.x}
                      y2={p.y}
                      stroke={i === active ? "url(#mcScopeGrad)" : "rgba(255,255,255,0.1)"}
                      strokeWidth={i === active ? 0.7 : 0.3}
                      strokeDasharray={i === active ? undefined : "1 1.6"}
                      style={{ transition: "stroke .4s, stroke-width .4s" }}
                    />
                  ))}
                </svg>

                {/* slow outer ring with satellites */}
                <div
                  className="absolute inset-0 animate-spin motion-reduce:animate-none"
                  style={{ animationDuration: "70s" }}
                  aria-hidden="true"
                >
                  <svg viewBox="0 0 100 100" className="h-full w-full">
                    <circle cx="50" cy="50" r="48.5" fill="none" stroke="rgba(125,211,252,0.25)" strokeWidth="0.3" strokeDasharray="0.6 2.4" />
                    <circle cx="50" cy="1.5" r="1" fill="#7DD3FC" />
                    <circle cx="91.9" cy="74.3" r="0.7" fill="#3B82F6" />
                    <circle cx="8.1" cy="74.3" r="0.8" fill="#A5B4FC" />
                  </svg>
                </div>

                {/* core */}
                <div className="absolute left-1/2 top-1/2 flex h-[26%] w-[26%] -translate-x-1/2 -translate-y-1/2 items-center justify-center">
                  <span
                    className="absolute inset-0 rounded-full bg-blue-500/40 blur-md"
                    style={{ animation: "mcScopeCore 3.2s ease-in-out infinite" }}
                    aria-hidden="true"
                  />
                  <div className="relative flex h-full w-full flex-col items-center justify-center rounded-full border border-white/20 bg-gradient-to-br from-blue-600 via-blue-700 to-indigo-800 text-center shadow-[0_0_40px_-4px_rgba(59,130,246,0.7)]">
                    <span className="font-poppins text-[9px] font-semibold uppercase tracking-[0.14em] text-blue-100 sm:text-[10px]">Your</span>
                    <span className="font-inter text-xs font-bold leading-none sm:text-base">account</span>
                    <span className="mt-1 font-poppins text-[9px] font-medium text-blue-200 sm:text-[10px]">
                      {pad(active + 1)}/{pad(n)}
                    </span>
                  </div>
                </div>

                {/* nodes */}
                {items.map((item, i) => {
                  const on = i === active;
                  return (
                    <button
                      key={item.title}
                      type="button"
                      aria-label={item.title}
                      aria-pressed={on}
                      onClick={() => go(i)}
                      onMouseEnter={() => setActive(i)}
                      className="group absolute z-10 -translate-x-1/2 -translate-y-1/2 outline-none"
                      style={{ left: `${pts[i].x}%`, top: `${pts[i].y}%` }}
                    >
                      {on && <span className="absolute inset-0 animate-ping rounded-full bg-blue-500/40 motion-reduce:animate-none" aria-hidden="true" />}
                      <span
                        className={`relative flex h-12 w-12 items-center justify-center rounded-full border transition-all duration-300 sm:h-[68px] sm:w-[68px] ${
                          on
                            ? "scale-110 border-sky-200/60 bg-gradient-to-br from-blue-500 to-sky-400 text-white shadow-[0_0_36px_-2px_rgba(56,189,248,0.8)]"
                            : "border-white/15 bg-[#12131C] text-gray-300 group-hover:border-blue-400/60 group-hover:text-white group-focus-visible:border-blue-400"
                        }`}
                      >
                        <Icon name={item.icon} className="h-5 w-5 sm:h-7 sm:w-7" />
                        <span
                          className={`absolute -right-1 -top-1 flex h-[18px] min-w-[18px] items-center justify-center rounded-full px-1 font-poppins text-[9px] font-bold ${
                            on ? "bg-white text-blue-700" : "bg-white/10 text-gray-400"
                          }`}
                        >
                          {i + 1}
                        </span>
                      </span>
                    </button>
                  );
                })}
              </div>
              <p className="mt-6 text-center font-poppins text-xs text-gray-500 lg:mt-8">
                Hover or tap a node to explore each workstream
              </p>
            </div>

            {/* ── detail panel ── */}
            <div className="lg:col-span-6">
              <div className="relative flex min-h-[440px] flex-col overflow-hidden rounded-3xl border border-white/10 bg-white/[0.04] p-6 backdrop-blur-sm md:min-h-[460px] md:p-9">
                <span
                  className="pointer-events-none absolute -bottom-10 -right-3 select-none font-inter text-[12rem] font-bold leading-none tracking-tighter text-white/[0.05] md:text-[15rem]"
                  aria-hidden="true"
                >
                  {pad(active + 1)}
                </span>

                <div key={active} className="relative flex-1" style={{ animation: "mcScopeIn .45s ease both" }} aria-live="polite">
                  <div className="flex items-center gap-3">
                    <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-500 to-sky-400 text-white shadow-[0_10px_30px_-8px_rgba(59,130,246,0.8)]">
                      <Icon name={current.icon} className="h-6 w-6" />
                    </span>
                    <span className="font-poppins text-[11px] font-bold uppercase tracking-wider text-sky-300">
                      Workstream {pad(active + 1)} / {pad(n)}
                    </span>
                  </div>

                  <h3 className="mt-6 max-w-lg font-inter text-2xl font-bold leading-[1.15] tracking-[-0.02em] md:text-[32px]">
                    {current.title}
                  </h3>
                  <p className="mt-4 max-w-xl font-poppins text-sm leading-relaxed text-gray-300 md:text-[15px]">
                    {current.description}
                  </p>

                  <ul className="mt-6 flex flex-wrap gap-2">
                    {current.tags.map((t) => (
                      <li
                        key={t}
                        className="rounded-full border border-sky-300/25 bg-sky-400/10 px-3 py-1 font-poppins text-[11px] font-medium text-sky-100"
                      >
                        {t}
                      </li>
                    ))}
                  </ul>
                </div>

                {/* progress + arrows */}
                <div className="relative mt-8 flex items-center gap-4">
                  <div className="flex flex-1 gap-1.5">
                    {items.map((it, k) => (
                      <button
                        key={it.title}
                        type="button"
                        aria-label={`Go to ${it.title}`}
                        onClick={() => go(k)}
                        className="relative h-1.5 flex-1 overflow-hidden rounded-full bg-white/15"
                      >
                        {k < active && <span className="absolute inset-0 rounded-full bg-blue-500/70" />}
                        {k === active && (
                          <span
                            key={`${active}-${auto}`}
                            className="absolute inset-0 origin-left rounded-full bg-gradient-to-r from-blue-500 to-sky-300"
                            style={
                              auto
                                ? {
                                    animation: `mcScopeFill ${AUTOPLAY_MS}ms linear forwards`,
                                    animationPlayState: paused ? "paused" : "running",
                                  }
                                : undefined
                            }
                            onAnimationEnd={() => go(active + 1, false)}
                          />
                        )}
                      </button>
                    ))}
                  </div>
                  <div className="flex gap-2">
                    <button
                      type="button"
                      aria-label="Previous workstream"
                      onClick={() => go(active - 1)}
                      className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 text-gray-300 transition-colors hover:border-blue-400 hover:bg-blue-600 hover:text-white"
                    >
                      <ArrowLeft className="h-4 w-4" />
                    </button>
                    <button
                      type="button"
                      aria-label="Next workstream"
                      onClick={() => go(active + 1)}
                      className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 text-gray-300 transition-colors hover:border-blue-400 hover:bg-blue-600 hover:text-white"
                    >
                      <ArrowRight className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* ───────── beyond the ring: scoped separately ───────── */}
        <div className="relative mt-14 md:mt-16">
          <div className="relative rounded-3xl border border-dashed border-blue-300 bg-white px-6 pb-7 pt-9 md:px-10 md:pb-9 md:pt-10">
            <span className="absolute -top-3.5 left-6 inline-flex items-center gap-2 rounded-full bg-blue-600 px-4 py-1.5 font-poppins text-[11px] font-bold uppercase tracking-wider text-white shadow-[0_8px_20px_-6px_rgba(37,99,235,0.6)] md:left-10">
              <Info className="h-3.5 w-3.5" />
              {data.note.label}
            </span>

            <div className="grid items-start gap-6 lg:grid-cols-12 lg:gap-10">
              <div className="lg:col-span-6">
                <p className="font-inter text-lg font-semibold leading-snug md:text-xl">Beyond the ring</p>
                <p className="mt-2 font-poppins text-sm leading-relaxed text-gray-600 md:text-[15px]">{data.note.text}</p>
              </div>

              <ul className="flex flex-wrap gap-2.5 lg:col-span-6 lg:justify-end">
                {data.note.separate.map((s, i) => (
                  <li
                    key={s}
                    className="inline-flex items-center gap-1.5 rounded-full border border-dashed border-gray-300 bg-gray-50 px-3.5 py-2 font-poppins text-xs font-semibold text-gray-700 transition-all hover:-translate-y-0.5 hover:border-blue-400 hover:bg-blue-50 hover:text-blue-700"
                    style={{ transform: `rotate(${[-1.5, 1, -0.5, 1.5, -1][i % 5]}deg)` }}
                  >
                    <Plus className="h-3 w-3 text-blue-500" strokeWidth={3} />
                    {s}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}