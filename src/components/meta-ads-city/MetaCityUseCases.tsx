"use client";

import React, { useState } from "react";
import { ChevronDown, Plus } from "lucide-react";
import type { MetaAdsCityPageData } from "@/data/meta-ads-city/types";
import { CONTAINER, CtaButton, Icon, SectionHeading } from "./primitives";

const MAX_ITEMS = 5;
const EASE = "ease-[cubic-bezier(.22,.8,.2,1)]";
const GRADIENT = "bg-gradient-to-br from-blue-600 via-blue-700 to-indigo-800";
const pad = (n: number) => String(n).padStart(2, "0");

/**
 * "When Meta Ads may be the right move" – expanding cards, white theme.
 *
 * Closed cards are white and quiet; the open one is the brand blue gradient, so it is the only
 * thing competing for attention. Click (or use the arrows) to switch – no hover-jumping.
 * Content-agnostic: 3–5 items, any number of tags, any wording.
 * lg+ = card rail · below lg = accordion.
 */
export default function MetaCityUseCases({ data }: { data: MetaAdsCityPageData["useCases"] }) {
  const items = data.items.slice(0, MAX_ITEMS);
  const total = items.length;

  const [active, setActive] = useState(0); // desktop rail (always one open)
  const [mOpen, setMOpen] = useState<number | null>(0); // mobile accordion (can fully close)

  return (
    <section id="use-cases" className="relative overflow-hidden border-t border-gray-200 bg-white py-20 text-[#08080C] md:py-28">
      {/* faint brand wash so the white doesn't feel flat */}
      <div className="pointer-events-none absolute -right-40 top-10 h-[380px] w-[480px] rounded-full bg-blue-100/60 blur-[130px]" />
      <div className="pointer-events-none absolute -left-40 bottom-0 h-[320px] w-[420px] rounded-full bg-indigo-100/50 blur-[130px]" />

      <div className={`${CONTAINER} relative`}>
        <div className="grid items-end gap-6 lg:grid-cols-12">
          <SectionHeading eyebrow={data.eyebrow} title={data.h2} className="lg:col-span-7" />
          <div className="lg:col-span-5">
            <p className="font-poppins text-base leading-relaxed text-gray-600 md:text-lg">{data.intro}</p>
          </div>
        </div>

        {/* ───────── desktop rail ───────── */}
        <div className="mt-12 hidden gap-4 lg:flex">
          {items.map((it, i) => {
            const on = i === active;
            return (
              <article
                key={it.title}
                className={`group relative h-[540px] min-w-0 basis-0 overflow-hidden rounded-[28px] border transition-[flex-grow,border-color,box-shadow] duration-700 ${EASE} ${
                  on
                    ? "flex-[3.6] border-blue-500/30 shadow-[0_40px_80px_-32px_rgba(37,99,235,0.55)]"
                    : "flex-1 border-blue-100 bg-gradient-to-b from-blue-50 via-white to-blue-50/40 shadow-[0_18px_40px_-30px_rgba(37,99,235,0.45)] hover:-translate-y-1 hover:border-blue-300 hover:shadow-[0_30px_60px_-28px_rgba(37,99,235,0.5)]"
                }`}
              >
                {/* gradient layer fades in on the open card */}
                <div className={`absolute inset-0 ${GRADIENT} transition-opacity duration-700 ${on ? "opacity-100" : "opacity-0"}`} />
                <div className={`pointer-events-none absolute inset-0 transition-opacity duration-700 ${on ? "opacity-100" : "opacity-0"}`}>
                  <span className="absolute -right-24 -top-24 h-72 w-72 rounded-full bg-sky-300/30 blur-3xl" />
                  {[260, 400, 540].map((s) => (
                    <span
                      key={s}
                      className="absolute rounded-full border border-white/[0.09]"
                      style={{ width: s, height: s, right: -s / 2.6, top: -s / 2.6 }}
                    />
                  ))}
                </div>

                {/* closed face – the whole card is the button */}
                <div
                  className={`absolute inset-0 flex flex-col justify-between p-6 transition-opacity duration-300 ${
                    on ? "pointer-events-none opacity-0" : "opacity-100 delay-300"
                  }`}
                >
                  {/* faint line-art watermark + hover accent bar */}
                  <Icon
                    name={it.icon}
                    className="pointer-events-none absolute -right-8 top-20 h-44 w-44 -rotate-6 stroke-[1] text-blue-200/60 transition-all duration-500 group-hover:-rotate-3 group-hover:text-blue-300/70"
                  />
                  <span className="pointer-events-none absolute inset-x-0 bottom-0 h-1 origin-left scale-x-0 bg-gradient-to-r from-blue-600 to-sky-400 transition-transform duration-500 group-hover:scale-x-100" />

                  <div className="relative flex items-start justify-between">
                    <span className="font-inter text-2xl font-bold tabular-nums text-blue-300">{pad(i + 1)}</span>
                    <span className="flex h-9 w-9 items-center justify-center rounded-full border border-blue-200 bg-white text-blue-600 transition-colors duration-300 group-hover:border-blue-600 group-hover:bg-blue-600 group-hover:text-white">
                      <Plus className="h-4 w-4" />
                    </span>
                  </div>
                  <div className="relative">
                    <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-blue-600 to-blue-700 text-white shadow-[0_10px_24px_-10px_rgba(37,99,235,0.8)]">
                      <Icon name={it.icon} className="h-5 w-5" />
                    </span>
                    <p className="mt-5 font-poppins text-[11px] font-bold uppercase leading-snug tracking-wider text-blue-600">
                      {it.kicker}
                    </p>
                    <h3 className="mt-2 line-clamp-5 font-inter text-[17px] font-semibold leading-snug tracking-[-0.01em] text-[#08080C]">
                      {it.title}
                    </h3>
                  </div>
                </div>
                {!on && (
                  <button
                    type="button"
                    onClick={() => setActive(i)}
                    aria-label={`Open: ${it.title}`}
                    aria-expanded={false}
                    className="absolute inset-0 z-10 cursor-pointer rounded-[28px] focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
                  />
                )}

                {/* open face – fixed width so text never reflows while the card animates */}
                <div
                  aria-hidden={!on}
                  className={`absolute inset-y-0 left-0 flex w-[min(620px,100%)] min-w-[500px] flex-col justify-between p-10 text-white transition-opacity duration-500 ${
                    on ? "opacity-100 delay-300" : "pointer-events-none opacity-0"
                  }`}
                >
                  <span
                    className="pointer-events-none absolute -bottom-12 right-6 select-none font-inter text-[15rem] font-bold leading-none tracking-tighter text-white/[0.07]"
                    aria-hidden="true"
                  >
                    {pad(i + 1)}
                  </span>

                  <div className="relative flex items-center gap-5">
                    <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-white text-blue-700 shadow-[0_12px_30px_-10px_rgba(8,8,12,0.5)]">
                      <Icon name={it.icon} className="h-6 w-6" />
                    </span>
                    {/* same size as the title below, softened so the title still leads */}
                    <span className="font-inter text-[34px] font-semibold leading-[1.1] tracking-[-0.02em] text-blue-100/80 [text-wrap:balance]">
                      {it.kicker}
                    </span>
                  </div>

                  <div className="relative">
                    <h3 className="max-w-[480px] font-inter text-[34px] font-bold leading-[1.1] tracking-[-0.02em]">{it.title}</h3>
                    <p className="mt-5 max-w-[520px] font-poppins text-[15px] leading-relaxed text-blue-50/90">{it.description}</p>
                    <ul className="mt-7 flex flex-wrap gap-2 border-t border-white/20 pt-5">
                      {it.tags.map((t) => (
                        <li
                          key={t}
                          className="rounded-full border border-white/25 bg-white/15 px-3.5 py-1.5 font-poppins text-xs font-medium"
                        >
                          {t}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        {/* ───────── mobile / tablet accordion ───────── */}
        <div className="mt-10 space-y-3 lg:hidden">
          {items.map((it, i) => {
            const on = mOpen === i;
            return (
              <div
                key={it.title}
                className={`relative overflow-hidden rounded-3xl border transition-all duration-500 ${
                  on ? "border-blue-500/30 shadow-[0_30px_60px_-30px_rgba(37,99,235,0.55)]" : "border-blue-100 bg-gradient-to-b from-blue-50 to-white"
                }`}
              >
                <div className={`pointer-events-none absolute inset-0 ${GRADIENT} transition-opacity duration-500 ${on ? "opacity-100" : "opacity-0"}`} />
                <button
                  type="button"
                  aria-expanded={on}
                  onClick={() => setMOpen(on ? null : i)}
                  className="relative flex w-full items-center gap-4 p-5 text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-blue-500"
                >
                  <span
                    className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl transition-colors ${
                      on ? "bg-white text-blue-700" : "bg-blue-50 text-blue-600"
                    }`}
                  >
                    <Icon name={it.icon} className="h-5 w-5" />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className={`block font-poppins text-[10px] font-bold uppercase tracking-wider ${on ? "text-blue-100" : "text-blue-600"}`}>
                      {pad(i + 1)} · {it.kicker}
                    </span>
                    <span className={`mt-1 block font-inter text-base font-semibold leading-snug ${on ? "text-white" : "text-[#08080C]"}`}>
                      {it.title}
                    </span>
                  </span>
                  <ChevronDown
                    className={`h-5 w-5 shrink-0 transition-transform duration-500 ${on ? "rotate-180 text-white" : "text-gray-400"}`}
                  />
                </button>

                <div
                  className={`relative grid transition-[grid-template-rows] duration-500 ${EASE} ${on ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}
                  aria-hidden={!on}
                >
                  <div className="overflow-hidden">
                    <div className="px-5 pb-6 text-white">
                      <p className="font-poppins text-sm leading-relaxed text-blue-50/90">{it.description}</p>
                      <ul className="mt-4 flex flex-wrap gap-2">
                        {it.tags.map((t) => (
                          <li
                            key={t}
                            className="rounded-full border border-white/25 bg-white/15 px-3 py-1 font-poppins text-xs font-medium"
                          >
                            {t}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        <div className="mt-12 flex justify-center md:mt-14">
          <CtaButton label={data.cta.label} source="use-cases" />
        </div>
      </div>
    </section>
  );
}