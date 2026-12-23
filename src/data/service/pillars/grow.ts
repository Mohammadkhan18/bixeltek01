// data/services/grow.ts

export interface GrowMetadata {
  title: string;
  description: string;
  keywords: string[];
  canonical: string;
}

export interface BreadcrumbItem {
  label: string;
  href?: string;
}

export interface JumpLinkItem {
  label: string;
  href: string;
}

export interface GrowHeroData {
  eyebrow: string;
  h1: string;
  p1: string;
  p2: string;
  primaryButtonText: string;
  primaryButtonHref: string;
  secondaryLinkText: string;
  secondaryLinkHref: string;
  microcopy: string;
}

export interface GrowOverviewData {
  eyebrow: string;
  h2: string;
  intro: string;
  paragraphs: string[];
}

export interface GrowCapability {
  number: string;
  label: string;
  title: string;
  description: string;
  items: string[];
  links?: {
    label: string;
    href: string;
  }[];
  ctaText: string;
  ctaHref: string;
}

export interface GrowCaseStudy {
  title: string;
  category: string;
  description: string;
  metrics: {
    value: string;
    label: string;
  }[];
  href: string;
  ctaText: string;
}

export interface GrowJourneyPoint {
  title: string;
  description: string;
}

export interface GrowProcessStage {
  number: string;
  title: string;
  description: string;
}

export interface GrowEngagementOption {
  title: string;
  description: string;
  bestFor: string;
  items: string[];
  ctaText: string;
  ctaHref: string;
  featured?: boolean;
}

export interface GrowWhyChoosePoint {
  title: string;
  description: string;
}

export interface GrowRelatedService {
  title: string;
  description: string;
  href: string;
  ctaText: string;
}

export interface FAQItem {
  question: string;
  answer: string;
}

export interface GrowFinalCTAData {
  eyebrow: string;
  h2: string;
  description: string;
  primaryButtonText: string;
  primaryButtonHref: string;
  secondaryButtonText: string;
  secondaryButtonHref: string;
}


/* =========================================================
   METADATA
   ========================================================= */

export const growMetadata: GrowMetadata = {
  title:
    "Digital Marketing Services: Google Ads, SEO & Meta Ads | Bixeltek",

  description:
    "Google Ads, SEO, Meta Ads, tracking and landing pages run as one plan, reported in calls, bookings and sales. For clinics, local services and ecommerce brands.",

  keywords: [
    "digital growth services",
    "growth marketing services",
    "Google Ads management",
    "SEO services",
    "Meta Ads management",
    "conversion rate optimization",
    "CRO services",
    "performance marketing",
    "digital marketing services",
    "lead generation services",
  ],

  canonical:
    "https://bixeltek.com/services/grow",
};


/* =========================================================
   BREADCRUMBS
   ========================================================= */

export const growBreadcrumbs: BreadcrumbItem[] = [
  {
    label: "Home",
    href: "/",
  },
  {
    label: "Grow",
  },
];


/* =========================================================
   PAGE NAVIGATION
   ========================================================= */

export const growJumpLinks: JumpLinkItem[] = [
  {
    label: "Overview",
    href: "#overview",
  },
  {
    label: "What We Do",
    href: "#capabilities",
  },
  {
    label: "Growth Work",
    href: "#selected-work",
  },
  {
    label: "Growth System",
    href: "#growth-system",
  },
  {
    label: "Our Approach",
    href: "#process",
  },
  {
    label: "Why Bixeltek",
    href: "#why-bixeltek",
  },
  {
    label: "FAQs",
    href: "#faqs",
  },
];


/* =========================================================
   HERO
   ========================================================= */

export const growHero: GrowHeroData = {
  eyebrow:
    "DIGITAL MARKETING · GOOGLE ADS · SEO · META ADS · CRO · ANALYTICS",

  h1:
    "Digital Marketing Services: Google Ads, SEO and Meta Ads That Bring You Enquiries You Can Measure",

  p1:
    "We run Google Ads, SEO and Meta Ads for dental practices, local service businesses and ecommerce brands. We report on calls, bookings and sales, not just clicks.",

  p2: "",

  primaryButtonText:
    "Get a Free Digital Growth Audit",

  primaryButtonHref:
    "#growth-project",

  secondaryLinkText:
    "Explore Our Growth Work",

  secondaryLinkHref:
    "#selected-work",

  microcopy:
    "Already running campaigns, starting from scratch or getting traffic without enough business from it? We can assess where the growth journey is losing opportunities before recommending what to change.",
};


