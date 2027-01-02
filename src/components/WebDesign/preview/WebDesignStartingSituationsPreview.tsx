"use client";

import React from "react";
import {
  Rocket,
  Paintbrush,
  TrendingDown,
  Sparkles,
  Search,
  Maximize2,
} from "lucide-react";
import ErpObservabilityInfographic from "@/components/services/erp/ErpObservabilityInfographic";
import { webStartingSituationsData } from "@/data/service/webdesing";

const situationIcons = [
  <Rocket key="0" className="h-6 w-6" aria-hidden="true" />,
  <Paintbrush key="1" className="h-6 w-6" aria-hidden="true" />,
  <TrendingDown key="2" className="h-6 w-6" aria-hidden="true" />,
  <Sparkles key="3" className="h-6 w-6" aria-hidden="true" />,
  <Search key="4" className="h-6 w-6" aria-hidden="true" />,
  <Maximize2 key="5" className="h-6 w-6" aria-hidden="true" />,
];

export default function WebDesignStartingSituationsPreview() {
  return (
    <ErpObservabilityInfographic
      id="starting-situations"
      eyebrow={webStartingSituationsData.eyebrow}
      h2={webStartingSituationsData.h2}
      intro={webStartingSituationsData.intro}
      points={webStartingSituationsData.cards}
      icons={situationIcons}
      ctaText={webStartingSituationsData.buttonText}
      ctaHref={webStartingSituationsData.buttonHref}
    />
  );
}
