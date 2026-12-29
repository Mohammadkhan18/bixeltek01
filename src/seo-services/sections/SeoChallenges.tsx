"use client";

import Image, { type StaticImageData } from "next/image";
import { ArrowRight } from "lucide-react";
import type { SeoCityData } from "../seo-types";
import { Section, SectionHead } from "@/ecommerce-development/sections/_shared";
import seoChallengesDefaultImg from "@/assets/why-choose-bixeltek-for-seo.png";

type ChallengesData = SeoCityData["challenges"] & {
  image?: string | StaticImageData;
  imageAlt?: string;
};

export default function SeoChallenges({
  d,
  onBook,
}: {
  d: ChallengesData;
  onBook?: () => void;
}) {
  const imageSrc = d.image ?? seoChallengesDefaultImg;
  const imageAlt = d.imageAlt ?? d.heading;

  return (
    <Section tone="light" className="py-16 lg:py-20">
      <div className="grid gap-10 lg:grid-cols-2 lg:items-stretch lg:gap-14">
        {/* Left: Real Image */}
        <div className="relative h-[280px] w-full overflow-hidden rounded-3xl border border-black/10 bg-[#08080C] shadow-[0_24px_60px_-25px_rgba(8,8,12,0.28)] sm:h-[340px] lg:h-full">
          <Image
            src={imageSrc}
            alt={imageAlt}
            fill
            sizes="(min-width: 1024px) 44vw, 100vw"
            className="object-cover object-center"
          />
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#08080C]/45 via-transparent to-transparent"
          />
        </div>

        {/* Right: Title, Intro & Points */}
        <div>
          <SectionHead eyebrow={d.eyebrow} title={d.heading} intro={d.intro ?? ""} align="left" />

          <ol className="mt-8 grid grid-cols-2 gap-4 divide-y divide-gray-200 border-t border-b border-gray-200">
            {d.items.map((item, i) => (
              <li key={item.title} className="flex items-start gap-4 py-5">
                <span className="mt-0.5 font-poppins text-xs font-semibold text-bx-primary">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <div className="min-w-0 flex-1">
                  <h3 className="font-inter text-base font-semibold text-[#08080C] sm:text-lg">
                    {item.title}
                  </h3>
                  <p className="mt-1.5 font-poppins text-sm leading-relaxed text-gray-600">
                    {item.description}
                  </p>
                </div>
              </li>
            ))}
          </ol>

          <div className="mt-7 flex flex-wrap items-center gap-4">
            {onBook ? (
              <button
                type="button"
                onClick={onBook}
                className="inline-flex items-center gap-2 rounded-xl bg-bx-primary px-6 py-3 font-poppins text-sm font-semibold text-white shadow-[0_10px_25px_-8px_rgb(var(--bx-primary)/0.55)] transition hover:-translate-y-0.5 hover:opacity-95"
              >
                Get My Free SEO Audit
                <ArrowRight className="h-4 w-4" />
              </button>
            ) : (
              <a
                href="#plan-seo"
                className="inline-flex items-center gap-2 rounded-xl bg-bx-primary px-6 py-3 font-poppins text-sm font-semibold text-white shadow-[0_10px_25px_-8px_rgb(var(--bx-primary)/0.55)] transition hover:-translate-y-0.5 hover:opacity-95"
              >
                Get My Free SEO Audit
                <ArrowRight className="h-4 w-4" />
              </a>
            )}
          </div>
        </div>
      </div>
    </Section>
  );
}