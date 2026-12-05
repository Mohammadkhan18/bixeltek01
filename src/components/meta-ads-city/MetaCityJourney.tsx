"use client";

import React, { useState } from "react";
import { AlertTriangle, MapPin, ScanSearch } from "lucide-react";
import type { MetaAdsCityPageData } from "@/data/meta-ads-city/types";
import { CONTAINER, CtaButton, Icon, SectionHeading } from "./primitives";

type Board = MetaAdsCityPageData["journey"]["board"];
type Stage = Board["stages"][number];

const pad = (n: number) => String(n).padStart(2, "0");

/** one white card on the blue board */
function StageCard({
  stage,
  index,
  labels,
  onActive,
  full = false,
  hub,
}: {
  stage: Stage;
  index: number;
  labels: Board["labels"];
  onActive: (i: number | null) => void;
  full?: boolean;
  /** set when this card touches the centre hub: keeps text clear of it */
  hub?: { side: "left" | "right"; pos: "above" | "below" | "mid" };
}) {
  const hideDoodle = hub?.side === "left" && hub.pos !== "above";
  return (
    <article
      tabIndex={0}
      onMouseEnter={() => onActive(index)}
      onMouseLeave={() => onActive(null)}
      onFocus={() => onActive(index)}
      onBlur={() => onActive(null)}
      className={`group relative flex flex-col overflow-hidden rounded-2xl bg-white p-5 text-[#08080C] shadow-[0_18px_40px_-24px_rgba(8,8,12,0.55)] outline-none transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_28px_50px_-24px_rgba(8,8,12,0.65)] focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-blue-700 sm:p-6 ${full ? "md:col-span-2" : ""} ${
        hub ? (hub.side === "left" ? "md:pr-[80px]" : "md:pl-[80px]") : ""
      }`}
    >
      {/* faint line-art icon, like the reference doodles */}
      <Icon
        name={stage.icon}
        className={`pointer-events-none absolute -right-2 -top-2 h-24 w-24 -rotate-6 stroke-[1.1] text-blue-100 transition-colors duration-300 group-hover:text-blue-200 ${
          hideDoodle ? "md:hidden" : ""
        }`}
      />

      <span className="relative inline-flex w-fit items-center rounded-full bg-blue-600 px-3 py-1 font-poppins text-[11px] font-bold uppercase tracking-wider text-white">
        {labels.stage} {pad(index + 1)}
      </span>

      <h3 className="relative mt-4 max-w-[75%] font-inter text-lg font-bold leading-snug tracking-[-0.01em] sm:text-xl">
        {stage.title}
      </h3>

      <div className={`relative mt-4 grid gap-3 ${full ? "md:grid-cols-2 md:gap-6" : ""}`}>
        <div className="border-l-2 border-amber-400 pl-3.5">
          <p className="flex items-center gap-1.5 font-poppins text-[10px] font-bold uppercase tracking-wider text-amber-600">
            <AlertTriangle className="h-3 w-3" /> {labels.leak}
          </p>
          <p className="mt-1.5 font-poppins text-[13px] leading-relaxed text-gray-700">{stage.leak}</p>
        </div>
        <div className="border-l-2 border-blue-500 pl-3.5">
          <p className="flex items-center gap-1.5 font-poppins text-[10px] font-bold uppercase tracking-wider text-blue-600">
            <ScanSearch className="h-3 w-3" /> {labels.check}
          </p>
          <p className="mt-1.5 font-poppins text-[13px] leading-relaxed text-gray-700">{stage.check}</p>
        </div>
      </div>
    </article>
  );
}

/**
 * "Ad → real next step" – hub-and-cards board.
 *
 * The cards sit in a 2-column grid that meets at a centre hub (the "Close Look" layout).
 * Any even number of stages pairs up cleanly; with an odd number the last stage runs full-width
 * under the board, so 3–8 stages all look intentional. Everything is visible at once
 * (no hidden tab content), which is also better for SEO and for people who never click.
 * Hovering / focusing a card makes the hub name that stage.
 */
