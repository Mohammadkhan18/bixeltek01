"use client";
// sections/ScopeBlueprint.tsx
// "What a store build includes" as an architect's blueprint. A wireframe of a store
// (URL bar, filters, product grid, phone, admin, integrations, migration, security)
// sits on a blueprint grid; hovering or tapping an item lights its zone. Zones are
// matched by the item's `icon`, so cities can reorder or drop items freely.

import { useState, type ReactNode } from "react";
import { motion } from "framer-motion";
import { ArrowRight, Lock, Zap } from "lucide-react";
import type { IconName, ScopeData } from "../types";
import { BookButton, Icon, Reveal, Section, SectionHead, TextLink, cx, type OnBook } from "./_shared";

function Zone({
  id, active, n, className, children,
}: { id: IconName; active: IconName | null; n?: number; className?: string; children: ReactNode }) {
  const on = active === id;
  const dim = active !== null && !on;
  return (
    <div
      className={cx(
        "absolute rounded-xl transition-all duration-500",
        on && "z-20 ring-2 ring-bx-pink/80 shadow-[0_0_0_6px_rgb(var(--bx-primary)/.25),0_20px_60px_-10px_rgb(var(--bx-primary)/.8)]",
        dim && "opacity-30 saturate-0",
        className
      )}
    >
      {n !== undefined && (
        <span className={cx("absolute -left-2.5 -top-2.5 z-10 grid h-6 w-6 place-items-center rounded-full font-inter text-[10px] font-bold transition-colors", on ? "bg-bx-pink text-bx-night" : "bg-white text-bx-night")}>
          {n}
        </span>
      )}
      {children}
    </div>
  );
}

const line = "rounded-full bg-white/20";

function Blueprint({ active, nums }: { active: IconName | null; nums: Partial<Record<IconName, number>> }) {
  const z = (id: IconName) => ({ id, active, n: nums[id] });
  return (
    <div className="relative aspect-[5/4.4] w-full font-poppins" aria-hidden>
      {/* migration: ghost of the old store */}
      <Zone {...z("route")} className="left-0 top-0 w-[28%] border border-dashed border-white/30 bg-white/[0.03] p-2.5">
        <p className="truncate text-[9px] text-white/50">old-store.com</p>
        <div className="mt-2 space-y-1.5"><div className={cx(line, "h-1.5 w-4/5")} /><div className={cx(line, "h-1.5 w-3/5")} /></div>
        <ArrowRight className="absolute -bottom-5 right-3 h-5 w-5 rotate-45 text-bx-pink" />
      </Zone>

      {/* main window */}
      <div className="absolute left-[4%] top-[17%] h-[56%] w-[68%] rounded-2xl border border-white/20 bg-[#171233]/90 p-3">
        {/* URL / SEO */}
        <Zone {...z("search")} className="left-3 right-3 top-3 flex items-center gap-2 border border-white/15 bg-white/5 px-2.5 py-1.5">
          <span className="h-2 w-2 rounded-full bg-emerald-400" />
          <span className="truncate text-[9px] text-white/60">yourstore.in/collections/handloom-sarees</span>
        </Zone>
        {/* catalogue: filters + grid */}
        <Zone {...z("database")} className="bottom-3 left-3 right-3 top-12 flex gap-2.5 p-1.5">
          <div className="w-[26%] space-y-2 rounded-lg border border-white/10 p-2">
            {[70, 55, 80, 45, 60].map((w, i) => (
              <div key={i} className="flex items-center gap-1.5"><span className="h-2 w-2 rounded-[3px] border border-white/40" /><span className={cx(line, "h-1.5")} style={{ width: `${w}%` }} /></div>
            ))}
          </div>
          <div className="grid flex-1 grid-cols-3 gap-2">
            {Array.from({ length: 6 }, (_, i) => (
              <div key={i} className="rounded-lg border border-white/10 p-1.5">
                <div className="aspect-square rounded-md bg-gradient-to-br from-bx-primary/40 to-bx-pink/20" />
                <div className={cx(line, "mt-1.5 h-1 w-4/5")} />
                <div className="mt-1 h-1 w-2/5 rounded-full bg-bx-pink/50" />
              </div>
            ))}
          </div>
        </Zone>
      </div>

      {/* performance + security */}
      <Zone {...z("shield")} className="right-[20%] top-[3%] flex items-center gap-2 border border-white/15 bg-[#171233] px-3 py-2">
        <Lock className="h-3.5 w-3.5 text-emerald-400" />
        <span className="text-[10px] text-white/70">HTTPS</span>
        <span className="h-3 w-px bg-white/20" />
        <Zap className="h-3.5 w-3.5 text-amber-300" />
        <span className="text-[10px] text-white/70">Cached</span>
      </Zone>

      {/* integrations */}
      <Zone {...z("plug")} className="right-0 top-[4%] flex w-[17%] flex-col gap-2 p-1">
        {["ERP", "CRM", "Email", "WhatsApp"].map((s) => (
          <span key={s} className="relative rounded-lg border border-white/15 bg-white/5 px-2 py-1.5 text-center text-[9px] font-semibold text-white/75">
            <span className="absolute -left-[38%] top-1/2 h-px w-[38%] bg-bx-pink/60" />
            {s}
          </span>
        ))}
      </Zone>

      {/* admin */}
      <Zone {...z("package")} className="bottom-0 left-[4%] w-[42%] border border-white/15 bg-[#0B0918] p-2.5">
        <p className="text-[9px] font-semibold text-white/70">Orders</p>
        <div className="mt-1.5 space-y-1.5">
          {["Paid", "Packed", "COD"].map((s, i) => (
            <div key={s} className="flex items-center justify-between gap-2">
              <span className={cx(line, "h-1.5 w-1/2")} />
              <span className={cx("rounded-full px-1.5 py-0.5 text-[8px] font-semibold", i === 0 ? "bg-emerald-400/20 text-emerald-300" : i === 1 ? "bg-bx-primary/30 text-violet-200" : "bg-amber-400/20 text-amber-200")}>{s}</span>
            </div>
          ))}
        </div>
      </Zone>

      {/* mobile */}
      <Zone {...z("smartphone")} className="bottom-0 right-[1%] h-[50%] w-[21%] rounded-[18px] border-[3px] border-white/40 bg-[#171233] p-1.5">
        <div className="mx-auto h-1.5 w-8 rounded-full bg-white/30" />
        <div className="mt-2 aspect-square rounded-lg bg-gradient-to-br from-bx-primary/60 to-bx-pink/40" />
        <div className={cx(line, "mt-2 h-1.5 w-4/5")} />
        <div className={cx(line, "mt-1 h-1.5 w-1/2")} />
        <div className="absolute inset-x-1.5 bottom-1.5 rounded-md bg-bx-primary py-1 text-center text-[8px] font-semibold text-white">Buy now</div>
      </Zone>
    </div>
  );
}

