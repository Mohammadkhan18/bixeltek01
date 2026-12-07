"use client";
// sections/IndiaCheckoutSim.tsx
// "Built for how India pays and ships" as a checkout simulator. Each item drives a
// phone screen (UPI retry, COD OTP, pincode check, GST invoice, WhatsApp update),
// matched by `icon`. Auto-advances until the visitor takes over. Screen values are
// illustrative UI, never claims.

import { useEffect, useState, type ReactNode } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { CheckCircle2, CreditCard, Landmark, MapPin, RotateCcw, Smartphone, Wallet as WalletIcon } from "lucide-react";
import { SiWhatsapp } from "react-icons/si";
import type { IconName, IndiaData } from "../types";
import { Icon, Reveal, Section, SectionHead, cx } from "./_shared";

/* ───────── screens ───────── */
function Upi() {
  const rows = [
    { I: Smartphone, l: "UPI", s: "Any UPI app", on: true },
    { I: CreditCard, l: "Cards", s: "Debit / credit" },
    { I: Landmark, l: "Net banking", s: "All major banks" },
    { I: WalletIcon, l: "Wallets", s: "Popular wallets" },
  ];
  return (
    <>
      <p className="font-inter text-sm font-bold">Choose payment</p>
      <div className="mt-3 rounded-xl border border-rose-200 bg-rose-50 p-2.5">
        <p className="text-[10px] font-semibold text-rose-700">Payment didn’t go through</p>
        <p className="text-[9px] text-rose-600/80">No money was taken. Try again or pick another method.</p>
        <span className="mt-2 inline-flex items-center gap-1 rounded-md bg-rose-600 px-2 py-1 text-[9px] font-semibold text-white"><RotateCcw className="h-2.5 w-2.5" />Retry UPI</span>
      </div>
      <ul className="mt-3 space-y-2">
        {rows.map((r) => (
          <li key={r.l} className={cx("flex items-center gap-2.5 rounded-xl border p-2.5", r.on ? "border-bx-primary bg-bx-soft" : "border-bx-line")}>
            <r.I className={cx("h-4 w-4", r.on ? "text-bx-primary" : "text-bx-muted")} />
            <span className="flex-1"><span className="block text-[11px] font-semibold">{r.l}</span><span className="block text-[9px] text-bx-muted">{r.s}</span></span>
            <span className={cx("h-3.5 w-3.5 rounded-full border-2", r.on ? "border-bx-primary bg-bx-primary shadow-[inset_0_0_0_2px_#fff]" : "border-bx-line")} />
          </li>
        ))}
      </ul>
    </>
  );
}

function Cod() {
  return (
    <>
      <p className="font-inter text-sm font-bold">Confirm cash on delivery</p>
      <p className="mt-1 text-[10px] text-bx-muted">Enter the code sent to ••••• ••301</p>
      <div className="mt-4 flex justify-between gap-1.5">
        {["4", "8", "1", "", "", ""].map((d, i) => (
          <span key={i} className={cx("grid h-10 flex-1 place-items-center rounded-lg border font-inter text-base font-bold", d ? "border-bx-primary bg-bx-soft" : i === 3 ? "border-bx-primary" : "border-bx-line")}>
            {d}{i === 3 && <span className="h-4 w-px animate-pulse bg-bx-primary" />}
          </span>
        ))}
      </div>
      <div className="mt-4 rounded-xl bg-gradient-to-r from-emerald-50 to-emerald-100/60 p-3">
        <p className="text-[10px] font-semibold text-emerald-800">Pay online instead?</p>
        <p className="text-[9px] text-emerald-700/80">Prepaid orders skip the COD fee.</p>
      </div>
      <div className="mt-3 flex items-center justify-between rounded-xl border border-bx-line p-2.5 text-[10px]"><span className="text-bx-muted">COD available up to</span><span className="font-semibold">order limit</span></div>
    </>
  );
}