/* =========================================================
   OVERVIEW
   ========================================================= */

export const growOverview: GrowOverviewData = {
  eyebrow:
    "WHAT DIGITAL MARKETING SHOULD DO",

  h2:
    "Digital Marketing Is More Than Sending More People to Your Website",

  intro:
    "A marketing channel only pays off when the right people can find you, understand your offer, take the next step and become customers you can count.",

  paragraphs: [
    "So the work doesn't always start with another ad campaign. Sometimes the biggest gain is ranking higher on Google. Sometimes it's fixing the landing page, sharpening the offer, setting up proper conversion tracking or finding out why the traffic you already have isn't turning into enquiries or sales.",

    "That's why we plan Google Ads, SEO, Meta Ads, conversion rate optimization and analytics as one customer journey instead of five separate jobs.",

    "The right mix depends on your market, how much demand already exists, your sales cycle, your competitors and your goals. We recommend the channels that fit your situation, not the same marketing package for every business.",
  ],
};


/* =========================================================
   WHAT WE DO
   ========================================================= */

export const growCapabilities: GrowCapability[] = [
  {
    number: "01",

    label: "PAID SEARCH",

    title:
      "Google Ads Management",

    description:
      "Capture existing high-intent search demand with Search, Performance Max, Shopping, and Local Services Ads structured around qualified calls and sales.",

    items: [
      "Search & Performance Max campaigns",
      "Shopping & Merchant Center feeds",
      "Local Services Ads (US & Canada)",
      "Lead generation & call tracking",
      "Weekly negative keyword pruning",
      "Conversion tracking and optimization",
    ],

    links: [
      {
        label: "Google Ads Management",
        href: "/services/google-ads",
      },
    ],

    ctaText:
      "Explore Google Ads Management",

    ctaHref:
      "/services/google-ads",
  },

  {
    number: "02",

    label: "ORGANIC SEARCH",

    title:
      "SEO Services",

    description:
      "Build compounding organic visibility across Google and AI search around the services, locations, and commercial queries your customers actually use.",

    items: [
      "Technical SEO & Core Web Vitals",
      "On-page commercial optimization",
      "Local SEO & Google Business Profile",
      "Bilingual English & Arabic SEO",
      "Topic & service-page architecture",
      "Search Console & ranking analysis",
    ],

    links: [
      {
        label: "SEO Services",
        href: "/services/seo-services",
      },
      {
        label: "Local SEO",
        href: "/local-seo",
      },
      {
        label: "Technical SEO",
        href: "/technical-seo",
      },
      {
        label: "On-Page SEO",
        href: "/on-page-seo",
      },
    ],

    ctaText:
      "Explore SEO Services",

    ctaHref:
      "/services/seo-services",
  },

  {
    number: "03",

    label: "PAID SOCIAL",

    title:
      "Meta Ads Management",

    description:
      "Reach targeted audiences on Instagram and Facebook, test offers and creative angles, and retarget visitors who did not convert on their first visit.",

    items: [
      "Facebook & Instagram campaigns",
      "Audience & lookalike targeting",
      "Lead generation & WhatsApp ads",
      "Creative & hook testing",
      "Dynamic product retargeting",
      "ROAS & CPL performance analysis",
    ],

    links: [
      {
        label: "Meta Ads Management",
        href: "/services/meta-ads",
      },
    ],

    ctaText:
      "Explore Meta Ads Management",

    ctaHref:
      "/services/meta-ads",
  },

  {
    number: "04",

    label: "CONVERSION",

    title:
      "Conversion Rate Optimization",

    description:
      "Improve what happens after someone clicks by removing form friction, clarifying the offer, and testing landing pages that convert more existing traffic.",

    items: [
      "Dedicated ad landing pages",
      "Conversion & funnel analysis",
      "Heatmap & scroll behavior review",
      "Form & lead-flow optimization",
      "Ecommerce checkout optimization",
      "A/B testing & iteration",
    ],

    links: [
      {
        label: "Landing Pages & CRO",
        href: "/services/conversion-rate-optimization",
      },
    ],

    ctaText:
      "Explore CRO Services",

    ctaHref:
      "/services/conversion-rate-optimization",
  },

  {
    number: "05",

    label: "MEASUREMENT",

    title:
      "Analytics and Conversion Tracking",

    description:
      "Connect calls, forms, WhatsApp clicks, and CRM deals to GA4 and server-side GTM so bidding and budget decisions rely on real revenue data.",

    items: [
      "GA4 & server-side GTM setup",
      "Call & form conversion tracking",
      "Offline CRM conversion imports",
      "Multi-channel attribution",
      "Looker Studio live dashboards",
      "Clean UTM & campaign taxonomy",
    ],

    links: [
      {
        label: "Analytics & Conversion Tracking",
        href: "/services/analytics-tracking",
      },
    ],

    ctaText:
      "Explore Analytics & Tracking",

    ctaHref:
      "/services/analytics-tracking",
  },

  {
    number: "06",

    label: "STRATEGY",

    title:
      "Marketing Strategy and Channel Planning",

    description:
      "Select the right channel sequence for dental clinics, home services, ecommerce brands, and B2B companies instead of forcing one generic package.",

    items: [
      "Dental & medical patient acquisition",
      "Home services & local lead gen",
      "Ecommerce Shopping & Meta retargeting",
      "B2B & legal high-ticket search",
      "English & Arabic market adaptation",
      "90-day priority roadmap",
    ],

    links: [
      {
        label: "Dental Marketing",
        href: "/industries/dental-practices",
      },
      {
        label: "HVAC & Home Services",
        href: "/industries/hvac",
      },
      {
        label: "Ecommerce Growth",
        href: "/services/ecommerce-development",
      },
    ],

    ctaText:
      "View All Industries",

    ctaHref:
      "/industries",
  },
];

