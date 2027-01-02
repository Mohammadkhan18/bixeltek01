"use client";

import React from "react";
import { motion } from "framer-motion";
import {
  Users2,
  Search,
  Network,
  PenTool,
  Code2,
  ShieldCheck,
  Rocket,
  ChevronRight,
  ChevronLeft,
  type LucideIcon,
} from "lucide-react";

export interface ProcessStageItem {
  stageNumber: string;
  title: string;
  description: string;
  /** Optional override. Defaults are picked by position below. */
  icon?: LucideIcon;
}

export interface ServiceProcessProps {
  id?: string;
  eyebrow: string;
  h2: string;
  intro?: string;
  stages: ProcessStageItem[];
  supportingParagraph?: string;
  variant?: "default" | "wave";
  titleClassName?: string;
}

// Default icons by position: Discovery, Architecture, Design, Development, Testing, Launch
const DEFAULT_ICONS: LucideIcon[] = [Search, Network, PenTool, Code2, ShieldCheck, Rocket];

const NODE = "3.5rem"; // node size (w-14 / h-14)
const HALF_NODE = "1.75rem"; // vertical centre of node = where the line runs

/* ---------- Node (icon badge) ---------- */
function Node({ Icon, number }: { Icon: LucideIcon; number: string }) {
  return (
    <div className="relative z-10 flex-shrink-0" style={{ width: NODE }}>
      {/* soft glow */}
      <div className="absolute inset-0 rounded-2xl bg-blue-500/30 blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
      <div className="relative w-14 h-14 rounded-2xl bg-gradient-to-br from-blue-500 via-blue-600 to-indigo-600 text-white flex items-center justify-center shadow-lg shadow-blue-500/30 ring-4 ring-white group-hover:-translate-y-1 group-hover:scale-105 transition-transform duration-300">
        <Icon className="w-6 h-6" strokeWidth={2} />
      </div>
      {/* step number badge */}
      <span className="absolute -top-2 -right-2 w-6 h-6 rounded-full bg-white border-2 border-blue-500 text-blue-600 text-[10px] font-poppins font-bold flex items-center justify-center shadow-sm">
        {number}
      </span>
    </div>
  );
}

