"use client";
// sections/MeasureDashboard.tsx
// "Measure and grow" as a store analytics dashboard. Each item gets a tile with its
// own mini-visual (funnel, prepaid/COD donut, channel bars, A/B test), chosen by
// position. Visuals are unlabeled shapes: illustrative, never claimed numbers.

import { motion } from "framer-motion";
import { Info } from "lucide-react";
import type { MeasureData } from "../types";
import { Reveal, Section, SectionHead, WindowChrome, cx } from "./_shared";

const grow = (delay = 0) => ({
  initial: { scaleY: 0 }, whileInView: { scaleY: 1 }, viewport: { once: true },
  transition: { duration: 0.8, delay, ease: [0.22, 1, 0.36, 1] as const },
});

function Funnel() {
  const steps = [100, 64, 38, 24];
  const labels = ["View", "Cart", "Checkout", "Paid"];
  return (
    <div className="flex h-28 items-end gap-2">
      {steps.map((h, i) => (
        <div key={i} className="flex h-full flex-1 flex-col items-center justify-end gap-1.5">
          <motion.span {...grow(i * 0.12)} className="w-full origin-bottom rounded-t-lg bg-gradient-to-t from-bx-primary to-violet-400" style={{ height: `${h}%` }} />
          <span className="text-[9px] text-white/45">{labels[i]}</span>
        </div>
      ))}
    </div>
  );
}

function Donut() {
  const arcs = [
    { from: 0, len: 0.6, stroke: "#670EF7" },
    { from: 0.61, len: 0.29, stroke: "rgb(var(--bx-pink))" },
  ];
  return (
    <div className="flex h-28 items-center gap-5">
      <svg viewBox="0 0 96 96" className="h-24 w-24 -rotate-90">
        <circle cx="48" cy="48" r="36" fill="none" stroke="rgba(255,255,255,.08)" strokeWidth="14" />
        {arcs.map((a, i) => (
          <g key={i} style={{ transform: `rotate(${a.from * 360}deg)`, transformOrigin: "48px 48px" }}>
            <motion.circle cx="48" cy="48" r="36" fill="none" stroke={a.stroke} strokeWidth="14"
              initial={{ pathLength: 0 }} whileInView={{ pathLength: a.len }} viewport={{ once: true }} transition={{ duration: 1, delay: i * 0.4 }} />
          </g>
        ))}
      </svg>
      <ul className="space-y-2 text-[10px] text-white/60">
        <li className="flex items-center gap-2"><span className="h-2 w-2 rounded-full bg-bx-primary" />Prepaid</li>
        <li className="flex items-center gap-2"><span className="h-2 w-2 rounded-full bg-bx-pink" />COD</li>
        <li className="flex items-center gap-2"><span className="h-2 w-2 rounded-full bg-white/15" />Returned</li>
      </ul>
    </div>
  );
}

function Channels() {
  const rows = [["Organic", 78], ["Paid social", 56], ["Search ads", 44], ["Direct", 30]] as const;
  return (
    <ul className="flex h-28 flex-col justify-center gap-2.5">
      {rows.map(([l, w], i) => (
        <li key={l} className="flex items-center gap-3 text-[10px] text-white/55">
          <span className="w-16 shrink-0">{l}</span>
          <span className="h-2 flex-1 overflow-hidden rounded-full bg-white/[0.06]">
            <motion.span className="block h-full origin-left rounded-full bg-gradient-to-r from-bx-primary to-bx-pink" style={{ width: `${w}%` }}
              initial={{ scaleX: 0 }} whileInView={{ scaleX: 1 }} viewport={{ once: true }} transition={{ duration: 0.9, delay: i * 0.1 }} />
          </span>
        </li>
      ))}
    </ul>
  );
}

function AbTest() {
  return (
    <div className="grid h-28 grid-cols-2 gap-3">
      {[["A", 52, false], ["B", 80, true]].map(([v, h, win]) => (
        <div key={v as string} className={cx("relative flex flex-col justify-end rounded-xl border p-2.5", win ? "border-emerald-400/40 bg-emerald-400/10" : "border-white/10 bg-white/[0.03]")}>
          <span className="absolute left-2.5 top-2 font-mono text-[10px] text-white/50">Variant {v as string}</span>
          {win && <span className="absolute right-2 top-2 rounded bg-emerald-400/20 px-1.5 py-0.5 text-[8px] font-bold text-emerald-300">Keep</span>}
          <motion.span {...grow(win ? 0.3 : 0)} className={cx("w-full origin-bottom rounded-md", win ? "bg-emerald-400" : "bg-white/25")} style={{ height: `${h as number}%` }} />
        </div>
      ))}
    </div>
  );
}

const VISUALS = [Funnel, Donut, Channels, AbTest];

export default function MeasureDashboard({ data }: { data: MeasureData }) {
  return (
    <Section tone="dark">
      <div aria-hidden className="pointer-events-none absolute left-1/2 top-0 h-[460px] w-[900px] -translate-x-1/2 rounded-full bg-bx-primary/20 blur-[140px]" />
      <SectionHead eyebrow={data.eyebrow} title={data.h2} intro={data.intro} dark align="center" />

      <Reveal delay={0.1} className="relative mt-14">
        <WindowChrome url="analytics · your store · last 30 days" dark>
          <div className="grid gap-px bg-white/10 md:grid-cols-2">
            {data.items.map((it, i) => {
              const V = VISUALS[i % VISUALS.length];
              return (
                <article key={it.title} className="bg-[#15112B] p-6 md:p-7">
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-[10px] uppercase tracking-widest text-white/35">Panel {String(i + 1).padStart(2, "0")}</span>
                    <span className="flex items-center gap-1.5 text-[10px] text-emerald-300"><span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-400" />Tracking</span>
                  </div>
                  <div className="mt-4" aria-hidden><V /></div>
                  <h3 className="mt-5 font-inter text-lg font-bold text-white">{it.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-white/60">{it.text}</p>
                </article>
              );
            })}
          </div>
        </WindowChrome>
      </Reveal>

      <Reveal delay={0.15} className="mx-auto mt-8 flex max-w-3xl items-start gap-3 rounded-2xl border border-white/10 bg-white/[0.04] p-4 text-sm leading-relaxed text-white/60">
        <Info className="mt-0.5 h-4 w-4 shrink-0 text-bx-pink" aria-hidden />
        <p>{data.note}</p>
      </Reveal>
    </Section>
  );
}
