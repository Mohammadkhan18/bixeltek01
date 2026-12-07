"use client";
// sections/LocalCollections.tsx
// "Selling from <city>". Each category is a pinned "collection" card with its own
// /collections/<slug> label (a nod to how the store will be structured). Areas are
// drawn as stops on a dashed delivery route that animates in.

import { motion } from "framer-motion";
import { MapPin, Navigation } from "lucide-react";
import type { LocalData } from "../types";
import { Icon, Pin, Reveal, Section, SectionHead, TONES, toneAt, cx } from "./_shared";

const slug = (s: string) => s.toLowerCase().split(/[,&]| and /)[0].trim().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");

/** 6-col bento: first two wide, rest three-up. Works for 3–6 cards. */
const SPAN = ["lg:col-span-3", "lg:col-span-3", "lg:col-span-2", "lg:col-span-2", "lg:col-span-2", "lg:col-span-2"];
const TILT = [-1.4, 1.2, -0.8, 1.4, -1.2, 0.8];

export default function LocalCollections({ data }: { data: LocalData }) {
  const n = data.areas.length;
  return (
    <Section tone="light">
      <SectionHead eyebrow={data.eyebrow} title={data.h2} intro={data.intro} />

      <div className="mt-16 grid gap-x-6 gap-y-10 md:grid-cols-2 lg:grid-cols-6">
        {data.categories.map((c, i) => {
          const tn = TONES[i % TONES.length];
          const t = toneAt(i);
          return (
            <Reveal key={c.title} delay={(i % 3) * 0.08} className={cx(SPAN[i] ?? "lg:col-span-2", i === data.categories.length - 1 && data.categories.length % 2 === 1 && "md:col-span-2 lg:col-span-2")}>
              <article
                className={cx("group relative h-full rounded-3xl border p-6 shadow-[0_30px_60px_-36px_rgba(8,8,12,0.35)] transition-transform duration-300 hover:-translate-y-1.5 md:p-7", t.card)}
                style={{ rotate: `${TILT[i % TILT.length]}deg` }}
              >
                <Pin tone={tn} x={i % 2 ? 64 : 36} />
                <div className="flex items-start justify-between gap-3">
                  <span className={cx("grid h-12 w-12 place-items-center rounded-2xl shadow-lg", t.icon)}><Icon name={c.icon} className="h-5 w-5" /></span>
                  <span className={cx("max-w-[60%] truncate rounded-full border px-2.5 py-1 font-mono text-[10px]", t.chip)}>/collections/{slug(c.title)}</span>
                </div>
                <h3 className="mt-6 font-inter text-xl font-bold leading-snug text-bx-ink">{c.title}</h3>
                <p className={cx("mt-2.5 text-sm leading-relaxed", t.text)}>{c.text}</p>
              </article>
            </Reveal>
          );
        })}
      </div>

      {/* delivery route */}
      <Reveal className="mt-20">
        <div className="relative overflow-hidden rounded-[32px] bg-bx-night p-7 text-white md:p-10">
          <div aria-hidden className="absolute -left-20 -top-20 h-72 w-72 rounded-full bg-bx-primary/40 blur-[100px]" />
          <div aria-hidden className="absolute -bottom-24 right-0 h-72 w-72 rounded-full bg-bx-pink/20 blur-[100px]" />
          <div className="relative grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:items-center">
            <div>
              <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3 py-1.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-white/80">
                <Navigation className="h-3.5 w-3.5 text-bx-pink" /> Service areas
              </span>
              <p className="mt-5 text-base leading-relaxed text-white/75 md:text-lg">{data.areasIntro}</p>
            </div>

            {/* route: horizontal on desktop, vertical on mobile */}
            <div className="relative">
              <svg className="absolute inset-x-0 top-1/2 hidden h-16 w-full -translate-y-1/2 md:block" viewBox="0 0 600 64" preserveAspectRatio="none" aria-hidden>
                <motion.path
                  d="M10 40 C 90 6, 150 60, 220 30 S 360 4, 420 34 S 540 58, 590 22"
                  fill="none" stroke="rgb(var(--bx-pink))" strokeWidth="2" strokeDasharray="6 8" strokeLinecap="round"
                  initial={{ pathLength: 0 }} whileInView={{ pathLength: 1 }} viewport={{ once: true }} transition={{ duration: 2, ease: "easeInOut" }}
                />
              </svg>
              <ul className="relative flex flex-col gap-4 md:flex-row md:items-center md:justify-between md:gap-2">
                {data.areas.map((a, i) => (
                  <motion.li
                    key={a}
                    initial={{ opacity: 0, scale: 0.8 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.3 + (i / Math.max(n, 1)) * 1.6 }}
                    className={cx("flex items-center gap-3 md:flex-col md:gap-2", i % 2 ? "md:translate-y-6" : "md:-translate-y-6")}
                  >
                    <span className="relative grid h-10 w-10 place-items-center rounded-full bg-white text-bx-primary shadow-[0_0_0_6px_rgb(var(--bx-primary)/.35)]">
                      <MapPin className="h-4 w-4" />
                      {i === 0 && <span className="absolute inset-0 animate-pulseRing rounded-full bg-bx-pink/60" />}
                    </span>
                    <span className="whitespace-nowrap rounded-full bg-white/10 px-3 py-1 text-xs font-semibold text-white backdrop-blur">{a}</span>
                  </motion.li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </Reveal>
    </Section>
  );
}
