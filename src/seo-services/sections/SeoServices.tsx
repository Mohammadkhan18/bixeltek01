"use client";
import type { CSSProperties, ReactNode } from "react";
import { MotionConfig, motion } from "framer-motion";
import { ArrowUpRight, Check, FileText, Link2, MapPin, Navigation, Phone, Search, ShieldCheck, type LucideIcon } from "lucide-react";
import type { SeoCityData } from "../seo-types";
import { Section, SectionHead } from "@/ecommerce-development/sections/_shared";
import s from "./SeoServices.module.css";

function Keywords() {
  return (
    <>
      {[["Service searches", "Ready to buy"], ["Comparison searches", "Evaluating"], ["Question searches", "Learning"]].map(([k, intent]) => (
        <div key={k} className={s.row}>
          <span className={s.grow}>{k}</span>
          <span className={s.badge}>{intent}</span>
        </div>
      ))}
    </>
  );
}

function Technical() {
  return (
    <>
      {[["Crawling", "Can search engines reach it?"], ["Indexing", "Are the right pages listed?"], ["Performance", "Does it load quickly?"]].map(([t, d]) => (
        <div key={t} className={s.row}>
          <span className={s.badge}>{t[0]}</span>
          <span className={s.grow}>{t}<span className={s.sub}>{d}</span></span>
          <Check size={16} />
        </div>
      ))}
    </>
  );
}

function OnPage() {
  return (
    <>
      {[["Title", "85%"], ["H1", "65%"], ["H2", "45%"]].map(([tag, width]) => (
        <div key={tag} className={s.row}>
          <span className={s.badge} style={{ width: "3.25rem" }}>{tag}</span>
          <span className={s.grow}><span className={s.line} style={{ width }} /></span>
        </div>
      ))}
    </>
  );
}

function Content() {
  return (
    <div className={s.pages}>
      {["Service", "Landing", "Guide"].map((t) => (
        <div key={t} className={s.page}>
          <span className={s.cover} />
          {t}
          <span className={s.line} />
          <span className={s.line} style={{ width: "65%" }} />
          <span className={s.button} />
        </div>
      ))}
    </div>
  );
}

function Local() {
  const actions: [LucideIcon, string][] = [[Phone, "Call"], [Navigation, "Directions"], [ArrowUpRight, "Website"]];
  return (
    <>
      <div className={s.map}>
        <span className={s.road} style={{ left: "-5%", top: "30%", width: "110%", height: 9, transform: "rotate(6deg)" }} />
        <span className={s.road} style={{ left: "32%", top: "-20%", width: 9, height: "140%", transform: "rotate(14deg)" }} />
        <span className={s.pin}><MapPin size={22} /></span>
      </div>
      <div className={s.actions}>
        {actions.map(([Icon, label]) => (
          <span key={label} className={s.action}><Icon size={12} />{label}</span>
        ))}
      </div>
    </>
  );
}

function Authority() {
  return (
    <>
      {[["Credible links", "Links"], ["Digital mentions", "Mentions"], ["Directories and press", "Listings"]].map(([t, tag]) => (
        <div key={t} className={s.row}>
          <span className={s.grow}>{t}</span>
          <span className={s.badge}>{tag}</span>
        </div>
      ))}
    </>
  );
}

/* per card: tile fill, text colour, pale tint for badges, panel header and mockup */
const CARDS: { fill: string; ink: string; tint: string; label: string; Icon: LucideIcon; Visual: () => ReactNode }[] = [
  { fill: "#DCCDF8", ink: "#31157A", tint: "#EEE7FC", label: "Keyword research", Icon: Search, Visual: Keywords },
  { fill: "#F6A6C1", ink: "#6E1442", tint: "#FCE1EA", label: "Site health", Icon: ShieldCheck, Visual: Technical },
  { fill: "#CFE3A8", ink: "#2C5A1B", tint: "#E8F2D5", label: "Page structure", Icon: Link2, Visual: OnPage },
  { fill: "#FFE28A", ink: "#5E4500", tint: "#FFF3C6", label: "Content plan", Icon: FileText, Visual: Content },
  { fill: "#F7B07C", ink: "#702A0B", tint: "#FCE3D0", label: "Your business profile", Icon: MapPin, Visual: Local },
  { fill: "#B8CBDD", ink: "#1C3A58", tint: "#E1E9F1", label: "Link sources", Icon: ArrowUpRight, Visual: Authority },
];

export default function SeoServices({ d }: { d: SeoCityData["services"] }) {
  return (
    <Section tone="light" className="py-16 lg:py-20">
      <SectionHead eyebrow={d.eyebrow} title={d.heading} intro={d.intro ?? ""} align="center" className="max-w-4xl" />

      <MotionConfig reducedMotion="user">
        <div className={s.grid}>
          {d.items.map((x, i) => {
            const { fill, ink, tint, label, Icon, Visual } = CARDS[i % CARDS.length];
            return (
              <motion.article
                key={x.title}
                className={s.tile}
                style={{ "--fill": fill, "--ink": ink, "--tint": tint } as CSSProperties}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                whileHover={{ y: -6 }}
                viewport={{ once: true, margin: "-40px" }}
              >
                <h3 className={`${s.title} font-inter text-xl font-bold leading-snug tracking-tight lg:text-2xl`}>{x.title}</h3>
                <p className={`${s.text} font-poppins text-sm leading-relaxed`}>{x.description}</p>
                <div aria-hidden className={s.panel}>
                  <div className={s.header}><Icon size={15} />{label}</div>
                  <div className={s.body}><Visual /></div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </MotionConfig>
    </Section>
  );
}