export const growChannelMixAndPricingData = {
  industries: [
    {
      industry: "Dental & Medical Clinics",
      channels: "Google Search · Local SEO · Meta",
      summary:
        "High-intent treatment search captures immediate bookings, while Local SEO and Meta retargeting build long-term patient trust.",
      href: "/industries/dental-practices",
      linkLabel: "Dental Marketing",
    },
    {
      industry: "Home & Local Services",
      channels: "Google Search · LSAs · Local SEO",
      summary:
        "Emergency and service-area Google Search paired with map-pack SEO and call tracking drives direct phone enquiries.",
      href: "/industries/hvac",
      linkLabel: "Home Services Marketing",
    },
    {
      industry: "Ecommerce & D2C Brands",
      channels: "Shopping · PMax · Meta Retargeting",
      summary:
        "Google Shopping and Performance Max capture buying intent while Meta dynamic retargeting recovers abandoned carts.",
      href: "/services/ecommerce-development",
      linkLabel: "Ecommerce Growth",
    },
    {
      industry: "B2B & Professional Services",
      channels: "Commercial Search · SEO · LinkedIn/Meta",
      summary:
        "Commercial-intent search and authoritative service pages capture decision-makers and sync qualified leads into your CRM.",
      href: "/industries/legal",
      linkLabel: "B2B & Legal Marketing",
    },
  ],
  pricingCards: [
    {
      title: "Ad Budget (Paid Directly to Platforms)",
      description:
        "Minimum sensible budgets vary by market CPCs: ₹40,000+/mo in India, $1,500+/mo in the US & Canada, and SAR 5,000+/mo in Saudi Arabia.",
    },
    {
      title: "Management Fee (Separate Retainer)",
      description:
        "Flat monthly retainer or tiered spend percentage covering strategy, ad management, tracking, and reporting—confirmed upfront.",
    },
  ],
  reportMetrics: [
    "Qualified phone calls, form submissions & WhatsApp leads (tracked separately)",
    "Cost per lead (CPL) and Return on Ad Spend (ROAS) by campaign & channel",
    "Top converting search terms, wasted queries pruned, and landing page conversion rate",
    "Clear next-month priorities across paid ads, SEO, and CRO",
  ],
};


