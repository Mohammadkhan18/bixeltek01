import React from "react";
import Link from "next/link";
import { ArrowRight, BarChart3, CheckCircle2, Globe, Layers } from "lucide-react";
import Eyebrow from "./Eyebrow";

export interface ChannelMixIndustryItem {
  industry: string;
  channels: string;
  summary: string;
  href: string;
  linkLabel: string;
}

export interface GrowChannelMixAndPricingProps {
  industries: ChannelMixIndustryItem[];
  pricingCards: { title: string; description: string }[];
  reportMetrics: string[];
}

export default function GrowChannelMixAndPricing({
  industries,
  pricingCards,
  reportMetrics,
}: GrowChannelMixAndPricingProps) {
  return (
    <section
      id="channel-mix-and-pricing"
      className="scroll-mt-32 border-t border-gray-200 bg-[#FAFAFC] py-20 md:py-28"
    >
      <div className="mx-auto w-full px-4 sm:px-6 lg:max-w-[90%] lg:px-8">
        {/* Part 1: How We Choose the Right Channel Mix */}
        <div className="max-w-5xl">
          <Eyebrow>CHANNEL MIX BY INDUSTRY</Eyebrow>
          <h2 className="mt-4 font-inter text-3xl font-bold leading-[1.15] tracking-tight text-[#08080C] md:text-4xl lg:text-5xl">
            How We Choose the Right Channel Mix
          </h2>
          <p className="mt-4 max-w-3xl font-poppins text-base leading-relaxed text-gray-600 md:text-lg">
            We serve organizations across India, Canada, the USA, Saudi Arabia, and the UAE in English and Arabic—selecting channels based on how buyers actually search and compare in your industry.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
          {industries.map((item) => (
            <article
              key={item.industry}
              className="flex flex-col justify-between rounded-2xl border border-gray-200/90 bg-white p-6 shadow-[0_1px_3px_rgba(0,0,0,0.04)]"
            >
              <div>
                <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#1B3BD9] font-poppins">
                  <Layers className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{item.channels}</span>
                </div>
                <h3 className="mt-3 font-inter text-xl font-bold text-[#08080C]">
                  {item.industry}
                </h3>
                <p className="mt-2.5 font-poppins text-sm leading-relaxed text-gray-600">
                  {item.summary}
                </p>
              </div>

              <div className="mt-5 border-t border-gray-100 pt-4">
                <Link
                  href={item.href}
                  className="inline-flex items-center gap-1.5 font-poppins text-xs font-semibold text-[#1B3BD9] hover:underline"
                >
                  <span>{item.linkLabel}</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              </div>
            </article>
          ))}
        </div>

        {/* Part 2: How Growth Work Is Priced + Sample Monthly Report */}
        <div className="mt-16 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-7">
            <Eyebrow>TRANSPARENT PRICING</Eyebrow>
            <h2 className="mt-4 font-inter text-3xl font-bold leading-[1.15] tracking-tight text-[#08080C] sm:text-4xl">
              How Growth Work Is Priced
            </h2>
            <p className="mt-3 font-poppins text-base leading-relaxed text-gray-600">
              Your management fee is always separate from your ad budget—paid directly to Google or Meta from your own account.
            </p>

            <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
              {pricingCards.map((card) => (
                <div
                  key={card.title}
                  className="rounded-2xl border border-gray-200/90 bg-white p-5"
                >
                  <div className="flex items-center gap-2">
                    <Globe className="h-4 w-4 text-[#1B3BD9]" aria-hidden="true" />
                    <h3 className="font-inter text-base font-bold text-[#08080C]">
                      {card.title}
                    </h3>
                  </div>
                  <p className="mt-2 font-poppins text-sm leading-relaxed text-gray-600">
                    {card.description}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="h-full rounded-2xl border border-blue-200/80 bg-white p-6 sm:p-8 shadow-sm">
              <div className="flex items-center gap-2.5 text-xs font-semibold uppercase tracking-wider text-[#1B3BD9] font-poppins">
                <BarChart3 className="h-4 w-4" aria-hidden="true" />
                <span>SAMPLE MONTHLY REPORT</span>
              </div>
              <h3 className="mt-3 font-inter text-2xl font-bold text-[#08080C]">
                What You See Every Month
              </h3>
              <p className="mt-2 font-poppins text-sm leading-relaxed text-gray-600">
                Plain-language reporting tied to calls, form enquiries, and revenue—never vanity impressions.
              </p>
              <ul className="mt-5 space-y-3">
                {reportMetrics.map((metric) => (
                  <li
                    key={metric}
                    className="flex items-start gap-2.5 font-poppins text-sm text-gray-700"
                  >
                    <CheckCircle2
                      className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600"
                      aria-hidden="true"
                    />
                    <span>{metric}</span>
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
