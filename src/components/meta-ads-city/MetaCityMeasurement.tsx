import React from "react";
import { AlertTriangle, ArrowDown } from "lucide-react";
import type { MetaAdsCityPageData } from "@/data/meta-ads-city/types";
import { CONTAINER, Icon, SectionHeading } from "./primitives";

/**
 * Measurement – "signal ladder": platform metrics → agreed actions → business signal.
 * Right-hand stack is offset so each layer reads as deeper / more reliable.
 */
export default function MetaCityMeasurement({ data }: { data: MetaAdsCityPageData["measurement"] }) {
  return (
    <section id="measurement" className="relative overflow-hidden border-t border-white/10 bg-[#08080C] py-20 text-white md:py-28">
      <div className="pointer-events-none absolute right-[-180px] top-10 h-[460px] w-[460px] rounded-full bg-indigo-500/20 blur-[130px]" />

      <div className={`${CONTAINER} relative`}>
        <div className="grid items-start gap-14 lg:grid-cols-12 lg:gap-16">
          {/* copy */}
          <div className="lg:col-span-6">
            <SectionHeading eyebrow={data.eyebrow} title={data.h2} tone="dark" />
            <div className="mt-7 space-y-4 font-poppins text-base leading-relaxed text-gray-300 md:text-lg">
              {data.body.map((p, i) => (
                <p key={i} className={i > 0 ? "text-gray-400" : ""}>
                  {p}
                </p>
              ))}
            </div>

            <div className="mt-7 flex items-start gap-3 rounded-2xl border border-amber-400/25 bg-amber-400/[0.06] p-4">
              <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-amber-300" />
              <p className="font-poppins text-sm leading-relaxed text-amber-100">{data.caution}</p>
            </div>
          </div>

          {/* ladder */}
          <div className="lg:col-span-6">
            <div className="space-y-3">
              {data.layers.map((l, i) => (
                <React.Fragment key={l.label}>
                  <div
                    className="relative overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-r from-white/[0.07] to-white/[0.02] p-5 backdrop-blur transition-colors hover:border-blue-400/40 md:p-6"
                    style={{ marginLeft: `${i * 20}px` }}
                  >
                    <div
                      className="absolute inset-y-0 left-0 w-1 bg-blue-500"
                      style={{ opacity: 0.35 + i * 0.3 }}
                      aria-hidden="true"
                    />
                    <div className="flex items-start gap-4">
                      <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-blue-600/90 text-white">
                        <Icon name={l.icon} className="h-5 w-5" />
                      </span>
                      <div className="flex-1">
                        <div className="flex flex-wrap items-baseline justify-between gap-x-4">
                          <h3 className="font-inter text-lg font-semibold">{l.label}</h3>
                          <span className="font-poppins text-[10px] font-bold uppercase tracking-wider text-gray-500">
                            Layer {i + 1}
                          </span>
                        </div>
                        <p className="mt-0.5 font-poppins text-sm text-gray-400">{l.caption}</p>
                        <ul className="mt-3 flex flex-wrap gap-1.5">
                          {l.items.map((it) => (
                            <li
                              key={it}
                              className="rounded-full border border-white/10 bg-white/[0.05] px-3 py-1 font-poppins text-xs font-medium text-gray-200"
                            >
                              {it}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </div>
                  {i < data.layers.length - 1 && (
                    <div className="flex justify-center text-blue-400/70" style={{ marginLeft: `${i * 20 + 10}px` }}>
                      <ArrowDown className="h-4 w-4" />
                    </div>
                  )}
                </React.Fragment>
              ))}
            </div>

            {/* outcomes */}
            <div className="mt-8 rounded-2xl border border-blue-400/25 bg-blue-500/[0.07] p-5 md:p-6">
              <p className="font-poppins text-xs font-semibold uppercase tracking-wider text-blue-300">
                {data.outcomesLabel}
              </p>
              <ul className="mt-4 grid grid-cols-2 gap-2.5">
                {data.outcomes.map((o, i) => (
                  <li
                    key={o}
                    className="flex items-center gap-3 rounded-xl border border-white/10 bg-[#08080C]/60 px-3.5 py-3"
                  >
                    <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-md bg-blue-600 font-inter text-[11px] font-bold">
                      {i + 1}
                    </span>
                    <span className="font-poppins text-[13px] font-medium text-gray-100">{o}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
