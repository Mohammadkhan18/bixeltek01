"use client";
import Link from "next/link";
import { Plus } from "lucide-react";
import type { SeoCityData as D } from "../seo-types";
import { Section, SectionHead, cx } from "@/ecommerce-development/sections/_shared";

const h3 = "font-inter text-lg font-bold text-[#08080C]";
const p = "mt-2 font-poppins text-sm leading-relaxed text-gray-600";

function Head({ d }: { d: { eyebrow: string; heading: string; intro?: string } }) {
  return <SectionHead eyebrow={d.eyebrow} title={d.heading} intro={d.intro ?? ""} align="center" className="max-w-4xl" />;
}

// cards alternate: solid purple (01, 03), then white with a purple border (02, 04)
const purple = { card: "bg-bx-primary", title: "text-white", text: "text-white/85", num: "text-white" };
const white = { card: "bg-white", title: "text-[#08080C]", text: "text-gray-600", num: "text-bx-primary" };

export function Why({ d }: { d: D["whyBixeltek"] }) {
  return (
    <Section tone="light" className="py-16 lg:py-20">
      <Head d={d} />
      <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
        {d.items.map((x, i) => {
          const c = i % 2 === 0 ? purple : white;
          return (
            <article key={x.title} className={cx("rounded-3xl border-2 border-bx-primary p-7", c.card)}>
              <span aria-hidden className={cx("font-inter text-4xl font-extrabold tabular-nums", c.num)}>
                {String(i + 1).padStart(2, "0")}
              </span>
              <h3 className={cx("mt-6 font-inter text-xl font-bold", c.title)}>{x.title}</h3>
              <p className={cx("mt-3 font-poppins text-sm leading-relaxed", c.text)}>{x.description}</p>
            </article>
          );
        })}
      </div>
    </Section>
  );
}

export function Proof({ d }: { d: D["proof"] }) {
  return (
    <Section tone="light">
      <Head d={d} />
      <div className="mt-12 grid gap-6 lg:grid-cols-3">
        {d.items.map((x) => (
          <Link key={x.title} href={x.href} className="flex flex-col rounded-3xl border border-bx-primary/15 bg-white p-8 transition hover:border-bx-primary">
            <span className="text-xs font-semibold text-gray-500">{x.category}</span>
            <strong className="mt-4 font-inter text-3xl font-bold text-bx-primary">{x.result}</strong>
            <h3 className={`${h3} mt-4`}>{x.title}</h3><p className={p}>{x.description}</p>
            {x.note && <p className="mt-auto pt-5 text-xs text-gray-500">{x.note}</p>}
          </Link>
        ))}
      </div>
    </Section>
  );
}

export function Faq({ d }: { d: D["faq"] }) {
  return (
    <Section tone="light">
      <Head d={d} />
      <div className="mx-auto mt-12 max-w-3xl divide-y divide-bx-primary/15 border-y border-bx-primary/15">
        {d.items.map((f) => (
          <details key={f.question} className="group py-5">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-inter font-semibold text-[#08080C]">
              {f.question}<Plus aria-hidden className="h-5 w-5 shrink-0 text-bx-primary transition group-open:rotate-45" />
            </summary>
            <p className={p}>{f.answer}</p>
          </details>
        ))}
      </div>
    </Section>
  );
}

export function FinalCta({ d }: { d: D["finalCta"] }) {
  return (
    <Section tone="light">
      <div className="rounded-[32px] bg-bx-night px-6 py-14 text-center text-white md:px-12">
        <p className="text-sm font-semibold text-white/70">{d.eyebrow}</p>
        <h2 className="mx-auto mt-4 max-w-2xl font-inter text-3xl font-bold md:text-4xl">{d.heading}</h2>
        <p className="mx-auto mt-4 max-w-2xl text-white/75">{d.body}</p>
        <Link href={d.href} className="mt-8 inline-block rounded-xl bg-bx-primary px-7 py-3.5 font-semibold text-white hover:opacity-90">{d.cta}</Link>
      </div>
    </Section>
  );
}