function Ship() {
  return (
    <>
      <p className="font-inter text-sm font-bold">Delivery</p>
      <div className="mt-3 flex items-center gap-2 rounded-xl border border-bx-primary p-2.5">
        <MapPin className="h-4 w-4 text-bx-primary" />
        <span className="flex-1 font-inter text-sm font-bold tracking-widest">500081</span>
        <span className="rounded-md bg-bx-ink px-2 py-1 text-[9px] font-semibold text-white">Check</span>
      </div>
      <p className="mt-2 flex items-center gap-1 text-[10px] font-semibold text-emerald-600"><CheckCircle2 className="h-3 w-3" />We deliver here</p>
      <div className="mt-3 space-y-2 rounded-xl bg-bx-tint p-3 text-[10px]">
        <div className="flex justify-between"><span className="text-bx-muted">Estimated delivery</span><span className="font-semibold">2–4 days</span></div>
        <div className="flex justify-between"><span className="text-bx-muted">Shipping</span><span className="font-semibold">Shown before pay</span></div>
        <div className="flex justify-between"><span className="text-bx-muted">Returns</span><span className="font-semibold text-bx-primary underline">Self-serve</span></div>
      </div>
      <div className="mt-3 flex items-center gap-1">
        {["Packed", "Shipped", "Out", "Delivered"].map((s, i) => (
          <span key={s} className="flex-1 text-center">
            <span className={cx("block h-1.5 rounded-full", i < 2 ? "bg-bx-primary" : "bg-bx-line")} />
            <span className="mt-1 block text-[8px] text-bx-muted">{s}</span>
          </span>
        ))}
      </div>
    </>
  );
}

function Gst() {
  return (
    <>
      <div className="flex items-center justify-between">
        <p className="font-inter text-sm font-bold">Tax invoice</p>
        <span className="rounded bg-emerald-100 px-1.5 py-0.5 text-[8px] font-bold text-emerald-700">GST</span>
      </div>
      <p className="mt-1 font-mono text-[9px] text-bx-muted">GSTIN 36XXXXX0000X1ZX</p>
      <div className="mt-3 rounded-xl border border-dashed border-bx-line p-3 text-[10px]">
        <div className="flex justify-between font-semibold"><span>Item · HSN</span><span>Amount</span></div>
        <div className="mt-2 flex justify-between text-bx-muted"><span>Product · 5208</span><span>₹ —</span></div>
        <div className="mt-1 flex justify-between text-bx-muted"><span>CGST</span><span>₹ —</span></div>
        <div className="mt-1 flex justify-between text-bx-muted"><span>SGST</span><span>₹ —</span></div>
        <div className="mt-2 flex justify-between border-t border-dashed border-bx-line pt-2 font-bold"><span>Total (incl. tax)</span><span>₹ —</span></div>
      </div>
      <span className="mt-3 block rounded-xl bg-bx-ink py-2 text-center text-[10px] font-semibold text-white">Download invoice PDF</span>
    </>
  );
}

function Notify() {
  const msgs = ["Order confirmed. Thank you!", "Packed and handed to courier.", "Out for delivery today."];
  return (
    <>
      <div className="flex items-center gap-2">
        <span className="grid h-7 w-7 place-items-center rounded-full bg-[#25D366] text-white"><SiWhatsapp className="h-4 w-4" /></span>
        <p className="font-inter text-sm font-bold">Your store</p>
      </div>
      <div className="mt-3 space-y-2 rounded-xl bg-[#ECE5DD] p-2.5">
        {msgs.map((m, i) => (
          <motion.p
            key={m}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.25 + i * 0.35 }}
            className="w-[88%] rounded-lg rounded-tl-none bg-white p-2 text-[10px] shadow-sm"
          >
            {m}
            <span className="mt-0.5 block text-right text-[8px] text-bx-muted">✓✓</span>
          </motion.p>
        ))}
      </div>
      <div className="mt-3 flex gap-1.5 text-[9px] font-semibold">
        {["Email", "SMS", "WhatsApp"].map((c) => <span key={c} className="flex-1 rounded-lg border border-bx-line py-1.5 text-center">{c}</span>)}
      </div>
    </>
  );
}

const SCREENS: Partial<Record<IconName, () => ReactNode>> = { wallet: Upi, package: Cod, truck: Ship, receipt: Gst, bell: Notify };

