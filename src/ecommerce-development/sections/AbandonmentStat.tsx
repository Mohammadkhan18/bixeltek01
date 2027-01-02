"use client";
// sections/AbandonmentStat.tsx
// "Why online stores underperform". Left column holds the sticky editorial header
// and CTA; right column is a numbered accordion of buyer problems, one open at a time.

import { useId, useState } from "react";
import { Plus, XCircle } from "lucide-react";
import type { UnderperformData } from "../types";
import { BookButton, Eyebrow, Reveal, Section, cx, type OnBook } from "./_shared";

export default function AbandonmentStat({ data, onBook }: { data: UnderperformData; onBook: OnBook }) {
  const [open, setOpen] = useState<number | null>(0);
  const baseId = useId();

  return (
    <Section tone="light">
      <div
        aria-hidden
        className="bx-dot-bg pointer-events-none absolute -left-10 top-10 h-64 w-64 opacity-60 [mask-image:radial-gradient(circle,black,transparent_70%)]"
      />

      <div className="grid items-start gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
        {/* ───── left: eyebrow, title, description & CTA ───── */}
        <div className="lg:sticky lg:top-28">
          <Reveal>
            <Eyebrow>{data.eyebrow}</Eyebrow>
            <h2 className="mt-5 font-inter text-3xl font-bold leading-[1.1] tracking-tight text-bx-ink md:text-4xl lg:text-5xl">
              {data.h2}
            </h2>
            <p className="mt-5 text-base leading-relaxed text-bx-muted md:text-lg">{data.body[0]}</p>
          </Reveal>

          <Reveal delay={0.1}>
            {data.body[1] && (
              <p className="mt-8 border-l-2 border-bx-primary pl-4 text-base leading-relaxed text-bx-ink/80">
                {data.body[1]}
              </p>
            )}

            {!!data.globalReasons?.length && (
              <ul className="mt-6 space-y-2.5">
                {data.globalReasons.map((r) => (
                  <li key={r} className="flex items-start gap-3 text-sm font-medium text-bx-ink">
                    <XCircle className="mt-0.5 h-4 w-4 shrink-0 text-bx-primary" aria-hidden />
                    {r}
                  </li>
                ))}
              </ul>
            )}
            {data.globalNote && (
              <p className="mt-3 text-xs leading-relaxed text-bx-muted">{data.globalNote}</p>
            )}

            <div className="mt-8">
              <BookButton label={data.cta.label} source={data.cta.source} onBook={onBook} variant="ink" />
            </div>
          </Reveal>
        </div>

        {/* ───── right: numbered accordion ───── */}
        <Reveal delay={0.14}>
          <ul className="border-t border-bx-ink/10">
            {data.indiaFrictions.map((f, i) => {
              const isOpen = open === i;
              const buttonId = `${baseId}-button-${i}`;
              const panelId = `${baseId}-panel-${i}`;

              return (
                <li key={f.title} className="relative border-b border-bx-ink/10">
                  {/* accent bar marks the open row */}
                  <span
                    aria-hidden
                    className={cx(
                      "absolute inset-y-0 left-0 w-[3px] bg-bx-primary transition-opacity duration-300",
                      isOpen ? "opacity-100" : "opacity-0"
                    )}
                  />

                  <h3>
                    <button
                      type="button"
                      id={buttonId}
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      onClick={() => setOpen(isOpen ? null : i)}
                      className="group flex w-full items-start gap-4 py-5 pl-5 pr-2 text-left focus-visible:outline focus-visible:outline-2 focus-visible:outline-bx-primary"
                    >
                      <span
                        aria-hidden
                        className={cx(
                          "w-6 shrink-0 pt-0.5 text-sm font-semibold tabular-nums transition-colors",
                          isOpen ? "text-bx-primary" : "text-bx-muted"
                        )}
                      >
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      <span className="flex-1 font-inter text-base font-semibold leading-snug text-bx-ink transition-colors group-hover:text-bx-deep md:text-lg">
                        {f.title}
                      </span>
                      <span
                        aria-hidden
                        className={cx(
                          "grid h-8 w-8 shrink-0 place-items-center rounded-full border transition-all duration-300",
                          isOpen
                            ? "rotate-45 border-bx-primary bg-bx-primary text-white"
                            : "border-bx-ink/15 text-bx-ink"
                        )}
                      >
                        <Plus className="h-4 w-4" />
                      </span>
                    </button>
                  </h3>

                  {/* text stays in the HTML when closed, which is good for SEO */}
                  <div
                    id={panelId}
                    role="region"
                    aria-labelledby={buttonId}
                    className={cx(
                      "grid transition-all duration-300 ease-out",
                      isOpen ? "visible grid-rows-[1fr] opacity-100" : "invisible grid-rows-[0fr] opacity-0"
                    )}
                  >
                    <div className="overflow-hidden">
                      <p className="pb-6 pl-[60px] pr-6 text-[15px] leading-relaxed text-bx-muted md:pr-14">
                        {f.text}
                      </p>
                    </div>
                  </div>
                </li>
              );
            })}
          </ul>
        </Reveal>
      </div>
    </Section>
  );
}