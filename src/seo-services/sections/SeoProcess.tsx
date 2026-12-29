"use client";
import type { SeoCityData } from "../seo-types";
import { Section, SectionHead, cx } from "@/ecommerce-development/sections/_shared";

const TONES = ["bg-purple-50 text-[#08080C]", "bg-purple-100 text-[#08080C]", "bg-bx-primary text-white", "bg-bx-night text-white"];
const OUTPUTS = [["Site audit", "Competitor review"], ["Keyword map", "Priority list"], ["Fixes shipped", "Pages improved"], ["Performance report", "Next actions"]];

export default function SeoProcess({ d }: { d: SeoCityData["process"] }) {
  return (
    <div id="approach" className="scroll-mt-24">
      <Section tone="light">
        <SectionHead eyebrow={d.eyebrow} title={d.heading} intro={d.intro ?? ""} align="center" className="max-w-4xl" />
        {/* cards stack over each other while scrolling; no parent may use overflow-hidden */}
        <ol className="mx-auto mt-12 max-w-4xl space-y-8">
          {d.steps.map((s, i) => (
            <li key={s.title} style={{ top: `${7 + i * 1.5}rem` }}
              className={cx("sticky grid min-h-64 gap-6 rounded-[32px] p-8 shadow-[0_-12px_40px_-20px_rgba(0,0,0,.25)] md:grid-cols-[auto_1fr] md:p-12", TONES[i % TONES.length])}>
              <span aria-hidden className="font-inter text-7xl font-bold opacity-30 md:text-8xl">{i + 1}</span>
              <div>
                <h3 className="font-inter text-2xl font-bold md:text-3xl">{s.title}</h3>
                <p className="mt-3 font-poppins leading-relaxed opacity-80">{s.description}</p>
                <ul className="mt-6 flex flex-wrap gap-2">
                  {OUTPUTS[i % OUTPUTS.length].map((o) => <li key={o} className="rounded-full border border-current px-3 py-1 text-xs font-semibold">{o}</li>)}
                </ul>
              </div>
            </li>
          ))}
        </ol>
      </Section>
    </div>
  );
}