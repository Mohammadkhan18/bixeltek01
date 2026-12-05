"use client";

import React from "react";
import {
  ArrowRight,
  BadgeCheck,
  Building2,
  CheckCircle2,
  Clock,
  Compass,
  Database,
  Eye,
  FileText,
  Globe,
  Handshake,
  Layers,
  Link2,
  Mail,
  Megaphone,
  MapPin,
  MousePointerClick,
  PenTool,
  Phone,
  RefreshCw,
  Rocket,
  ScanSearch,
  Search,
  ShieldCheck,
  ShoppingBag,
  SlidersHorizontal,
  Sparkles,
  Stethoscope,
  Target,
  TrendingUp,
  Users,
  Zap,
  BarChart3,
  type LucideIcon,
} from "lucide-react";
import type { IconName } from "@/data/meta-ads-city/types";
import { openBookingModal } from "./booking";

/* ───────── icon registry (data stores names, not components) ───────── */
export const ICONS: Record<IconName, LucideIcon> = {
  target: Target,
  layers: Layers,
  pen: PenTool,
  sliders: SlidersHorizontal,
  scan: ScanSearch,
  chart: BarChart3,
  users: Users,
  megaphone: Megaphone,
  click: MousePointerClick,
  file: FileText,
  phone: Phone,
  bag: ShoppingBag,
  refresh: RefreshCw,
  stethoscope: Stethoscope,
  compass: Compass,
  rocket: Rocket,
  shield: ShieldCheck,
  link: Link2,
  eye: Eye,
  pin: MapPin,
  check: CheckCircle2,
  sparkles: Sparkles,
  clock: Clock,
  building: Building2,
  badge: BadgeCheck,
  handshake: Handshake,
  database: Database,
  search: Search,
  globe: Globe,
  zap: Zap,
  trending: TrendingUp,
  mail: Mail,
};

export function Icon({ name, className }: { name: IconName; className?: string }) {
  const C = ICONS[name] ?? Sparkles;
  return <C className={className} aria-hidden="true" />;
}

export type Tone = "light" | "dark";

/* ───────── layout shell ───────── */
export const CONTAINER = "w-full lg:max-w-[90%] mx-auto px-4 sm:px-6 lg:px-8";

/* ───────── eyebrow (same pill as ServiceOverviewSection) ───────── */
export function Eyebrow({ children, tone = "light" }: { children: React.ReactNode; tone?: Tone }) {
  const cls =
    tone === "dark"
      ? "bg-blue-500/10 border-blue-400/25 text-blue-300"
      : "bg-blue-50 border-blue-200 text-blue-600";
  const dot = tone === "dark" ? "bg-blue-400" : "bg-blue-600";
  return (
    <div
      className={`inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border text-xs font-poppins font-semibold uppercase tracking-wider ${cls}`}
    >
      <span className={`w-1.5 h-1.5 rounded-full ${dot}`} />
      <span>{children}</span>
    </div>
  );
}

/* ───────── section heading block ───────── */
export function SectionHeading({
  eyebrow,
  title,
  intro,
  tone = "light",
  className = "",
  titleClassName = "",
}: {
  eyebrow: string;
  title: string;
  intro?: string;
  tone?: Tone;
  className?: string;
  titleClassName?: string;
}) {
  return (
    <div className={className}>
      <Eyebrow tone={tone}>{eyebrow}</Eyebrow>
      <h2
        className={`mt-5 text-3xl md:text-4xl lg:text-5xl font-bold font-inter tracking-tight leading-[1.15] ${
          tone === "dark" ? "text-white" : "text-[#08080C]"
        } ${titleClassName}`}
      >
        {title}
      </h2>
      {intro && (
        <p
          className={`mt-5 text-base md:text-lg font-poppins leading-relaxed ${
            tone === "dark" ? "text-gray-400" : "text-gray-600"
          }`}
        >
          {intro}
        </p>
      )}
    </div>
  );
}

/* ───────── CTA button → opens booking modal ───────── */
export function CtaButton({
  label,
  tone = "light",
  source,
  className = "",
}: {
  label: string;
  tone?: Tone;
  source?: string;
  className?: string;
}) {
  return (
    <button
      type="button"
      onClick={() => openBookingModal(source ?? label)}
      className={`group inline-flex items-center gap-3 rounded-full pl-6 pr-2 py-2 font-poppins text-sm sm:text-[15px] font-semibold transition-all duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 focus-visible:ring-offset-2 ${
        tone === "dark"
          ? "bg-blue-600 text-white hover:bg-blue-500 shadow-[0_10px_40px_-10px_rgba(37,99,235,0.8)] focus-visible:ring-offset-[#08080C]"
          : "bg-[#08080C] text-white hover:bg-blue-600 shadow-[0_10px_30px_-12px_rgba(8,8,12,0.6)]"
      } ${className}`}
    >
      <span className="py-1.5">{label}</span>
      <span className="flex h-9 w-9 items-center justify-center rounded-full bg-white text-[#08080C] transition-transform duration-300 group-hover:translate-x-0.5">
        <ArrowRight className="h-4 w-4" />
      </span>
    </button>
  );
}

/* ───────── dev-only flag for placeholder blocks ───────── */
export function PlaceholderFlag({ show }: { show?: boolean }) {
  if (!show || process.env.NODE_ENV === "production") return null;
  return (
    <span className="pointer-events-none absolute right-3 top-3 z-20 rounded-md bg-amber-400 px-2 py-0.5 font-poppins text-[10px] font-bold uppercase tracking-wider text-amber-950">
      Placeholder
    </span>
  );
}
