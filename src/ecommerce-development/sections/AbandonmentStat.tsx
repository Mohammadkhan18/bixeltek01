"use client";
// sections/AbandonmentStat.tsx
// "Why online stores underperform". A 100-cart waffle: every cell is a started cart,
// and `stat.value` of them drain out as the section scrolls into view, with a live
// counter. Shopper reasons render as checkout "error toasts"; India frictions as
// pinned pastel notes.

import { useEffect, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { ShoppingCart, XCircle } from "lucide-react";
import type { UnderperformData } from "../types";
import { BookButton, Eyebrow, Pin, Reveal, Section, TONES, toneAt, cx, type OnBook } from "./_shared";

function useCountUp(target: number, run: boolean, ms = 1800) {
  const [v, setV] = useState(0);
  useEffect(() => {
    if (!run) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) { setV(target); return; }
    let raf = 0; const t0 = performance.now();
    const tick = (t: number) => {
      const p = Math.min((t - t0) / ms, 1);
      setV(Math.round(target * (1 - Math.pow(1 - p, 3))));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [run, target, ms]);
  return v;
}

export default function AbandonmentStat({ data, onBook }: { data: UnderperformData; onBook: OnBook }) {
  const ref = useRef<HTMLDivElement>(null);
  const seen = useInView(ref, { once: true, amount: 0.4 });
  const pct = Math.max(0, Math.min(100, Math.round(data.stat.value)));
  const n = useCountUp(pct, seen);
  const kept = 100 - pct;

  return (
    <Section tone="light">
      <div aria-hidden className="bx-dot-bg pointer-events-none absolute -left-10 top-10 h-64 w-64 opacity-60 [mask-image:radial-gradient(circle,black,transparent_70%)]" />
      <div className="grid items-start gap-14 lg:grid-cols-[0.95fr_1.05fr] lg:gap-16">
        {/* ───── waffle ───── */}
        <Reveal className="lg:sticky lg:top-28">
          <div ref={ref} className="relative rounded-[32px] border border-bx-line bg-white p-6 shadow-[0_40px_80px_-44px_rgb(var(--bx-primary)/.55)] md:p-8">
            <div className="flex items-center justify-between">
              <span className="inline-flex items-center gap-2 rounded-full bg-bx-tint px-3 py-1.5 text-[11px] font-semibold text-bx-deep">
                <ShoppingCart className="h-3.5 w-3.5" /> 100 carts started
              </span>
              <span className="text-[11px] font-medium text-bx-muted">1 cell = 1 cart</span>
            </div>

            <div className="mt-6 grid grid-cols-10 gap-1.5 md:gap-2" role="img" aria-label={`${pct}${data.stat.suffix} ${data.stat.label}`}>
              {Array.from({ length: 100 }, (_, i) => {
                const lost = i >= kept;
                return (
                  <span
                    key={i}
                    className={cx(
                      "aspect-square rounded-[5px] transition-all duration-500",
                      !seen && "bg-bx-primary",
                      seen && !lost && "bg-bx-primary",
                      seen && lost && "scale-[0.72] border border-dashed border-rose-300 bg-rose-50"
                    )}
                    style={{ transitionDelay: seen ? `${(i - kept) * 14 + 200}ms` : "0ms" }}
                  />
                );
              })}
            </div>

            <div className="mt-7 flex items-end justify-between gap-4 border-t border-dashed border-bx-line pt-6">
              <div>
                <p className="font-inter text-6xl font-extrabold leading-none tracking-tight text-bx-ink tabular-nums md:text-7xl">
                  {n}<span className="text-rose-500">{data.stat.suffix}</span>
                </p>
                <p className="mt-2 max-w-[16rem] text-sm font-medium text-bx-muted">{data.stat.label}</p>
              </div>
              <div className="space-y-1.5 text-right text-[11px] font-medium">
                <p className="flex items-center justify-end gap-1.5 text-bx-ink"><span className="h-2.5 w-2.5 rounded-[3px] bg-bx-primary" />Completed</p>
                <p className="flex items-center justify-end gap-1.5 text-rose-600"><span className="h-2.5 w-2.5 rounded-[3px] border border-dashed border-rose-300 bg-rose-50" />Abandoned</p>
              </div>
            </div>
          </div>
          <p className="mt-4 text-center text-xs text-bx-muted">
            Source: <span className="font-semibold text-bx-ink">{data.stat.source}</span> · {data.stat.sourceNote}
          </p>
        </Reveal>

        {/* ───── copy ───── */}
        <div>
          <Reveal>
            <Eyebrow>{data.eyebrow}</Eyebrow>
            <h2 className="mt-5 font-inter text-3xl font-bold leading-[1.15] tracking-tight text-bx-ink md:text-4xl lg:text-5xl">{data.h2}</h2>
            <p className="mt-5 text-base leading-relaxed text-bx-muted md:text-lg">{data.body[0]}</p>
          </Reveal>

          {/* reasons as checkout error toasts */}
          <Reveal delay={0.1} className="mt-8">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-bx-muted">Reasons shoppers give most often</p>
            <ul className="mt-3 space-y-2">
              {data.globalReasons.map((r, i) => (
                <motion.li
                  key={r}
                  initial={{ opacity: 0, x: 24 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.08 * i, duration: 0.45 }}
                  className="flex items-center gap-3 rounded-xl border border-rose-100 bg-gradient-to-r from-rose-50 to-white px-4 py-2.5 text-sm text-bx-ink shadow-[0_10px_24px_-20px_rgba(225,29,72,0.6)]"
                  style={{ marginLeft: `${(i % 3) * 14}px` }}
                >
                  <XCircle className="h-4 w-4 shrink-0 text-rose-500" aria-hidden />
                  <span className="font-medium">{r}</span>
                  <span className="ml-auto hidden font-mono text-[10px] uppercase tracking-wider text-rose-400 md:inline">exit</span>
                </motion.li>
              ))}
            </ul>
          </Reveal>

          {/* India frictions as pinned notes */}
          <Reveal delay={0.15} className="mt-10">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-bx-deep">How it shows up in India</p>
            <div className="mt-5 grid gap-5 md:grid-cols-2">
              {data.indiaFrictions.map((f, i) => {
                const t = toneAt(i + 1);
                return (
                  <div
                    key={f.title}
                    className={cx("relative rounded-2xl border p-5 shadow-[0_26px_50px_-30px_rgba(8,8,12,0.35)] transition-transform duration-300 hover:-translate-y-1 hover:rotate-0", t.card)}
                    style={{ rotate: `${i % 2 ? 1.2 : -1.2}deg` }}
                  >
                    <Pin tone={TONES[(i + 1) % TONES.length]} x={i % 2 ? 62 : 38} />
                    <p className="font-inter text-[15px] font-bold text-bx-ink">{f.title}</p>
                    <p className={cx("mt-1.5 text-sm leading-relaxed", t.text)}>{f.text}</p>
                  </div>
                );
              })}
            </div>
          </Reveal>

          <Reveal delay={0.2}>
            {data.body[1] && (
              <p className="mt-10 border-l-2 border-bx-primary pl-4 text-base leading-relaxed text-bx-ink/80">{data.body[1]}</p>
            )}
            <div className="mt-7"><BookButton label={data.cta.label} source={data.cta.source} onBook={onBook} variant="ink" /></div>
          </Reveal>
        </div>
      </div>
    </Section>
  );
}
