"use client";
// sections/ProcessPath.tsx
// "How we work" as numbered badges on a dashed path, with a plain card under each.
// 3 per row on laptop, 2 on tablet, a vertical timeline on mobile. Works for any step count.

import { motion } from "framer-motion";
import type { ProcessData } from "../types";
import { BookButton, Section, SectionHead, cx, type OnBook } from "./_shared";

export default function ProcessPath({ data, onBook }: { data: ProcessData; onBook: OnBook }) {
  const steps = data.steps;

  return (
    <Section tone="tint">
      <SectionHead eyebrow={data.eyebrow} title={data.h2} intro={data.intro} align="center" className="max-w-3xl" />

      <ol className="mt-12 grid grid-cols-1 gap-y-6 md:grid-cols-2 md:gap-x-6 md:gap-y-10 lg:mt-16 lg:grid-cols-3">
        {steps.map((s, i) => {
          const isLast = i === steps.length - 1;
          const stepNumber = String(i + 1).padStart(2, "0");

          return (
            <motion.li
              key={s.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.45, delay: (i % 3) * 0.08 }}
              className="relative flex gap-4 md:flex-col md:items-center md:gap-5"
            >
              {/* dashed connector: down on mobile, across to the next badge from tablet up */}
              {!isLast && (
                <span
                  aria-hidden
                  className={cx(
                    "absolute -bottom-6 left-6 top-12 border-l-2 border-dashed border-bx-primary/50",
                    "md:bottom-auto md:left-1/2 md:top-6 md:w-[calc(100%+1.5rem)] md:border-l-0 md:border-t-2",
                    i % 2 === 1 ? "md:hidden" : "md:block",
                    i % 3 === 2 ? "lg:hidden" : "lg:block"
                  )}
                />
              )}

              <span
                aria-hidden
                className={cx(
                  "relative z-10 grid h-12 w-12 shrink-0 place-items-center rounded-2xl font-inter text-base font-bold text-white shadow-[0_14px_24px_-12px_rgba(99,14,245,0.7)]",
                  isLast ? "bg-gradient-to-br from-bx-primary to-fuchsia-500" : "bg-bx-primary"
                )}
              >
                {stepNumber}
              </span>

              <div className="flex-1 rounded-3xl border border-bx-primary/15 bg-white p-6 md:w-full">
                <h3 className="font-inter text-lg font-bold leading-snug text-bx-ink">{s.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-bx-muted">{s.text}</p>
              </div>
            </motion.li>
          );
        })}
      </ol>

      {data.cta && (
        <div className="mt-10 flex justify-center">
          <BookButton label={data.cta.label} source={data.cta.source} onBook={onBook} variant="ink" />
        </div>
      )}
    </Section>
  );
}