"use client";

import React from "react";
import { ServiceScopeSection } from "@/components/services/common";
import { webDesignScopeData } from "@/data/service/webdesing";

export default function WebDesignScopePreview() {
  return (
    <ServiceScopeSection
      id="included"
      eyebrow={webDesignScopeData.eyebrow}
      h2={webDesignScopeData.h2}
      intro={webDesignScopeData.intro}
      cards={webDesignScopeData.cards}
      scopeNote={webDesignScopeData.scopeNote}
      ctaText="Plan Your Website"
      ctaHref="#website-project"
    />
  );
}