export default function IndiaCheckoutSim({ data }: { data: IndiaData }) {
  const [active, setActive] = useState(0);
  const [auto, setAuto] = useState(true);
  const count = data.items.length;

  useEffect(() => {
    if (!auto || count < 2) return;
    if (typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = setInterval(() => setActive((a) => (a + 1) % count), 4200);
    return () => clearInterval(t);
  }, [auto, count]);

  const pick = (i: number) => { setAuto(false); setActive(i); };
  const Screen = SCREENS[data.items[active]?.icon];

  return (
    <Section tone="tint">
      <div aria-hidden className="pointer-events-none absolute left-1/2 top-1/3 h-[420px] w-[620px] -translate-x-1/2 rounded-full bg-bx-primary/10 blur-[120px]" />
      <SectionHead eyebrow={data.eyebrow} title={data.h2} intro={data.intro} />

      <div className="mt-14 grid items-start gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16">
        {/* steps */}
        <ol className="relative space-y-3">
          <span aria-hidden className="absolute bottom-6 left-[27px] top-6 w-px bg-gradient-to-b from-bx-primary/40 via-bx-line to-transparent" />
          {data.items.map((it, i) => {
            const on = i === active;
            return (
              <li key={it.title} className="relative">
                <button
                  type="button"
                  onClick={() => pick(i)}
                  aria-pressed={on}
                  className={cx("flex w-full items-start gap-4 rounded-2xl border p-4 text-left transition-all duration-300", on ? "border-bx-primary/40 bg-white shadow-[0_24px_50px_-30px_rgb(var(--bx-primary)/.7)]" : "border-transparent hover:bg-white/60")}
                >
                  <span className={cx("relative grid h-14 w-14 shrink-0 place-items-center rounded-2xl transition-colors", on ? "bg-bx-primary text-white" : "bg-white text-bx-primary ring-1 ring-bx-line")}>
                    <Icon name={it.icon} className="h-6 w-6" />
                    {on && auto && (
                      <svg className="absolute -inset-1 h-[calc(100%+8px)] w-[calc(100%+8px)] -rotate-90" viewBox="0 0 64 64" aria-hidden>
                        <motion.rect key={active} x="2" y="2" width="60" height="60" rx="18" fill="none" stroke="rgb(var(--bx-pink))" strokeWidth="2.5"
                          initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 4.2, ease: "linear" }} />
                      </svg>
                    )}
                  </span>
                  <span className="pt-1">
                    <span className="block font-inter text-base font-bold text-bx-ink md:text-lg">{it.title}</span>
                    <span className={cx("mt-1.5 block text-sm leading-relaxed transition-colors", on ? "text-bx-muted" : "text-bx-muted/80")}>{it.text}</span>
                  </span>
                </button>
              </li>
            );
          })}
        </ol>

        {/* phone */}
        <Reveal className="relative mx-auto w-full max-w-[300px] lg:sticky lg:top-28">
          <div aria-hidden className="absolute -inset-8 rounded-full bg-gradient-to-br from-bx-primary/25 via-bx-pink/20 to-transparent blur-3xl" />
          <div className="relative rounded-[44px] border-[8px] border-bx-ink bg-white shadow-[0_50px_100px_-30px_rgb(var(--bx-ink)/.55)]" aria-hidden>
            <div className="flex items-center justify-between px-6 pb-1 pt-3 font-inter text-[10px] font-semibold text-bx-ink">
              <span>9:41</span><span className="h-5 w-20 rounded-full bg-bx-ink" /><span>●●●</span>
            </div>
            <div className="flex items-center justify-between border-b border-bx-line px-5 py-2.5">
              <span className="font-inter text-xs font-bold text-bx-ink">Checkout</span>
              <span className="text-[10px] text-bx-muted">Step {active + 1}/{count}</span>
            </div>
            <div className="relative h-[400px] overflow-hidden px-5 py-4 font-poppins text-bx-ink">
              <AnimatePresence mode="wait">
                <motion.div key={active} initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -30 }} transition={{ duration: 0.35 }}>
                  {Screen ? <Screen /> : (
                    <div className="grid h-[360px] place-items-center text-center">
                      <div><Icon name={data.items[active]?.icon ?? "store"} className="mx-auto h-10 w-10 text-bx-primary" /><p className="mt-3 text-sm font-semibold">{data.items[active]?.title}</p></div>
                    </div>
                  )}
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
          <p className="mt-5 text-center text-[10px] font-semibold uppercase tracking-wider text-bx-muted">Illustrative checkout screens</p>
        </Reveal>
      </div>
    </Section>
  );
}
