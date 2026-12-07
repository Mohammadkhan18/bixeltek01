"use client";
// sections/CostReceipt.tsx
// "Cost and timeline" as paperwork. Build factors print as line items on a store
// receipt whose total reads "estimated after scoping" (the no-promise line is the
// stamp). Running costs sit on a recurring card. What-to-send is a packing slip the
// visitor can tick off before booking.

import { useState } from "react";
import { motion } from "framer-motion";
import { Check, ClipboardList, Repeat, Stamp } from "lucide-react";
import type { CostData } from "../types";
import { BookButton, Reveal, Section, SectionHead, cx, type OnBook } from "./_shared";

export default function CostReceipt({ data, onBook }: { data: CostData; onBook: OnBook }) {
  const [ticked, setTicked] = useState<boolean[]>(() => data.sendList.map(() => false));
  const done = ticked.filter(Boolean).length;
  const all = done === data.sendList.length;

  return (
    <Section tone="light">
      <SectionHead eyebrow={data.eyebrow} title={data.h2} intro={data.intro} />

      <div className="mt-14 grid gap-8 lg:grid-cols-[1.1fr_0.9fr] lg:gap-10">
        {/* ───── receipt ───── */}
        <Reveal>
          <div className="relative">
            <div aria-hidden className="absolute inset-x-6 -bottom-4 top-6 rounded-3xl bg-bx-primary/10 blur-2xl" />
            <div className="relative rounded-t-3xl border border-b-0 border-bx-line bg-white px-6 pb-8 pt-7 font-poppins md:px-9">
              <div className="flex items-center justify-between border-b-2 border-dashed border-bx-line pb-5">
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-bx-muted">Estimate · draft</p>
                  <h3 className="mt-1 font-inter text-xl font-extrabold text-bx-ink">{data.buildTitle}</h3>
                </div>
                <span className="grid h-11 w-11 place-items-center rounded-2xl bg-bx-soft text-bx-primary"><ClipboardList className="h-5 w-5" /></span>
              </div>

              <ol className="divide-y divide-dashed divide-bx-line">
                {data.buildFactors.map((f, i) => (
                  <li key={f.title} className="py-4">
                    <div className="flex items-baseline gap-2">
                      <span className="font-mono text-[11px] text-bx-muted">{String(i + 1).padStart(2, "0")}</span>
                      <span className="font-inter text-[15px] font-bold text-bx-ink">{f.title}</span>
                      <span aria-hidden className="mx-1 flex-1 translate-y-[-3px] border-b border-dotted border-bx-muted/40" />
                      <span className="font-mono text-[11px] uppercase tracking-wider text-bx-deep">Scoped</span>
                    </div>
                    <p className="mt-1.5 pl-7 text-sm leading-relaxed text-bx-muted">{f.text}</p>
                  </li>
                ))}
              </ol>

              <div className="mt-2 flex items-center justify-between border-t-2 border-bx-ink pt-4">
                <span className="font-mono text-xs font-bold uppercase tracking-[0.2em] text-bx-ink">Total</span>
                <span className="font-inter text-sm font-bold text-bx-deep">Estimated after scoping</span>
              </div>

              <motion.div
                initial={{ opacity: 0, scale: 1.4, rotate: -14 }}
                whileInView={{ opacity: 1, scale: 1, rotate: -6 }}
                viewport={{ once: true }}
                transition={{ type: "spring", stiffness: 260, damping: 18, delay: 0.3 }}
                className="mt-7 rounded-2xl border-2 border-dashed border-rose-400/70 bg-rose-50/60 p-4 text-rose-700"
              >
                <p className="flex items-center gap-2 font-mono text-[10px] font-bold uppercase tracking-[0.2em]"><Stamp className="h-3.5 w-3.5" />No guesswork</p>
                <p className="mt-1.5 text-sm leading-relaxed">{data.noPromise}</p>
              </motion.div>
            </div>
            <div aria-hidden className="relative h-3 bg-[radial-gradient(circle_at_10px_12px,transparent_7px,#fff_7.5px)] [background-size:20px_12px]" />
          </div>
        </Reveal>

        <div className="flex flex-col gap-8">
          {/* ───── recurring ───── */}
          <Reveal delay={0.1}>
            <div className="relative overflow-hidden rounded-3xl bg-bx-night p-6 text-white md:p-7">
              <div aria-hidden className="absolute -right-16 -top-16 h-52 w-52 rounded-full bg-bx-primary/40 blur-3xl" />
              <div className="relative">
                <div className="flex items-center gap-3">
                  <span className="grid h-10 w-10 place-items-center rounded-xl bg-white/10 text-bx-pink"><Repeat className="h-5 w-5" /></span>
                  <h3 className="font-inter text-lg font-bold">{data.runTitle}</h3>
                </div>
                <p className="mt-3 text-sm leading-relaxed text-white/60">{data.runText}</p>
                <ul className="mt-5 grid grid-cols-2 gap-2">
                  {data.runItems.map((r) => (
                    <li key={r} className="flex items-center gap-2 rounded-xl border border-white/10 bg-white/[0.05] px-3 py-2.5 text-xs font-medium text-white/80">
                      <Repeat className="h-3 w-3 shrink-0 text-bx-pink" aria-hidden />{r}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </Reveal>

          {/* ───── packing slip ───── */}
          <Reveal delay={0.15} className="flex-1">
            <div className="h-full rounded-3xl border-2 border-dashed border-bx-primary/30 bg-bx-tint p-6 md:p-7">
              <div className="flex items-center justify-between gap-3">
                <h3 className="font-inter text-lg font-bold text-bx-ink">{data.sendTitle}</h3>
                <span className="shrink-0 rounded-full bg-white px-2.5 py-1 font-mono text-[10px] font-bold text-bx-deep">{done}/{data.sendList.length}</span>
              </div>
              <ul className="mt-4 space-y-1.5">
                {data.sendList.map((s, i) => (
                  <li key={s}>
                    <button
                      type="button"
                      role="checkbox"
                      aria-checked={ticked[i]}
                      onClick={() => setTicked((t) => t.map((v, j) => (j === i ? !v : v)))}
                      className="flex w-full items-center gap-3 rounded-xl px-2 py-1.5 text-left text-sm transition hover:bg-white"
                    >
                      <span className={cx("grid h-5 w-5 shrink-0 place-items-center rounded-md border-2 transition-all", ticked[i] ? "border-bx-primary bg-bx-primary text-white" : "border-bx-muted/40 text-transparent")}>
                        <Check className="h-3 w-3" strokeWidth={3.5} />
                      </span>
                      <span className={cx("transition-colors", ticked[i] ? "text-bx-muted line-through decoration-bx-primary/40" : "text-bx-ink")}>{s}</span>
                    </button>
                  </li>
                ))}
              </ul>
              <div className="mt-6">
                <BookButton label={data.cta.label} source={data.cta.source} onBook={onBook} variant={all ? "primary" : "ink"} />
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </Section>
  );
}
