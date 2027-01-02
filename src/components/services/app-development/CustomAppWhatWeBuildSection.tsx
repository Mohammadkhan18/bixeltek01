"use client";

import React from "react";
import { ServiceScopeSection } from "@/components/services/common";

export interface WhatWeBuildCard {
  title: string;
  description: string;
  href?: string;
  linkText?: string;
}

export interface CustomAppWhatWeBuildSectionProps {
  id?: string;
  eyebrow: string;
  h2: string;
  intro: string;
  cards: WhatWeBuildCard[];
}

export default function CustomAppWhatWeBuildSection({
  id = "what-we-build",
  eyebrow,
  h2,
  intro,
  cards,
}: CustomAppWhatWeBuildSectionProps) {
  return (
    <ServiceScopeSection
      id={id}
      eyebrow={eyebrow}
      h2={h2}
      intro={intro}
      cards={cards}
      ctaText="Discuss Your Custom App"
      ctaHref="#final-cta"
    />
  );
}