export default function MetaCityJourney({ data }: { data: MetaAdsCityPageData["journey"] }) {
  const { board } = data;
  const stages = board.stages;
  const n = stages.length;
  const [active, setActive] = useState<number | null>(null);

  if (n === 0) return null;

  const paired = n % 2 === 0 ? n : n - 1;
  const pairedStages = stages.slice(0, paired);
  const lastStage = n % 2 === 1 ? stages[n - 1] : null;
  const shown = active !== null ? stages[active] : null;

  // which paired cards touch the hub, and from which side
  const rows = paired / 2;
  const hubFor = (i: number): { side: "left" | "right"; pos: "above" | "below" | "mid" } | undefined => {
    const row = Math.floor(i / 2);
    const side = i % 2 === 0 ? "left" : "right";
    if (rows % 2 === 1) return row === (rows - 1) / 2 ? { side, pos: "mid" } : undefined;
    if (row === rows / 2 - 1) return { side, pos: "above" };
    if (row === rows / 2) return { side, pos: "below" };
    return undefined;
  };

  return (
    <section id="journey" className="relative overflow-hidden border-t border-gray-200 bg-white pt-20 text-[#08080C] md:pt-28">
      <style>{`
        @keyframes mcSpin { to { transform: rotate(360deg) } }
        @media (prefers-reduced-motion: reduce) { .mc-orbit { animation: none !important } }
      `}</style>
      <div className="mc-dots-light pointer-events-none absolute inset-0 opacity-60 [mask-image:linear-gradient(to_bottom,black,transparent_60%)]" />

      <div className={`${CONTAINER} relative`}>
        {/* ───── story ───── */}
        <div className="grid items-end gap-10 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-7">
            <SectionHeading eyebrow={data.eyebrow} title={data.h2} />
            <div className="mt-7 space-y-4 font-poppins text-base leading-relaxed text-gray-600 md:text-lg">
              {data.body.map((p, i) => (
                <p key={i}>{p}</p>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="flex gap-4 rounded-2xl border border-blue-200/80 bg-blue-50/60 p-5 sm:p-6">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-blue-600 text-white">
                <MapPin className="h-5 w-5" />
              </span>
              <p className="font-poppins text-sm leading-relaxed text-blue-950 sm:text-[15px]">{data.localNote}</p>
            </div>
            <div className="mt-7">
              <CtaButton label={data.cta.label} source="journey" />
            </div>
          </div>
        </div>
      </div>

      {/* ───── board (full-width) ───── */}
      <div className="relative mt-14 w-full overflow-hidden bg-gradient-to-br from-blue-600 via-blue-700 to-indigo-800 px-4 py-12 sm:px-8 sm:py-14 md:mt-16 md:px-12 md:py-16 lg:px-16 lg:py-20">
          <div className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-sky-300/30 blur-3xl" aria-hidden="true" />
          <div className="pointer-events-none absolute -bottom-24 -left-24 h-72 w-72 rounded-full bg-indigo-400/30 blur-3xl" aria-hidden="true" />

          {/* mobile header (hub is desktop-only) */}
          <div className="relative mb-3 flex items-center justify-center gap-2 md:hidden">
            <span className="rounded-full bg-amber-300 px-4 py-1.5 font-poppins text-xs font-bold text-[#08080C]">
              {board.hubLabel}
            </span>
          </div>

          {/* paired cards + hub */}
          <div className="relative">
            <div className="grid gap-3 md:grid-cols-2 md:gap-4">
              {pairedStages.map((s, i) => (
                <StageCard key={s.title} stage={s} index={i} labels={board.labels} onActive={setActive} hub={hubFor(i)} />
              ))}
            </div>

            {/* hub */}
            <div
              className="pointer-events-none absolute left-1/2 top-1/2 z-10 hidden -translate-x-1/2 -translate-y-1/2 md:block"
              aria-hidden={shown ? undefined : true}
            >
              <div className="relative flex h-[128px] w-[128px] items-center justify-center rounded-full border-[8px] border-blue-700 bg-gradient-to-br from-blue-400 to-blue-500 shadow-[0_20px_50px_-10px_rgba(8,8,40,0.6)]">
                <span
                  className="mc-orbit pointer-events-none absolute -inset-[16px] rounded-full border border-dashed border-white/50"
                  style={{ animation: "mcSpin 40s linear infinite" }}
                />
                <div className="px-2 text-center">
                  {shown ? (
                    <>
                      <p className="font-poppins text-[10px] font-bold uppercase tracking-wider text-blue-100">
                        {board.labels.stage} {pad((active ?? 0) + 1)}
                      </p>
                      <p className="mt-1 font-inter text-[13px] font-bold leading-tight text-white">{shown.title}</p>
                    </>
                  ) : (
                    <span
                      className="font-inter text-[14px] font-bold leading-[1.6] text-[#08080C]"
                      style={{ WebkitBoxDecorationBreak: "clone", boxDecorationBreak: "clone" }}
                    >
                      <span
                        className="bg-amber-300 px-1.5 py-0.5"
                        style={{ WebkitBoxDecorationBreak: "clone", boxDecorationBreak: "clone" }}
                      >
                        {board.hubLabel}
                      </span>
                    </span>
                  )}
                </div>
              </div>
            </div>
          </div>

          {/* odd one out runs full-width */}
          {lastStage && (
            <div className="relative mt-3 md:mt-4">
              <div className="grid gap-3 md:grid-cols-2">
                <StageCard stage={lastStage} index={n - 1} labels={board.labels} onActive={setActive} full />
              </div>
            </div>
          )}
      </div>
    </section>
  );
}