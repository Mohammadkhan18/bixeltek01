"use client";
// sections/PlatformSwitcher.tsx
// "Choosing the platform". A segmented switcher drives an admin-window mock. Each
// platform reads as Best for / Strengths / Watch out. All panels are rendered (inactive
// ones are `hidden`) so every word is crawlable. The Guerr note is a field-note card.

import { useState, type ComponentType } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { AlertTriangle, Sparkles, Target, Code2 } from "lucide-react";
import { SiShopify, SiWoocommerce, SiMedusa } from "react-icons/si";
import type { PlatformData } from "../types";
import { Reveal, Section, SectionHead, WindowChrome, cx } from "./_shared";
import guerrLogo from "@/assets/guerr_logo_black.png";

const BRAND: Record<string, { Icon: ComponentType<{ className?: string }>; grad: string; url: string }> = {
  shopify: { Icon: SiShopify, grad: "from-emerald-400 to-emerald-600", url: "admin.shopify.com/store/your-brand" },
  woocommerce: { Icon: SiWoocommerce, grad: "from-violet-400 to-bx-primary", url: "yourbrand.in/wp-admin/admin.php?page=wc-admin" },
  custom: { Icon: SiMedusa, grad: "from-slate-700 to-bx-ink", url: "admin.yourbrand.in/app/orders" },
};
const fallback = { Icon: Code2, grad: "from-bx-primary to-bx-deep", url: "admin.yourbrand.in" };

const ROWS = [
  { key: "bestFor", label: "Best for", Icon: Target, tone: "bg-bx-soft text-bx-deep" },
  { key: "strengths", label: "Strengths", Icon: Sparkles, tone: "bg-emerald-50 text-emerald-700" },
  { key: "watchOut", label: "Watch out", Icon: AlertTriangle, tone: "bg-amber-50 text-amber-700" },
] as const;

export default function PlatformSwitcher({ data }: { data: PlatformData }) {
  const [active, setActive] = useState(0);

  return (
    <Section tone="light">
      <SectionHead eyebrow={data.eyebrow} title={data.h2} intro={data.intro} align="center" className="max-w-4xl" />

      {/* segmented control */}
      <Reveal delay={0.1} className="mt-12 flex justify-center">
        <div role="tablist" aria-label="Platforms" className="inline-flex max-w-full gap-1 overflow-x-auto rounded-full border border-bx-line bg-bx-tint p-1.5 bx-noscroll">
          {data.platforms.map((p, i) => {
            const B = BRAND[p.id] ?? fallback;
            const on = i === active;
            return (
              <button
                key={p.id}
                role="tab"
                id={`plat-tab-${p.id}`}
                aria-selected={on}
                aria-controls={`plat-panel-${p.id}`}
                onClick={() => setActive(i)}
                className={cx("relative flex shrink-0 items-center gap-2 rounded-full px-4 py-2.5 text-sm font-semibold transition-colors md:px-6", on ? "text-white" : "text-bx-muted hover:text-bx-ink")}
              >
                {on && <motion.span layoutId="platPill" className="absolute inset-0 rounded-full bg-bx-ink shadow-lg" transition={{ type: "spring", stiffness: 380, damping: 32 }} />}
                <B.Icon className={cx("relative h-4", p.id === "woocommerce" ? "w-7" : "w-4")} />
                <span className="relative whitespace-nowrap">{p.name}</span>
              </button>
            );
          })}
        </div>
      </Reveal>

      <div className="relative mx-auto mt-10 max-w-5xl">
        <div aria-hidden className="absolute -inset-x-10 -inset-y-6 rounded-[40px] bg-gradient-to-br from-bx-primary/10 via-bx-pink/10 to-transparent blur-2xl" />
        {data.platforms.map((p, i) => {
          const B = BRAND[p.id] ?? fallback;
          const on = i === active;
          return (
            <div key={p.id} role="tabpanel" id={`plat-panel-${p.id}`} aria-labelledby={`plat-tab-${p.id}`} hidden={!on} className="relative">
              <motion.div initial={false} animate={on ? { opacity: 1, y: 0 } : { opacity: 0, y: 12 }} transition={{ duration: 0.4 }}>
                <WindowChrome url={B.url}>
                  <div className="grid md:grid-cols-[0.8fr_1.2fr]">
                    {/* identity */}
                    <div className={cx("relative overflow-hidden bg-gradient-to-br p-7 text-white md:p-9", B.grad)}>
                      <div aria-hidden className="absolute -right-10 -top-10 h-44 w-44 rounded-full border border-white/20" />
                      <div aria-hidden className="absolute -right-2 -top-2 h-28 w-28 rounded-full border border-white/20" />
                      <span className="grid h-14 w-14 place-items-center rounded-2xl bg-white/15 backdrop-blur"><B.Icon className={cx("h-7", p.id === "woocommerce" ? "w-11" : "w-7")} /></span>
                      <h3 className="mt-6 font-inter text-3xl font-extrabold tracking-tight">{p.name}</h3>
                      <p className="mt-2 font-mono text-[11px] uppercase tracking-widest text-white/60">Option {String(i + 1).padStart(2, "0")} of {String(data.platforms.length).padStart(2, "0")}</p>
                      {p.link && (
                        <a href={p.link.href} className="mt-10 inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-xs font-semibold text-bx-ink transition hover:-translate-y-0.5">
                          {p.link.label} <span aria-hidden>→</span>
                        </a>
                      )}
                    </div>
                    {/* readout */}
                    <dl className="divide-y divide-dashed divide-bx-line">
                      {ROWS.map((r) => (
                        <div key={r.key} className="flex gap-4 p-6 md:p-7">
                          <span className={cx("grid h-10 w-10 shrink-0 place-items-center rounded-xl", r.tone)}><r.Icon className="h-[18px] w-[18px]" /></span>
                          <div>
                            <dt className="text-[11px] font-semibold uppercase tracking-[0.16em] text-bx-muted">{r.label}</dt>
                            <dd className="mt-1.5 text-[15px] leading-relaxed text-bx-ink">{p[r.key]}</dd>
                          </div>
                        </div>
                      ))}
                    </dl>
                  </div>
                </WindowChrome>
              </motion.div>
            </div>
          );
        })}
      </div>

      {/* field note */}
      <Reveal delay={0.1} className="mx-auto mt-10 max-w-5xl">
        <figure className="relative flex flex-col gap-5 overflow-hidden rounded-3xl border border-dashed border-bx-primary/40 bg-bx-tint p-6 md:flex-row md:items-center md:p-7">
          <div className="flex shrink-0 items-center gap-3 md:w-48 md:flex-col md:items-start">
            <span className="rounded-full bg-bx-primary px-3 py-1 text-[10px] font-bold uppercase tracking-widest text-white">Field note</span>
            <span className="rounded-xl bg-white px-3 py-2 shadow-sm"><Image src={guerrLogo} alt="Guerr" className="h-9 w-auto" /></span>
          </div>
          <blockquote className="text-[15px] leading-relaxed text-bx-ink/85">{data.guerrNote}</blockquote>
        </figure>
      </Reveal>
    </Section>
  );
}
