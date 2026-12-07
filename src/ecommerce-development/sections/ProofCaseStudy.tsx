"use client";
// sections/ProofCaseStudy.tsx
// Proof. The case study reads like an order slip: the brief (challenge) is the
// "order placed", the build is "delivered", and the stack chips float over the
// project image. Testimonials sit below as review cards with a metric badge.

import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowDown, ArrowUpRight, Quote } from "lucide-react";
import type { ProofData } from "../types";
import { PlaceholderTag, Reveal, Section, SectionHead, cx } from "./_shared";
import guerrImg from "@/assets/guerr-case-study.jpeg";
import guerrLogo from "@/assets/guerr_logo_black.png";

export default function ProofCaseStudy({ data }: { data: ProofData }) {
  const cs = data.caseStudy;
  // Invented sample quotes never ship: placeholders render in dev only.
  const testimonials = data.testimonials.filter((t) => !t.placeholder || process.env.NODE_ENV !== "production");
  return (
    <Section tone="light">
      <SectionHead eyebrow={data.eyebrow} title={data.h2} />

      <Reveal delay={0.1} className="mt-12">
        <article className="grid overflow-hidden rounded-[32px] border border-bx-line bg-white shadow-[0_50px_100px_-50px_rgb(var(--bx-primary)/.55)] lg:grid-cols-[1fr_1.05fr]">
          {/* visual */}
          <div className="relative min-h-[340px] overflow-hidden bg-bx-night lg:min-h-full">
            <Image src={guerrImg} alt={`${cs.client} store build by Bixeltek`} fill sizes="(max-width:1024px) 100vw, 560px" className="object-cover opacity-80" />
            <div className="absolute inset-0 bg-gradient-to-t from-bx-night via-bx-night/30 to-transparent" />
            <div className="absolute left-5 top-5 rounded-2xl bg-white px-4 py-2.5 shadow-lg">
              <Image src={guerrLogo} alt={cs.client} className="h-10 w-auto" />
            </div>
            <ul className="absolute inset-x-5 bottom-5 flex flex-wrap gap-2">
              {cs.chips.map((c, i) => (
                <motion.li
                  key={c}
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.2 + i * 0.06 }}
                  className="rounded-full border border-white/20 bg-white/10 px-3 py-1.5 text-[11px] font-semibold text-white backdrop-blur-md"
                >
                  {c}
                </motion.li>
              ))}
            </ul>
          </div>

          {/* slip */}
          <div className="p-7 md:p-10">
            <div className="flex items-center justify-between">
              <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-bx-muted">Project · {cs.client}</span>
              <span className="rounded-full bg-emerald-50 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-emerald-700">Delivered</span>
            </div>

            <div className="relative mt-7 pl-8">
              <span aria-hidden className="absolute bottom-10 left-[11px] top-3 w-[2px] bg-gradient-to-b from-bx-line via-bx-primary/50 to-emerald-400" />
              <div className="relative">
                <span className="absolute -left-8 top-0.5 h-6 w-6 rounded-full border-[3px] border-bx-line bg-white" />
                <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-bx-muted">The brief</p>
                <p className="mt-2 text-[15px] leading-relaxed text-bx-ink">{cs.challenge}</p>
              </div>
              <ArrowDown className="my-4 -ml-[30px] h-4 w-4 text-bx-primary" aria-hidden />
              <div className="relative">
                <span className="absolute -left-8 top-0.5 grid h-6 w-6 place-items-center rounded-full bg-emerald-500 text-[10px] font-bold text-white">✓</span>
                <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-emerald-700">What we delivered</p>
                <p className="mt-2 text-[15px] leading-relaxed text-bx-ink">{cs.delivered}</p>
              </div>
            </div>

            <a
              href={cs.link.href}
              className="group mt-9 inline-flex items-center gap-3 rounded-full bg-bx-ink py-2 pl-6 pr-2 text-sm font-semibold text-white transition hover:-translate-y-0.5 hover:bg-bx-primary"
            >
              {cs.link.label}
              <span className="grid h-9 w-9 place-items-center rounded-full bg-white text-bx-ink transition-transform group-hover:rotate-45"><ArrowUpRight className="h-4 w-4" /></span>
            </a>
          </div>
        </article>
      </Reveal>

      {/* testimonials */}
      {testimonials.length > 0 && (
        <>
          <Reveal className="mt-20 flex items-end justify-between gap-6">
            <h3 className="font-inter text-2xl font-extrabold tracking-tight text-bx-ink md:text-3xl">{data.testimonialsTitle}</h3>
          </Reveal>
          <div className="mt-8 grid gap-5 md:grid-cols-3">
            {testimonials.map((t, i) => (
              <Reveal key={i} delay={i * 0.08}>
                <figure className={cx("relative flex h-full flex-col rounded-3xl border p-6 transition-transform duration-300 hover:-translate-y-1 md:p-7", i === 1 ? "border-transparent bg-bx-primary text-white md:-translate-y-4 md:hover:-translate-y-5" : "border-bx-line bg-white")}>
                  <PlaceholderTag show={t.placeholder} className="absolute right-4 top-4" />
                  <Quote className={cx("h-8 w-8", i === 1 ? "text-white/40" : "text-bx-primary/25")} aria-hidden />
                  {t.metric && (
                    <span className={cx("mt-4 inline-flex w-fit rounded-full px-3 py-1 text-[11px] font-bold", i === 1 ? "bg-white/15 text-white" : "bg-emerald-50 text-emerald-700")}>{t.metric}</span>
                  )}
                  <blockquote className={cx("mt-4 flex-1 text-[15px] leading-relaxed", i === 1 ? "text-white/90" : "text-bx-ink/85")}>“{t.quote}”</blockquote>
                  <figcaption className={cx("mt-6 flex items-center gap-3 border-t pt-5", i === 1 ? "border-white/20" : "border-bx-line")}>
                    <span className={cx("grid h-10 w-10 place-items-center rounded-full font-inter text-sm font-bold", i === 1 ? "bg-white text-bx-primary" : "bg-bx-soft text-bx-deep")}>
                      {t.company.charAt(0)}
                    </span>
                    <span>
                      <span className="block text-sm font-semibold">{t.name}</span>
                      <span className={cx("block text-xs", i === 1 ? "text-white/65" : "text-bx-muted")}>{t.role}, {t.company}</span>
                    </span>
                  </figcaption>
                </figure>
              </Reveal>
            ))}
          </div>
        </>
      )}
    </Section>
  );
}
