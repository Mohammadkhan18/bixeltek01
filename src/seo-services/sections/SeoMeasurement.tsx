import Image from "next/image";
import { ArrowRight } from "lucide-react";
import type { SeoCityData } from "../seo-types";
import { Section, SectionHead } from "@/ecommerce-development/sections/_shared";
import seoAnalyticsDashboardImg from "@/assets/seo-analytics-dashboard.png";

// journey order: technical health first, enquiries last (indexes into d.metrics)
const ORDER = [2, 1, 0, 4, 5, 3];

export default function SeoMeasurement({ d }: { d: SeoCityData["measurement"] }) {
  const points = d.metrics.length === ORDER.length ? ORDER.map((i) => d.metrics[i]) : d.metrics;

  return (
    <Section tone="light" className="py-16 lg:py-20">
      <div className="grid gap-10 lg:grid-cols-2 lg:items-stretch lg:gap-16">
        <div>
          <SectionHead eyebrow={d.eyebrow} title={d.heading} intro={d.intro ?? ""} align="left" />

          <ul className="mt-8 grid gap-4 sm:grid-cols-2">
            {points.map((point) => (
              <li key={point} className="flex items-start gap-3 rounded-2xl border border-bx-primary/15 bg-white p-4 shadow-sm">
                <span aria-hidden className="mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full bg-bx-primary text-xs font-bold text-white">
                  ✓
                </span>
                <span className="font-inter text-base font-semibold leading-snug text-[#08080C]">{point}</span>
              </li>
            ))}
          </ul>
          <p className="mt-6 text-xs leading-relaxed text-gray-500">{d.note}</p>

          <div className="mt-7">
            <a
              href="#plan-seo"
              className="inline-flex items-center gap-2 rounded-xl bg-bx-primary px-7 py-3.5 font-poppins text-sm font-semibold text-white shadow-[0_10px_25px_-8px_rgb(var(--bx-primary)/0.55)] transition hover:-translate-y-0.5 hover:opacity-95"
            >
              Talk to an Expert
              <ArrowRight className="h-4 w-4" />
            </a>
          </div>
        </div>

        <div className="relative h-[320px] w-full overflow-hidden rounded-2xl border border-bx-primary/15 bg-white shadow-[0_24px_60px_-25px_rgba(8,8,12,0.18)] sm:h-[400px] lg:h-full">
          <Image
            src={seoAnalyticsDashboardImg}
            alt="SEO analytics, position tracking, site audit and organic visibility dashboard"
            fill
            quality={100}
            sizes="(min-width: 1024px) 50vw, 100vw"
            className="object-cover object-top"
          />
        </div>
      </div>
    </Section>
  );
}