export default function ScopeBlueprint({ data, onBook }: { data: ScopeData; onBook: OnBook }) {
  const [active, setActive] = useState<IconName | null>(data.items[0]?.icon ?? null);
  const nums = Object.fromEntries(data.items.map((it, i) => [it.icon, i + 1])) as Partial<Record<IconName, number>>;

  return (
    <Section tone="dark">
      <div aria-hidden className="pointer-events-none absolute inset-0 opacity-[0.08] [background-image:linear-gradient(white_1px,transparent_1px),linear-gradient(90deg,white_1px,transparent_1px),linear-gradient(rgba(255,255,255,.5)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,.5)_1px,transparent_1px)] [background-size:120px_120px,120px_120px,24px_24px,24px_24px]" />
      <div aria-hidden className="pointer-events-none absolute -right-40 top-20 h-[520px] w-[520px] rounded-full bg-bx-primary/25 blur-[140px]" />

      <SectionHead eyebrow={data.eyebrow} title={data.h2} intro={data.intro} dark />

      <div className="mt-14 grid gap-10 lg:grid-cols-[1fr_1.1fr] lg:gap-14">
        {/* list */}
        <ol className="space-y-2">
          {data.items.map((it, i) => {
            const on = active === it.icon;
            return (
              <li key={it.title}>
                <button
                  type="button"
                  onMouseEnter={() => setActive(it.icon)}
                  onFocus={() => setActive(it.icon)}
                  onClick={() => setActive(it.icon)}
                  aria-pressed={on}
                  className={cx("group w-full rounded-2xl border p-4 text-left transition-all duration-300 md:p-5", on ? "border-bx-pink/40 bg-white/[0.07]" : "border-transparent hover:bg-white/[0.04]")}
                >
                  <span className="flex items-center gap-4">
                    <span className={cx("font-mono text-xs tabular-nums transition-colors", on ? "text-bx-pink" : "text-white/35")}>{String(i + 1).padStart(2, "0")}</span>
                    <span className={cx("grid h-10 w-10 shrink-0 place-items-center rounded-xl transition-colors", on ? "bg-bx-primary text-white" : "bg-white/5 text-white/70")}>
                      <Icon name={it.icon} className="h-[18px] w-[18px]" />
                    </span>
                    <span className="font-inter text-base font-bold text-white md:text-lg">{it.title}</span>
                  </span>
                  <motion.span
                    initial={false}
                    animate={{ height: on ? "auto" : 0, opacity: on ? 1 : 0 }}
                    transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                    className="block overflow-hidden pl-[4.6rem]"
                  >
                    <span className="block pt-2 text-sm leading-relaxed text-white/65">{it.text}</span>
                  </motion.span>
                </button>
                {it.link && (
                  <div className="pb-2 pl-[5.6rem] pt-1 text-sm"><TextLink href={it.link.href} dark>{it.link.label}</TextLink></div>
                )}
              </li>
            );
          })}
        </ol>

        {/* blueprint */}
        <Reveal className="lg:sticky lg:top-28 lg:self-start">
          <div className="relative rounded-[28px] border border-white/10 bg-white/[0.02] p-5 md:p-8">
            <div className="mb-5 flex items-center justify-between font-mono text-[10px] uppercase tracking-widest text-white/40">
              <span>Store blueprint · v1</span>
              <span>{data.items.length} systems</span>
            </div>
            <Blueprint active={active} nums={nums} />
          </div>
        </Reveal>
      </div>

      <Reveal className="mt-12 flex flex-col items-start justify-between gap-6 rounded-3xl border border-white/10 bg-white/[0.04] p-6 md:flex-row md:items-center md:p-7">
        <p className="max-w-2xl text-sm leading-relaxed text-white/60">{data.note}</p>
        <BookButton label={data.cta.label} source={data.cta.source} onBook={onBook} variant="white" className="shrink-0" />
      </Reveal>
    </Section>
  );
}