/* =========================================================
   SELECTED GROWTH WORK
   ========================================================= */

export const growSelectedWork: GrowCaseStudy[] = [
  {
    title:
      "TumbleWash",

    category:
      "PAID SEARCH · FRANCHISE GROWTH",

    description:
      "A performance-focused Google Ads program built around generating measurable customer demand for a growing franchise business.",

    metrics: [
      {
        value: "436%",
        label: "ROAS",
      },
      {
        value: "477+",
        label: "Calls Generated",
      },
    ],

    href:
      "/case-studies",

    ctaText:
      "View Case Study",
  },

  {
    title:
      "Canadian Dental Practice",

    category:
      "GOOGLE ADS · LEAD GENERATION",

    description:
      "A search-focused acquisition campaign designed to generate measurable patient enquiries for a dental practice.",

    metrics: [
      {
        value: "212",
        label: "Calls",
      },
      {
        value: "72",
        label: "Leads",
      },
    ],

    href:
      "/case-studies",

    ctaText:
      "View Case Study",
  },

  {
    title:
      "Eazy Bike Repairs",

    category:
      "GOOGLE ADS · LOCAL LEAD GENERATION",

    description:
      "A local search campaign focused on capturing high-intent demand from people actively looking for bike repair services.",

    metrics: [
      {
        value: "340+",
        label: "Leads Generated",
      },
    ],

    href:
      "/case-studies",

    ctaText:
      "View Case Study",
  },
];


/* =========================================================
   THE GROWTH SYSTEM
   ========================================================= */

export const growJourney = {
  eyebrow:
    "THE GROWTH JOURNEY",

  h2:
    "Demand Only Becomes Growth When the Journey Can Carry It",

  intro:
    "A campaign can generate clicks without generating enough business. We consider what happens across the journey from discovery to conversion so channel performance is not evaluated in isolation.",

  points: [
    {
      title:
        "1. Reach the Right Audience",

      description:
        "We build campaigns and search content around the services you want more of, in the locations you serve, not broad keywords that bring in the wrong enquiries.",
    },

    {
      title:
        "2. Match the Intent",

      description:
        "Every ad group gets its own landing page. Someone searching “dental implants near me” lands on a page about implants, not your homepage.",
    },

    {
      title:
        "3. Build the Right Experience",

      description:
        "Landing pages state the offer, proof and next step on the first screen, and load fast on mobile.",
    },

    {
      title:
        "4. Make the Next Step Clear",

      description:
        "One main action per page (call, book or buy), a short form and a tap-to-call button on mobile.",
    },

    {
      title:
        "5. Measure the Business Outcome",

      description:
        "We track calls, form fills, bookings and purchases in GA4 and Google Ads, and report cost per lead and ROAS.",
    },

    {
      title:
        "6. Learn & Improve",

      description:
        "Each month we review search terms, ad copy, landing pages and budgets, and move spend toward what is producing enquiries.",
    },
  ] as GrowJourneyPoint[],
};


/* =========================================================
   HOW WE APPROACH GROWTH
   ========================================================= */


export const growProcess: GrowProcessStage[] = [
  {
    number: "01",
    title: "Discovery call",
    description:
      "We review your goals, budget, current accounts and what a lead is worth to you. You get: an agreed target for cost per lead or ROAS.",
  },
  {
    number: "02",
    title: "Audit",
    description:
      "We review campaigns, tracking, landing pages and search visibility. You get: a written audit and a priority list.",
  },
  {
    number: "03",
    title: "Setup",
    description:
      "Campaigns, tracking and landing pages go live. You get: accounts in your name with tracking verified.",
  },
  {
    number: "04",
    title: "Optimize",
    description:
      "We check search terms, bids, ad copy and pages. You get: regular updates on account adjustments and performance.",
  },
  {
    number: "05",
    title: "Report results",
    description:
      "You get a monthly report covering calls, leads, cost per lead and revenue, so you can see what your campaigns are delivering.",
  },
  {
    number: "06",
    title: "Plan next steps",
    description:
      "We use the results to set priorities for the next month, identify opportunities and decide where to focus the budget.",
  },
];



