import React from "react";
import { Quote, Star } from "lucide-react";
import type { MetaAdsCityPageData } from "@/data/meta-ads-city/types";
import { CONTAINER, PlaceholderFlag, SectionHeading } from "./primitives";

/**
 * Brand purple + charcoal. Change these two lines to re-theme the whole section.
 * (purple = deep violet; swap in your exact brand hex if it differs)
 */
const PURPLE = "bg-gradient-to-br from-[#7C3AED] via-[#6D28D9] to-[#4C1D95]";
const DARK = "bg-gradient-to-br from-[#34353F] to-[#20212A]";

type Item = MetaAdsCityPageData["testimonials"]["items"][number];

function Avatar({ item }: { item: Item }) {
  if (item.avatar) {
    // eslint-disable-next-line @next/next/no-img-element
    return <img src={item.avatar} alt={item.name} className="h-12 w-12 shrink-0 rounded-full object-cover ring-2 ring-white/70" />;
  }
  const initials = item.name
    .split(" ")
    .map((w) => w[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();
  return (
    <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-white/90 font-inter text-sm font-bold text-[#4C1D95] ring-2 ring-white/40">
      {initials}
    </span>
  );
}

function Stars({ rating }: { rating: number }) {
  return (
    <div
      className="flex items-center gap-1 rounded-2xl bg-white px-3.5 py-2 shadow-[0_8px_20px_-10px_rgba(0,0,0,0.5)]"
      role="img"
      aria-label={`${rating} out of 5 stars`}
    >
      {[1, 2, 3, 4, 5].map((s) => (
        <Star key={s} className={`h-4 w-4 sm:h-[18px] sm:w-[18px] ${s <= rating ? "fill-amber-400 text-amber-400" : "fill-gray-200 text-gray-200"}`} />
      ))}
    </div>
  );
}

/**
 * Testimonials – staggered, tilted cards alternating purple / charcoal.
 * Any number of items (3–6 looks best). Cards straighten on hover.
 */
export default function MetaCityTestimonials({ data }: { data: MetaAdsCityPageData["testimonials"] }) {
  const items = data.items;

  return (
    <section id="testimonials" className="relative overflow-hidden border-t border-gray-200 bg-[#FAF9FC] py-20 text-[#08080C] md:py-28">
      {/* oversized quote marks + dot grids, like the reference's background texture */}
      <Quote className="pointer-events-none absolute -left-10 top-24 h-[340px] w-[340px] rotate-180 stroke-[1] text-violet-200/50" aria-hidden="true" />
      <Quote className="pointer-events-none absolute -right-16 bottom-10 h-[380px] w-[380px] stroke-[1] text-violet-200/50" aria-hidden="true" />
      <div className="mc-dots-light pointer-events-none absolute right-[8%] top-16 h-24 w-40 opacity-80" aria-hidden="true" />
      <div className="mc-dots-light pointer-events-none absolute bottom-16 left-[10%] h-24 w-40 opacity-80" aria-hidden="true" />

      <div className={`${CONTAINER} relative`}>
        <SectionHeading eyebrow={data.eyebrow} title={data.h2} className="mx-auto max-w-3xl text-center [&>div:first-child]:mx-auto" titleClassName="[text-wrap:balance]" />

        <div className="mx-auto mt-14 flex max-w-[1020px] flex-col gap-5 md:mt-20 md:gap-4">
          {items.map((t, i) => {
            const right = i % 2 === 0;
            const purple = i % 2 === 0;
            const tilt = right ? -2.5 : 2.2;
            return (
              <figure
                key={`${t.company}-${i}`}
                className={`group relative w-full transition-transform duration-500 md:[transform:rotate(var(--r))] md:hover:[transform:rotate(0deg)_translateY(-6px)] md:w-[72%] lg:w-[66%] ${
                  right ? "md:ml-auto" : "md:mr-auto"
                }`}
                style={{ ["--r" as string]: `${tilt}deg`, zIndex: i + 1 }}
              >
                <div
                  className={`relative overflow-hidden rounded-[28px] p-6 text-white shadow-[0_34px_60px_-26px_rgba(40,20,90,0.55),0_10px_22px_-12px_rgba(0,0,0,0.3)] sm:p-8 ${
                    purple ? PURPLE : DARK
                  }`}
                >
                  <PlaceholderFlag show={t.isPlaceholder} />
                  <div className="pointer-events-none absolute -right-12 -top-12 h-40 w-40 rounded-full bg-white/10 blur-2xl" />
                  <Quote className="pointer-events-none absolute -bottom-6 right-4 h-28 w-28 stroke-[1] text-white/[0.08]" aria-hidden="true" />

                  <figcaption className="relative flex flex-wrap items-center justify-between gap-4">
                    <div className="flex items-center gap-3.5">
                      <Avatar item={t} />
                      <div className="leading-tight">
                        <p className="font-inter text-base font-bold sm:text-lg">{t.name}</p>
                        <p className="mt-0.5 font-poppins text-xs text-white/70 sm:text-[13px]">
                          {t.role}, {t.company}
                        </p>
                      </div>
                    </div>
                    {typeof t.rating === "number" && <Stars rating={t.rating} />}
                  </figcaption>

                  <blockquote className="relative mt-6 font-poppins text-[15px] leading-relaxed text-white/95 sm:text-base">
                    “{t.quote}”
                  </blockquote>

                  <p className="relative mt-5 font-poppins text-[11px] font-medium uppercase tracking-wider text-white/55">
                    {t.engagement} · {t.area}
                  </p>
                </div>
              </figure>
            );
          })}
        </div>
      </div>
    </section>
  );
}