export default function ServiceProcess({
  id = "process",
  eyebrow,
  h2,
  intro,
  stages,
  supportingParagraph,
  variant = "default",
  titleClassName = "",
}: ServiceProcessProps) {
  const total = stages.length;

  if (variant === "wave") {
    return (
      <section
        id={id}
        className="scroll-mt-24 py-24 bg-gradient-to-b from-white via-[#F8FAFF] to-white text-[#08080C] relative border-t border-gray-200 overflow-hidden"
      >
        <div className="w-full lg:max-w-[92%] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-5xl mb-16 lg:mb-20 mx-auto text-center">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-50 border border-blue-200 text-blue-600 text-xs font-poppins font-semibold uppercase tracking-wider mb-4">
              <span className="w-1.5 h-1.5 rounded-full bg-blue-600" />
              <span>{eyebrow}</span>
            </div>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold font-inter text-[#08080C] tracking-tight leading-[1.15] mb-5">
              {h2}
            </h2>
            {intro && (
              <p className="text-base md:text-lg text-gray-700 font-poppins leading-relaxed max-w-3xl mx-auto">
                {intro}
              </p>
            )}
          </div>

          <div className="relative xl:pb-8">
            {/* Desktop Curved S-Wave Connector Path */}
            <svg
              aria-hidden="true"
              viewBox="0 0 1440 420"
              fill="none"
              preserveAspectRatio="none"
              className="hidden xl:block absolute inset-0 w-full h-full pointer-events-none z-0"
            >
              <defs>
                <linearGradient
                  id="processWaveGrad"
                  x1="0%"
                  y1="0%"
                  x2="100%"
                  y2="0%"
                >
                  <stop offset="0%" stopColor="#93C5FD" stopOpacity="0.45" />
                  <stop offset="50%" stopColor="#818CF8" stopOpacity="0.45" />
                  <stop offset="100%" stopColor="#A78BFA" stopOpacity="0.45" />
                </linearGradient>
              </defs>
              <path
                d="M 120 95 L 210 95 Q 240 95 240 125 L 240 280 Q 240 310 270 310 L 450 310 Q 480 310 480 280 L 480 125 Q 480 95 510 95 L 690 95 Q 720 95 720 125 L 720 280 Q 720 310 750 310 L 930 310 Q 960 310 960 280 L 960 125 Q 960 95 990 95 L 1170 95 Q 1200 95 1200 125 L 1200 280 Q 1200 310 1230 310 L 1320 310"
                stroke="url(#processWaveGrad)"
                strokeWidth="8"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-6 items-start relative z-10">
              {stages.map((stage, idx) => {
                const Icon = stage.icon ?? DEFAULT_ICONS[idx % DEFAULT_ICONS.length];
                const isLower = idx % 2 === 1;

                return (
                  <motion.div
                    key={idx}
                    initial={{ opacity: 0, y: 24 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: idx * 0.08 }}
                    className={`group w-full max-w-[260px] mx-auto bg-white rounded-2xl border border-gray-100/90 shadow-[0_18px_50px_rgba(15,23,42,0.06)] hover:shadow-[0_24px_60px_rgba(37,99,235,0.12)] hover:border-blue-200 transition-all duration-300 p-5 flex flex-col items-center text-center ${
                      isLower ? "xl:mt-20" : "xl:mt-0"
                    }`}
                  >
                    <div className="relative w-14 h-[62px] flex items-center justify-center mb-4 drop-shadow-[0_10px_18px_rgba(37,99,235,0.28)] group-hover:scale-105 transition-transform duration-300">
                      <svg
                        viewBox="0 0 64 72"
                        fill="none"
                        aria-hidden="true"
                        className="w-full h-full"
                      >
                        <defs>
                          <linearGradient
                            id={`procHexGrad-${idx}`}
                            x1="0"
                            y1="0"
                            x2="64"
                            y2="72"
                            gradientUnits="userSpaceOnUse"
                          >
                            <stop offset="0%" stopColor="#2563EB" />
                            <stop offset="100%" stopColor="#4F46E5" />
                          </linearGradient>
                        </defs>
                        <path
                          d="M32 2L60 18V54L32 70L4 54V18L32 2Z"
                          fill={`url(#procHexGrad-${idx})`}
                        />
                      </svg>
                      <Icon
                        className="w-6 h-6 text-white absolute"
                        aria-hidden="true"
                      />
                    </div>

                    <span className="text-[11px] font-semibold uppercase tracking-widest text-blue-600 font-poppins mb-1.5">
                      STAGE {stage.stageNumber}
                    </span>

                    <h3 className="text-base font-bold font-inter text-[#08080C] group-hover:text-blue-600 transition-colors leading-snug">
                      {stage.title}
                    </h3>

                    <div className="w-7 h-0.5 rounded-full bg-blue-600 my-2.5" />

                    <p className="text-xs text-gray-600 font-poppins leading-relaxed">
                      {stage.description}
                    </p>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section
      id={id}
      className="scroll-mt-24 py-24 bg-white text-[#08080C] relative border-t border-gray-200 overflow-hidden"
    >
      <div className="relative w-full lg:max-w-[90%] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header & Intro */}
        <div className="max-w-7xl mb-16 mx-auto md:text-center">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-50 border border-blue-200 text-blue-600 text-xs font-poppins font-semibold uppercase tracking-wider mb-4">
            <span className="w-1.5 h-1.5 rounded-full bg-blue-600" />
            <span>{eyebrow}</span>
          </div>
          <h2 className={`text-3xl md:text-4xl lg:text-5xl font-bold font-inter text-[#08080C] tracking-tight leading-[1.15] mb-5 ${titleClassName}`}>
            {h2}
          </h2>
          {intro && (
            <p className="text-base md:text-lg text-gray-700 font-poppins leading-relaxed max-w-4xl mx-auto">
              {intro}
            </p>
          )}
        </div>

        {/* Single responsive process grid (01 -> 06 in DOM and visual order) */}
        <div className="relative max-w-6xl mx-auto">
          {/* Mobile / tablet vertical connector */}
          <div
            className="lg:hidden absolute w-0.5 bg-gradient-to-b from-blue-300 via-indigo-300 to-purple-300 rounded-full"
            style={{ left: HALF_NODE, top: HALF_NODE, bottom: HALF_NODE, transform: "translateX(-50%)" }}
            aria-hidden
          />

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 lg:gap-x-8 lg:gap-y-14">
            {stages.map((stage, idx) => {
              const Icon = stage.icon ?? DEFAULT_ICONS[idx % DEFAULT_ICONS.length];
              const isLast = idx === total - 1;
              const row = Math.floor(idx / 3);
              const isReversedRow = row % 2 === 1;
              const posInRow = idx % 3;
              // Visual column (1-indexed) on lg screens: 1,2,3 on even rows; 3,2,1 on odd rows
              const lgCol = isReversedRow ? 3 - posInRow : posInRow + 1;
              const lgRow = row + 1;

              const hasNextInRow = posInRow < 2 && idx < total - 1;
              const hasRightConnector = !isReversedRow && hasNextInRow;
              const hasLeftConnector = isReversedRow && hasNextInRow;
              // Turn down from end of row (posInRow === 2) to next row
              const hasDownTurnRight = !isReversedRow && posInRow === 2 && idx < total - 1;
              const hasDownTurnLeft = isReversedRow && posInRow === 2 && idx < total - 1;

              const stepNumber = String(idx + 1).padStart(2, "0");

              const lgPlacementClass =
                lgCol === 1
                  ? "lg:col-start-1"
                  : lgCol === 2
                  ? "lg:col-start-2"
                  : "lg:col-start-3";
              const lgRowClass =
                lgRow === 1
                  ? "lg:row-start-1"
                  : lgRow === 2
                  ? "lg:row-start-2"
                  : lgRow === 3
                  ? "lg:row-start-3"
                  : "";

              return (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.45, delay: posInRow * 0.1 }}
                  className={`group relative flex lg:flex-col items-start lg:items-center gap-4 sm:gap-5 lg:gap-0 ${lgPlacementClass} ${lgRowClass}`}
                >
                  {/* Desktop horizontal connector -> right (even rows: 01->02->03) */}
                  {hasRightConnector && (
                    <div
                      className="hidden lg:flex items-center justify-center absolute pointer-events-none"
                      style={{
                        top: HALF_NODE,
                        left: "50%",
                        width: "calc(100% + 2rem)",
                        transform: "translateY(-50%)",
                      }}
                      aria-hidden
                    >
                      <div className="w-full h-0.5 bg-gradient-to-r from-blue-300 to-indigo-300 rounded-full" />
                      <span className="absolute left-1/2 -translate-x-1/2 w-6 h-6 rounded-full bg-white border border-indigo-200 text-indigo-500 flex items-center justify-center shadow-sm">
                        <ChevronRight className="w-3.5 h-3.5" />
                      </span>
                    </div>
                  )}

                  {/* Desktop horizontal connector -> left (odd rows: 04->05->06) */}
                  {hasLeftConnector && (
                    <div
                      className="hidden lg:flex items-center justify-center absolute pointer-events-none"
                      style={{
                        top: HALF_NODE,
                        right: "50%",
                        width: "calc(100% + 2rem)",
                        transform: "translateY(-50%)",
                      }}
                      aria-hidden
                    >
                      <div className="w-full h-0.5 bg-gradient-to-l from-blue-300 to-indigo-300 rounded-full" />
                      <span className="absolute left-1/2 -translate-x-1/2 w-6 h-6 rounded-full bg-white border border-indigo-200 text-indigo-500 flex items-center justify-center shadow-sm">
                        <ChevronLeft className="w-3.5 h-3.5" />
                      </span>
                    </div>
                  )}

                  {/* Desktop U-turn curve on the right (03 -> 04) */}
                  {hasDownTurnRight && (
                    <div
                      className="hidden lg:block absolute pointer-events-none border-t-2 border-r-2 border-b-2 border-indigo-300 rounded-r-3xl"
                      style={{
                        top: HALF_NODE,
                        left: "50%",
                        width: "calc(50% + 2.5rem)",
                        height: "calc(100% + 3.5rem)",
                      }}
                      aria-hidden
                    />
                  )}

                  {/* Desktop U-turn curve on the left (if >6 steps) */}
                  {hasDownTurnLeft && (
                    <div
                      className="hidden lg:block absolute pointer-events-none border-t-2 border-l-2 border-b-2 border-indigo-300 rounded-l-3xl"
                      style={{
                        top: HALF_NODE,
                        right: "50%",
                        width: "calc(50% + 2.5rem)",
                        height: "calc(100% + 3.5rem)",
                      }}
                      aria-hidden
                    />
                  )}

                  <Node Icon={Icon} number={stepNumber} />

                  <div
                    className={`flex-1 min-w-0 lg:mt-5 w-full rounded-2xl border p-4 sm:p-5 lg:text-center transition-all duration-300 group-hover:-translate-y-1 group-hover:shadow-xl group-hover:shadow-blue-500/10 group-hover:border-blue-300 ${
                      isLast
                        ? "bg-gradient-to-b from-blue-50 to-white border-blue-200"
                        : "bg-gradient-to-b from-gray-50 to-white border-gray-200"
                    }`}
                  >
                    <h3 className="text-lg lg:text-xl font-bold font-inter text-[#08080C] group-hover:text-blue-600 transition-colors mb-1.5 lg:mb-2">
                      {stage.title}
                    </h3>
                    <p className="text-sm text-gray-600 font-poppins leading-relaxed">
                      {stage.description}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* Collaborative Expectations Banner */}
        {supportingParagraph && (<div className="mt-16 p-6 sm:p-8 rounded-2xl bg-gray-50 border border-gray-200 flex flex-col text-center items-center gap-4 max-w-4xl mx-auto shadow-sm">
          <div className="w-10 h-10 rounded-xl bg-blue-50 border border-blue-100 flex items-center justify-center flex-shrink-0 text-blue-600">
            <Users2 className="w-5 h-5" />
          </div>
          <div className="space-y-1">
            <div className="text-xs font-bold uppercase tracking-wider text-gray-500 font-poppins">
              Partnership & Feedback Alignment
            </div>
            <p className="text-sm sm:text-base text-gray-700 font-poppins leading-relaxed">
              {supportingParagraph ||
                "Successful projects depend on prompt feedback during review stages and clear alignment on scope and commercial requirements."}
            </p>
          </div>
        </div>)}
      </div>
    </section>
  );
}