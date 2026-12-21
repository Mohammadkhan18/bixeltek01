"use client";
// sections/HeroStoreGlow.tsx
// Hero. Night canvas with a violet light-leak and a tilted "wall" of glossy store
// cards that bleeds off the right edge (product → checkout → order → stat), echoing
// the gallery-wall reference but in Bixeltek purple. All card values come from data.

import type { ReactNode } from "react";
import Link from "next/link";
import Image, { type StaticImageData } from "next/image";
import { motion } from "framer-motion";
import { BadgeCheck, Banknote, Check, CreditCard, Landmark, PackageCheck, ShoppingBag, TrendingUp } from "lucide-react";
import type { HeroData, SeoMeta } from "../types";
import { BookButton, Highlight, PlaceholderTag, cx, type OnBook } from "./_shared";
import productImg from "@/assets/E-Commerce-Website.png";
import tileA from "@/assets/ecom-design.webp";
import tileB from "@/assets/Flowers Shop Ecommerce Website.png";

type F = HeroData["floating"];

/* ───────── tiles ───────── */
const TILE = "relative overflow-hidden rounded-[26px] border border-white/15 shadow-[0_40px_80px_-30px_rgba(0,0,0,0.7)]";

function ProductTile({ f }: { f: F }) {
  return (
    <div className={cx(TILE, "bg-gradient-to-br from-[#B79BFF] via-bx-primary to-[#3A0A8C] p-2.5 shadow-[0_50px_100px_-30px_rgb(var(--bx-primary)/.8)]")}>
      <div className="relative aspect-[4/4.4] overflow-hidden rounded-[20px]">
        <Image src={productImg} alt="" fill sizes="(max-width:768px) 70vw, 300px" className="object-cover" priority />
        <div className="absolute inset-0 bg-gradient-to-t from-[#1a0b3d]/80 via-transparent to-[#1a0b3d]/30" />
        <span className="absolute left-3 top-3 rounded-xl bg-black/45 px-3 py-1.5 font-poppins text-[11px] font-semibold text-white backdrop-blur">
          {f.product.tag}
        </span>
        <div className="absolute inset-x-3 bottom-3 rounded-2xl bg-white/95 p-3.5 text-bx-ink shadow-xl">
          <p className="font-inter text-[13px] font-bold leading-snug">{f.product.name}</p>
          <div className="mt-2 flex items-center justify-between">
            <span className="font-inter text-lg font-extrabold">{f.product.price}</span>
            <span className="inline-flex items-center gap-1 rounded-full bg-bx-primary px-3 py-1.5 font-poppins text-[10px] font-semibold text-white">
              <ShoppingBag className="h-3 w-3" /> Add to bag
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

function CheckoutTile({ f }: { f: F }) {
  const icons = [Landmark, CreditCard, Banknote];
  return (
    <div className={cx(TILE, "bg-[#17122E]/95 p-4 backdrop-blur-xl")}>
      <div className="flex items-center justify-between font-poppins text-[11px] text-white/60">
        <span>{f.checkout.title}</span>
        <span className="flex items-center gap-1 text-emerald-400"><Check className="h-3 w-3" />Secure</span>
      </div>
      <div className="mt-3 grid grid-cols-3 gap-2">
        {f.checkout.methods.map((m, i) => {
          const I = icons[i % icons.length];
          return (
            <div
              key={m}
              className={cx(
                "flex flex-col items-center gap-1.5 rounded-xl border py-2.5 font-poppins text-[10px] font-medium",
                i === 0 ? "border-bx-pink/60 bg-bx-primary/25 text-white" : "border-white/10 bg-white/5 text-white/60"
              )}
            >
              <I className="h-4 w-4" />{m}
            </div>
          );
        })}
      </div>
      <div className="mt-3 flex items-center justify-between rounded-xl bg-gradient-to-r from-bx-primary to-fuchsia-500 px-4 py-2.5 font-poppins text-xs font-semibold text-white">
        <span>Pay {f.checkout.total}</span><span aria-hidden>→</span>
      </div>
    </div>
  );
}

function OrderTile({ f }: { f: F }) {
  return (
    <div className={cx(TILE, "bg-white/10 p-4 backdrop-blur-xl")}>
      <div className="flex items-center gap-3">
        <span className="grid h-10 w-10 place-items-center rounded-2xl bg-emerald-400/20 text-emerald-300"><PackageCheck className="h-5 w-5" /></span>
        <div className="font-poppins">
          <p className="text-xs font-semibold text-white">{f.order.label}</p>
          <p className="text-[11px] text-white/60">{f.order.status}</p>
        </div>
      </div>
      <div className="mt-4 flex items-center gap-1.5">
        {[1, 1, 1, 0].map((on, i) => (
          <span key={i} className={cx("h-1.5 flex-1 rounded-full", on ? "bg-emerald-400" : "bg-white/15")} />
        ))}
      </div>
    </div>
  );
}

function StatTile({ stat }: { stat: NonNullable<F["stat"]> }) {
  return (
    <div className={cx(TILE, "bg-white p-4 text-bx-ink")}>
      <p className="font-poppins text-[11px] font-medium text-bx-muted">{stat.label}</p>
      <p className="mt-1 flex items-center gap-1.5 font-inter text-3xl font-extrabold tracking-tight text-emerald-600">
        <TrendingUp className="h-5 w-5" />{stat.value}
      </p>
      <div className="mt-3 flex h-10 items-end gap-1">
        {[30, 42, 38, 55, 50, 72, 100].map((h, i) => (
          <span key={i} className={cx("flex-1 rounded-sm", i === 6 ? "bg-bx-primary" : "bg-bx-primary/20")} style={{ height: `${h}%` }} />
        ))}
      </div>
    </div>
  );
}

function ArtTile({ src, className }: { src?: StaticImageData; className?: string }) {
  return (
    <div className={cx(TILE, "aspect-[4/4.6]", className)}>
      {src ? (
        <Image src={src} alt="" fill sizes="240px" className="object-cover" />
      ) : (
        <div className="absolute inset-0 bg-[conic-gradient(from_210deg_at_60%_40%,#670EF7,#F48CC8,#FFD6A5,#670EF7)]">
          <div className="absolute -right-6 top-1/4 h-32 w-32 rounded-full bg-white/50 blur-2xl" />
          <div className="absolute inset-0 bg-gradient-to-br from-white/25 via-transparent to-black/30" />
        </div>
      )}
      <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent" />
    </div>
  );
}

/* ───────── wall column with its own float rhythm ───────── */
function Col({ children, offset, dur }: { children: ReactNode; offset: number; dur: number }) {
  return (
    <motion.div
      className="flex flex-col gap-5"
      style={{ marginTop: offset }}
      animate={{ y: [0, -12, 0] }}
      transition={{ duration: dur, repeat: Infinity, ease: "easeInOut" }}
    >
      {children}
    </motion.div>
  );
}

export default function HeroStoreGlow({
  data, breadcrumb, onBook,
}: { data: HeroData; breadcrumb: SeoMeta["breadcrumb"]; onBook: OnBook }) {
  const f = data.floating;

  return (
    <section className="relative isolate overflow-hidden bg-bx-night font-poppins text-white">
      {/* light leaks */}
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(55%_65%_at_85%_15%,rgb(var(--bx-primary)/.55),transparent_70%)]" />
      <div aria-hidden className="pointer-events-none absolute right-[8%] top-[38%] -z-10 h-[380px] w-[520px] rotate-[-18deg] rounded-full bg-bx-pink/25 blur-[120px]" />
      <div aria-hidden className="pointer-events-none absolute -bottom-40 -left-32 -z-10 h-[420px] w-[420px] rounded-full bg-bx-primary/25 blur-[130px]" />
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 opacity-[0.06] [background-image:linear-gradient(white_1px,transparent_1px),linear-gradient(90deg,white_1px,transparent_1px)] [background-size:56px_56px] [mask-image:radial-gradient(ellipse_at_30%_40%,black,transparent_70%)]" />

      <div className="mx-auto grid w-full items-center gap-12 px-4 pb-16 pt-32 md:px-6 lg:max-w-[90%] lg:grid-cols-[1.02fr_1fr] lg:gap-6 lg:px-8 lg:pb-24 lg:pt-40">
        {/* ───── copy ───── */}
        <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }} className="relative z-10">
          <nav aria-label="Breadcrumb" className="mb-7 flex flex-wrap items-center gap-2 text-xs text-white/45">
            {breadcrumb.map((b, i) => (
              <span key={b.href} className="flex items-center gap-2">
                {i < breadcrumb.length - 1 ? (
                  <Link href={b.href} className="transition hover:text-white">{b.label}</Link>
                ) : (
                  <span className="text-white/80" aria-current="page">{b.label}</span>
                )}
                {i < breadcrumb.length - 1 && <span className="text-white/25">/</span>}
              </span>
            ))}
          </nav>

          <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3.5 py-1.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-white/80 backdrop-blur">
            <span className="grid h-5 w-5 place-items-center rounded-md bg-bx-primary"><ShoppingBag className="h-3 w-3" /></span>
            {data.eyebrow}
          </span>

          <h1 className="mt-6 font-inter text-[2.15rem] font-extrabold leading-[1.04] tracking-[-0.03em] md:text-6xl xl:text-[4.3rem]">
            <Highlight text={data.h1} highlight={data.highlight} dark />
          </h1>

          <p className="mt-7 max-w-xl text-base leading-relaxed text-white/75 md:text-lg">{data.body[0]}</p>
          {data.body[1] && <p className="mt-4 max-w-xl text-sm leading-relaxed text-white/50 md:text-base">{data.body[1]}</p>}

          <div className="mt-9 flex flex-wrap items-center gap-4">
            <BookButton label={data.cta.label} source={data.cta.source} onBook={onBook} variant="white" />
          </div>

          <ul className="mt-9 flex max-w-xl flex-wrap gap-2" aria-label="Capabilities">
            {data.supportingLine.map((s) => (
              <li key={s} className="rounded-full border border-white/10 bg-white/[0.06] px-3.5 py-1.5 text-xs font-medium text-white/75">{s}</li>
            ))}
          </ul>

          <p className="mt-8 flex items-center gap-2 text-sm text-white/55">
            <BadgeCheck className="h-4 w-4 text-bx-pink" aria-hidden />
            {data.trustLine}
          </p>
        </motion.div>

        {/* ───── card wall (md+) ───── */}
        <div className="relative hidden h-[600px] md:block lg:h-[640px]" aria-hidden>
          <PlaceholderTag show={f.placeholder} className="absolute left-4 top-0" />
          <motion.div
            initial={{ opacity: 0, x: 80 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="absolute left-0 top-[-40px] [perspective:1600px] lg:left-6"
          >
            <div className="grid w-[820px] origin-top-left grid-cols-3 gap-5 [transform:rotateX(14deg)_rotateY(-20deg)_rotateZ(7deg)] [transform-style:preserve-3d]">
              <Col offset={150} dur={9}>
                <ArtTile src={tileA} />
                <CheckoutTile f={f} />
                <ArtTile />
              </Col>
              <Col offset={40} dur={8}>
                <ProductTile f={f} />
                {f.stat && <StatTile stat={f.stat} />}
              </Col>
              <Col offset={0} dur={10}>
                <OrderTile f={f} />
                <ArtTile src={tileB} />
                <ArtTile className="opacity-80" />
              </Col>
            </div>
          </motion.div>
        </div>

        {/* ───── compact stack (mobile) ───── */}
        <div className="relative grid grid-cols-2 gap-3 md:hidden" aria-hidden>
          <PlaceholderTag show={f.placeholder} className="absolute -top-5 left-0" />
          <div className="col-span-2 mx-auto w-[78%] -rotate-2"><ProductTile f={f} /></div>
          <CheckoutTile f={f} />
          <div className="flex flex-col gap-3"><OrderTile f={f} />{f.stat && <StatTile stat={f.stat} />}</div>
        </div>
      </div>

      {/* section-level fade: the wall dissolves into the next section */}
      <div aria-hidden className="pointer-events-none absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-bx-night via-bx-night/70 to-transparent" />
    </section>
  );
}