/* =========================================================
   WAYS TO WORK TOGETHER
   ========================================================= */

export const growEngagementOptions: GrowEngagementOption[] = [
  {
    title:
      "Focused Marketing Project",

    description:
      "A set piece of work on one problem, channel or page, such as a Google Ads rebuild or a landing page.",

    bestFor:
      "Businesses with one clear priority.",

    items: [
      "Defined scope",
      "One clear goal",
      "Agreed deliverables",
      "A good first step when one area needs fixing first",
    ],

    ctaText:
      "Discuss a Marketing Project",

    ctaHref:
      "#growth-project",
  },

  {
    title:
      "Monthly Marketing Management",

    description:
      "Ongoing management of your Google Ads, SEO or Meta Ads, with weekly optimization, testing and a monthly review.",

    bestFor:
      "Businesses already spending on marketing that want steady improvement.",

    items: [
      "Ongoing optimization",
      "Monthly performance reviews",
      "Testing and iteration",
      "Channel and conversion improvements",
    ],

    ctaText:
      "Explore Monthly Management",

    ctaHref:
      "#growth-project",

    featured: true,
  },

  {
    title:
      "Digital Growth Audit and Roadmap",

    description:
      "A structured review for when you know marketing should be doing more but aren't sure which channel or page to fix first.",

    bestFor:
      "Businesses with traffic or campaigns but no clear priorities.",

    items: [
      "Review of what you have now",
      "Biggest opportunities",
      "Priority recommendations",
      "Practical next steps",
    ],

    ctaText:
      "Get a Free Digital Growth Audit",

    ctaHref:
      "#growth-project",
  },
];


/* =========================================================
   WHY BIXELTEK
   ========================================================= */

export const growWhyChoose: GrowWhyChoosePoint[] = [
  {
    title:
      "Google Partner Agency for Paid and Organic Search",

    description:
      "We manage Google Ads and SEO for businesses in India, Canada, the US and Saudi Arabia, with most of our work for dental and healthcare practices, local services and ecommerce brands.",
  },

  {
    title:
      "We Look Beyond Channel Metrics",

    description:
      "We report cost per lead, booked appointments, calls and revenue. Clicks and impressions are there only to explain why those numbers moved.",
  },

  {
    title:
      "We Fix the Page, Not Just the Ad",

    description:
      "Ads and SEO send people to a page. We build or fix that page as part of the work, so you are not paying to send traffic to a site that cannot convert it.",
  },

  {
    title:
      "You Own Your Accounts and Data",

    description:
      "Ad, analytics and tracking accounts are set up in your name. If we stop working together, you keep everything.",
  },

  {
    title:
      "We Do Not Force Every Channel",

    description:
      "You may not need Google Ads, Meta Ads and SEO at once. We start with the channel most likely to pay back first and add others when the numbers justify it.",
  },

  {
    title:
      "Leads Do Not Get Lost After the Click",

    description:
      "We connect forms and calls to your CRM, WhatsApp and reporting so every enquiry gets followed up.",
  },
];


/* =========================================================
   RELATED BUILD & AUTOMATE SERVICES
   ========================================================= */

export const growRelatedServices: GrowRelatedService[] = [
  {
    title:
      "Websites and Landing Pages That Convert",

    description:
      "Your website or online store is where most of the customer journey happens. A faster, clearer site makes every ad and every ranking bring in more enquiries.",

    href:
      "/services/web-design",

    ctaText:
      "Explore Web Design & Development",
  },

  {
    title:
      "Follow Up Every Lead Automatically",

    description:
      "As enquiries grow, CRM workflows, lead routing, WhatsApp replies and reporting help your team respond quickly instead of losing leads between tools.",

    href:
      "/services/automation",

    ctaText:
      "Explore Automation & CRM",
  },

  {
    title:
      "Improve the Experience Before Spending More",

    description:
      "If you already have traffic but conversion is the problem, CRO finds what stops visitors and fixes it before you raise your ad budget.",

    href:
      "/services/conversion-rate-optimization",

    ctaText:
      "Explore CRO",
  },
];


/* =========================================================
   FAQ
   ========================================================= */

