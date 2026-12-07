"use client";
// sections/RebuildSignalsBento.tsx
// "When to build or rebuild" as a self-check. Visitors tick the signals that sound like
// their business; a store-health gauge on the left swings with each tick and the copy
// below it shifts from "fix" to "review a rebuild". Every signal's text stays in the DOM.

import { useState } from "react";
import { motion } from "framer-motion";
import { Check } from "lucide-react";
import type { SignalsData } from "../types";
import { BookButton, Icon, Reveal, Section, SectionHead, cx, type OnBook } from "./_shared";

function verdict(n: number, total: number) {
  if (n === 0) return "Tick the signals that sound like your store.";
  if (n / total < 0.5) return "A few signals. A focused fix may be all you need.";
  return "Several signals. A rebuild is worth reviewing.";
}

function Gauge({ n, total }: { n: number; total: number }) {
  const p = total ? n / total : 0;
  const R = 92, L = Math.PI * R; // half-circle length
  return (
    <svg viewBox="0 0 220 130" className="w-full" aria-hidden>
      <defs>
        <linearGradient id="ecomSignalGauge" x1="0" x2="1">
          <stop offset="0" stopColor="#34D399" />
          <stop offset=".55" stopColor="#A78BFA" />
          <stop offset="1" stopColor="#670EF7" />
        </linearGradient>
      </defs>
      <path d="M18 116 A92 92 0 0 1 202 116" fill="none" stroke="rgb(var(--bx-line))" strokeWidth="16" strokeLinecap="round" />
      <path
        d="M18 116 A92 92 0 0 1 202 116" fill="none" stroke="url(#ecomSignalGauge)" strokeWidth="16" strokeLinecap="round"
        strokeDasharray={L} strokeDashoffset={L * (1 - p)} style={{ transition: "stroke-dashoffset .7s cubic-bezier(.2,.8,.2,1)" }}
      />
      {Array.from({ length: total + 1 }, (_, i) => {
        const a = Math.PI - (i / total) * Math.PI;
        return <circle key={i} cx={110 + Math.cos(a) * 70} cy={116 - Math.sin(a) * 70} r="2.5" fill={i <= n ? "#670EF7" : "rgb(var(--bx-line))"} />;
      })}
      <g style={{ transform: `rotate(${-90 + p * 180}deg)`, transformOrigin: "110px 116px", transition: "transform .7s cubic-bezier(.2,.8,.2,1)" }}>
        <line x1="110" y1="116" x2="110" y2="48" stroke="rgb(var(--bx-ink))" strokeWidth="4" strokeLinecap="round" />
      </g>
      <circle cx="110" cy="116" r="9" fill="rgb(var(--bx-ink))" />
      <circle cx="110" cy="116" r="3.5" fill="#fff" />
    </svg>
  );
}

export default function RebuildSignalsBento({ data, onBook }: { data: SignalsData; onBook: OnBook }) {
  const [picked, setPicked] = useState<boolean[]>(() => data.items.map(() => false));
  const n = picked.filter(Boolean).length;
  const toggle = (i: number) => setPicked((p) => p.map((v, j) => (j === i ? !v : v)));

  return (
    <Section tone="tint">
      <div aria-hidden className="bx-grid-bg pointer-events-none absolute inset-0 [mask-image:radial-gradient(ellipse_at_top_right,black_10%,transparent_60%)]" />
      <div className="grid gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
        {/* ───── heading + gauge ───── */}
        <div className="lg:sticky lg:top-28 lg:self-start">
          <SectionHead eyebrow={data.eyebrow} title={data.h2} intro={data.intro} />
          <Reveal delay={0.1} className="mt-10">
            <div className="relative overflow-hidden rounded-[28px] border border-bx-line bg-white p-6 shadow-[0_30px_70px_-40px_rgb(var(--bx-primary)/.5)]">
              <div className="flex items-center justify-between">
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-bx-muted">Store self-check</p>
                <span className="rounded-full bg-bx-soft px-2.5 py-1 font-inter text-xs font-bold text-bx-deep tabular-nums">{n}/{data.items.length}</span>
              </div>
              <div className="mx-auto mt-3 max-w-[280px]"><Gauge n={n} total={data.items.length} /></div>
              <motion.p key={verdict(n, data.items.length)} initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} className="text-center font-inter text-base font-bold text-bx-ink" aria-live="polite">
                {verdict(n, data.items.length)}
              </motion.p>
              <p className="mt-3 text-center text-sm leading-relaxed text-bx-muted">{data.outro}</p>
              {data.cta && (
                <div className="mt-5 flex justify-center"><BookButton label={data.cta.label} source={data.cta.source} onBook={onBook} /></div>
              )}
            </div>
          </Reveal>
        </div>

        {/* ───── tickable signals ───── */}
        <ul className="space-y-4">
          {data.items.map((it, i) => {
            const on = picked[i];
            return (
              <motion.li
                key={it.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.5, delay: i * 0.06, ease: [0.22, 1, 0.36, 1] }}
              >
                  <button
                    type="button"
                    role="checkbox"
                    aria-checked={on}
                    onClick={() => toggle(i)}
                    className={cx(
                      "group relative flex w-full items-start gap-4 overflow-hidden rounded-3xl border p-5 text-left transition-all duration-300 md:gap-5 md:p-6",
                      on
                        ? "border-bx-primary bg-white shadow-[0_24px_60px_-30px_rgb(var(--bx-primary)/.7)]"
                        : "border-bx-line bg-white/70 hover:-translate-y-0.5 hover:border-bx-primary/40 hover:bg-white"
                    )}
                  >
                    <span aria-hidden className={cx("absolute inset-y-0 left-0 w-1 transition-colors", on ? "bg-bx-primary" : "bg-transparent")} />
                    <span className={cx("grid h-12 w-12 shrink-0 place-items-center rounded-2xl transition-colors", on ? "bg-bx-primary text-white" : "bg-bx-soft text-bx-primary")}>
                      <Icon name={it.icon} className="h-5 w-5" />
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="flex items-start justify-between gap-3">
                        <span className="font-inter text-base font-bold leading-snug text-bx-ink md:text-lg">{it.title}</span>
                        <span className={cx("mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-lg border-2 transition-all", on ? "border-bx-primary bg-bx-primary text-white" : "border-bx-line text-transparent group-hover:border-bx-primary/50")}>
                          <Check className="h-3.5 w-3.5" strokeWidth={3} />
                        </span>
                      </span>
                      <span className="mt-2 block text-sm leading-relaxed text-bx-muted">{it.text}</span>
                      <span className="mt-3 inline-block font-mono text-[10px] uppercase tracking-widest text-bx-muted/70">Signal {String(i + 1).padStart(2, "0")}</span>
                    </span>
                  </button>
              </motion.li>
            );
          })}
        </ul>
      </div>
    </Section>
  );
}
