"use client";

import React from "react";
import { ArrowRight, CheckCircle2, Workflow } from "lucide-react";
import Eyebrow from "./Eyebrow";

export interface ExampleWorkflowItem {
  tag: string;
  title: string;
  before: string;
  after: string;
  outcome: string;
}

export interface AutomateReliabilityItem {
  title: string;
  description: string;
}

export interface AutomateExampleWorkflowsProps {
  workflows: ExampleWorkflowItem[];
  reliability?: AutomateReliabilityItem[];
}

export default function AutomateExampleWorkflows({
  workflows,
}: AutomateExampleWorkflowsProps) {
  const stepPositions = [
    "lg:mt-48",
    "lg:mt-24",
    "lg:mt-0",
  ];

  return (
    <section
      id="example-workflows"
      className="scroll-mt-32 border-t border-gray-200 bg-white py-20 md:py-28 relative overflow-hidden"
    >
      <div className="mx-auto w-full px-4 sm:px-6 lg:max-w-[90%] lg:px-8 relative z-10">
        {/* Top-Left Header Block (matches reference image) */}
        <div className="max-w-xl lg:mb-6">
          <Eyebrow>EXAMPLE WORKFLOWS</Eyebrow>
          <h2 className="mt-4 font-inter text-3xl font-bold leading-[1.15] tracking-tight text-[#08080C] md:text-4xl lg:text-5xl">
            Example Workflows: Before &amp; After Automation
          </h2>
          <p className="mt-4 font-poppins text-base leading-relaxed text-gray-600 md:text-lg">
            Real workflows we run—including our own internal SalesGrid CRM stack—showing how connecting systems removes manual copying and speeds up replies.
          </p>
          <div className="mt-6">
            <a
              href="#automation-project"
              className="inline-flex items-center gap-2 rounded-full bg-[#670EF7] hover:bg-[#580bd4] px-6 py-3 font-poppins text-sm font-semibold text-white shadow-md shadow-[#670EF7]/25 transition-colors"
            >
              <span>Get Started</span>
              <ArrowRight className="w-4 h-4" />
            </a>
          </div>
        </div>

        {/* Ascending Curved Wave + 3 Steps */}
        <div className="relative mt-12 lg:mt-0">
          {/* Desktop Ascending S-Curve SVG */}
          <svg
            aria-hidden="true"
            viewBox="0 0 1200 420"
            fill="none"
            preserveAspectRatio="none"
            className="hidden lg:block absolute inset-x-0 top-0 w-full h-[380px] pointer-events-none z-0"
          >
            <defs>
              <linearGradient id="workflowWaveGrad" x1="0%" y1="100%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#670EF7" />
                <stop offset="50%" stopColor="#4F46E5" />
                <stop offset="100%" stopColor="#2563EB" />
              </linearGradient>
            </defs>
            <path
              d="M 40 245 C 120 340, 210 340, 320 265 C 430 190, 500 205, 600 185 C 720 160, 810 45, 960 45 C 1030 45, 1080 55, 1130 60"
              stroke="url(#workflowWaveGrad)"
              strokeWidth="3.5"
              strokeLinecap="round"
            />
          </svg>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-10 lg:gap-12 relative z-10 items-start">
            {workflows.slice(0, 3).map((wf, idx) => (
              <article
                key={wf.title}
                className={`relative pt-2 ${stepPositions[idx] ?? ""}`}
              >
                {/* Big Faint Watermark Number */}
                <span
                  aria-hidden="true"
                  className="hidden lg:block absolute right-6 -top-4 font-inter text-[140px] font-black leading-none text-gray-100 select-none pointer-events-none z-0"
                >
                  {idx + 1}
                </span>

                {/* Node on the Curve */}
                <div className="relative z-10 w-12 h-12 rounded-2xl bg-white border border-gray-100 shadow-[0_12px_30px_rgba(15,23,42,0.08)] flex items-center justify-center mb-5">
                  <span className="w-3.5 h-3.5 rounded-full bg-gradient-to-br from-[#670EF7] to-[#2563EB] shadow-[0_0_10px_rgba(103,14,247,0.45)]" />
                </div>

                {/* Step Content */}
                <div className="relative z-10 space-y-2.5 max-w-sm">
                  <span className="inline-flex items-center gap-1.5 rounded-md bg-blue-50 px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wider text-[#1B3BD9] font-poppins">
                    <Workflow className="h-3.5 w-3.5" aria-hidden="true" />
                    {wf.tag}
                  </span>

                  <h3 className="font-inter text-lg sm:text-xl font-bold leading-snug text-[#08080C]">
                    {wf.title}
                  </h3>

                  <p className="font-poppins text-sm leading-relaxed text-gray-600">
                    <span className="font-semibold text-rose-700">Before:</span>{" "}
                    {wf.before}
                  </p>

                  <p className="font-poppins text-sm leading-relaxed text-gray-700">
                    <span className="font-semibold text-emerald-700">After:</span>{" "}
                    {wf.after}
                  </p>

                  <div className="flex items-center gap-2 pt-1 font-poppins text-xs font-semibold text-[#1B3BD9]">
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600" aria-hidden="true" />
                    <span>{wf.outcome}</span>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
