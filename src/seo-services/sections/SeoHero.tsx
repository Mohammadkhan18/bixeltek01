"use client";
import Image, { type StaticImageData } from "next/image";
import { MotionConfig, motion } from "framer-motion";
import { MapPin, Search, Send, type LucideIcon } from "lucide-react";
import type { SeoCityData } from "../seo-types";
import s from "./SeoHero.module.css";

function Shot({ src, alt, priority, sizes }: { src?: string | StaticImageData; alt: string; priority?: boolean; sizes: string }) {
  return (
    <div className={s.frame}>
    <div className={s.shot}>
      {src ? (
        <Image src={src} alt={alt} fill priority={priority} sizes={sizes} className={s.img} />
      ) : (
        <div className={s.empty}>Dashboard image (16:10)</div>
      )}
    </div>
    </div>
  );
}

const CHIPS: { label: string; Icon: LucideIcon; pos: string }[] = [
  { label: "Keyword visibility", Icon: Search, pos: s.chipLeft },
  { label: "Local search", Icon: MapPin, pos: s.chipRight },
  { label: "New enquiry", Icon: Send, pos: s.chipLow },
];

export default function SeoHero({ data, city, onBook }: { data: SeoCityData["hero"]; city: string; onBook?: () => void }) {
  return (
    <section className={s.hero}>
      <div className={s.copy}>
        {data.eyebrow && <span className={s.eyebrow}>{data.eyebrow}</span>}

        <h1 className={`${s.title} font-inter`}>
          {data.h1}
          {data.h1Accent && <span className={s.accent}>{data.h1Accent}</span>}
        </h1>

        <p className={`${s.body} font-poppins`}>{data.body}</p>

        {onBook ? (
          <button type="button" onClick={onBook} className={s.cta}>{data.primaryCta}</button>
        ) : (
          <a href="#plan-seo" className={s.cta}>{data.primaryCta}</a>
        )}
      </div>

      {/* dashboards, each on its own purple backing */}
      <MotionConfig reducedMotion="user">
        <div className={s.stage}>
          <div className={s.fan}>
            <div aria-hidden className={`${s.side} ${s.sideLeft}`}>
              <Shot src={data.imageLeft ?? data.image} alt="" sizes="560px" />
            </div>
            <div aria-hidden className={`${s.side} ${s.sideRight}`}>
              <Shot src={data.imageRight ?? data.image} alt="" sizes="560px" />
            </div>
            <motion.div className={s.main} initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}>
              <Shot src={data.image} alt={`SEO performance dashboard for a ${city} business`} priority sizes="(min-width:1024px) 860px, 92vw" />
            </motion.div>
          </div>

          {CHIPS.map(({ label, Icon, pos }, i) => (
            <motion.span key={label} aria-hidden className={`${s.chip} ${pos}`} animate={{ y: [0, -10, 0] }} transition={{ duration: 4.5, delay: i * 0.9, repeat: Infinity, ease: "easeInOut" }}>
              <span className={s.chipIcon}><Icon size={16} /></span>
              {label}
            </motion.span>
          ))}
        </div>
      </MotionConfig>
    </section>
  );
}