export const growFAQs: FAQItem[] = [
  {
    question:
      "What do your digital marketing services include?",

    answer:
      "Our digital marketing services cover the channels and systems we use to help businesses create demand, capture existing demand and improve the journey from visitor to meaningful business action. This includes Google Ads, SEO, Meta Ads, CRO, landing pages and conversion tracking.",
  },

  {
    question:
      "Do I need Google Ads, SEO and Meta Ads together?",

    answer:
      "Not necessarily. The right mix depends on your market, customer journey, existing demand, sales cycle, competition and business goals. We recommend channels based on the situation rather than assuming every business needs the same combination.",
  },

  {
    question:
      "Can you work with marketing campaigns we already have?",

    answer:
      "Yes. Existing campaigns and data can provide useful information about what is working and where opportunities may exist. Depending on the situation, we can audit, improve or restructure existing activity rather than automatically starting from zero.",
  },

  {
    question:
      "Can you help if we are getting traffic but not enough enquiries?",

    answer:
      "Yes. In that situation the acquisition channel may not be the only issue. We can look at landing pages, offers, user journeys, forms, tracking and other conversion factors to understand where potential customers may be dropping out.",
  },

  {
    question:
      "How do you measure whether growth work is successful?",

    answer:
      "The useful measurement depends on the business model. It may include qualified leads, calls, bookings, purchases, revenue, cost per acquisition, return on ad spend or other meaningful conversion signals rather than relying only on traffic and engagement metrics.",
  },

  {
    question:
      "Can you help with local businesses and location-based growth?",

    answer:
      "Yes. Depending on the business, growth work can include local SEO, location-focused landing pages, Google Ads, lead generation and other strategies designed around customers in specific geographic markets.",
  },

  {
    question:
      "How long does SEO or paid advertising take to produce results?",

    answer:
      "Google Ads and Meta Ads usually start producing enquiries within 2–4 weeks and settle into a steady pattern after 60–90 days of optimization. SEO usually shows steady gains after 4–6 months. Results depend on your market, competition and budget.",
  },

  {
    question:
      "Do I own the ad account and my data?",

    answer:
      "Yes. We set up ad, analytics and tracking accounts in your name, so you keep full access and ownership if we stop working together.",
  },

  {
    question:
      "What does reporting look like?",

    answer:
      "You get a regular report covering calls, form fills, bookings, cost per lead and ROAS, with a plain-language summary of what changed and what comes next.",
  },

  {
    question:
      "Do you guarantee a specific number of leads or revenue?",

    answer:
      "No. Marketing performance depends on factors outside an agency's control, including market demand, competition, offer quality, pricing, sales follow-up and customer behaviour. We focus on building measurable campaigns and improving the factors we can influence.",
  },

  {
    question:
      "Can you improve our website as part of growth work?",

    answer:
      "Yes, where the website or landing experience is affecting conversion, relevant work can include landing page development, UX improvements, conversion optimization, tracking and other changes needed to support the agreed growth objective.",
  },

  {
    question:
      "What if we do not know where our growth problem is?",

    answer:
      "That is often a good reason to begin with an audit or growth review. We can look at the existing customer journey, channels, performance data and conversion points before recommending where effort is most likely to have an impact.",
  },
  {
    question:
      "How much do digital marketing services cost?",

    answer:
      "Pricing depends on the channels, markets and scope of management required—whether a single-channel retainer or multi-channel Google Ads, SEO and Meta Ads programme. Ad spend is paid by you directly to Google or Meta and is never marked up.",
  },
];


/* =========================================================
   FINAL CTA
   ========================================================= */

export const growFinalCTA: GrowFinalCTAData = {
  eyebrow:
    "READY TO GROW?",

  h2:
    "Find Out Where Your Marketing Is Losing Customers",

  description:
    "Whether you need more qualified demand, stronger search visibility, better campaign performance or higher conversion from the traffic you already have, start with the business objective and work backwards from there.",

  primaryButtonText:
    "Get a Free Digital Growth Audit",

  primaryButtonHref:
    "#growth-project",

  secondaryButtonText:
    "Explore Our Work",

  secondaryButtonHref:
    "#selected-work",
};