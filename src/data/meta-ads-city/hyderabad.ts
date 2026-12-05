import type { MetaAdsCityPageData } from "./types";
import resultsOverviewImg from "@/assets/meta-results/results-overview.jpg";
import campaignListImg from "@/assets/meta-results/campaign-list.jpg";
import resultsDetailImg from "@/assets/meta-results/results-detail.jpg";

/**
 * Meta Ads Agency – Hyderabad
 * Source: Bixeltek_Hyderabad_Meta_Ads_Page_Copy_Revised.docx
 *
 * ⚠️  PLACEHOLDER MARKERS
 *   `// PLACEHOLDER`  → invented temp value, replace before publishing
 *   `// VERIFY`       → taken from bixeltek.com, confirm it's still accurate
 *   `isPlaceholder`   → shows an amber "PLACEHOLDER" tag in dev builds only
 *
 * Everything else is verbatim from the copy doc.
 */
export const hyderabadMetaAds: MetaAdsCityPageData = {
  slug: "meta-ads-agency-hyderabad",
  city: "Hyderabad",

  seo: {
    url: "https://bixeltek.com/meta-ads-agency-hyderabad",
    metaTitle: "Meta Ads For Growing Businesses | Meta Ads For Ecommerce | Meta Ads Agency Hyderabad",
    metaDescription:
      "If Your Looking For Meta Ads Agnecy For Your Ecommerce BUsiness, For Your Dental Clinics, For Your D2C Brand, For Your Service Business, For Your Local Business, For Your International Business, Bixeltek Is The Best Meta Ads Agency In Hyderabad. We Help You To Grow Your Business With Meta Ads Management.",
    primaryKeyword: "Meta Ads agency Hyderabad",
    supportingTerms: [
      "Meta Ads management Hyderabad",
      "Meta Ads for ecommerce Business",
      "Meta Ads for Dental Clinics",
      "Meta Ads for D2C Brands",
      "Facebook Ads agency Hyderabad",
      "Instagram Ads agency Hyderabad",
      "Facebook and Instagram advertising",
      "paid social campaign management",
    ],
  },

  /**
   * Page order + variants. Re-order, remove or swap variants per city
   * without touching a component. "external" keys are rendered from
   * the `external` prop of <MetaAdsCityTemplate />.
   */
  layout: [
    { section: "hero" },
    { section: "logoStrip" }, // external – your existing client-logo marquee
    { section: "trust" },
    { section: "journey" },
    { section: "why" },
    { section: "scope", variant: "bento" }, // "bento" | "grid"
    { section: "useCases" },
    { section: "process", variant: "stack" }, // "stack" | "timeline"
    { section: "measurement" },
    { section: "testimonials" },
    { section: "related" }, // external
    { section: "faq" }, // external
    { section: "finalCta" }, // external
  ],

  /* ───────────── 1 · HERO ───────────── */
  hero: {
    eyebrow: "Meta Ads Management · Hyderabad",
    h1: {
      before: "Meta Ads management for ",
      highlight: "Hyderabad",
      after: " businesses",
    },
    body: [
      "Reach the people most likely to care about what you offer. Bixeltek plans and manages Facebook and Instagram campaigns around your business objective, from message and creative to campaign setup, conversion path and performance review.",
    ],
    cta: { label: "Discuss Your Meta Ads" },
    secondaryLink: { label: "See what we manage", href: "#scope" },
    proofPoints: [
      {
        icon: "target",
        title: "Objective-first planning",
        description: "We start with the action your business needs.",
      },
      {
        icon: "link",
        title: "Ad to conversion path",
        description: "Message, creative, page and follow-up reviewed together.",
      },
      {
        icon: "chart",
        title: "Evidence-led reporting",
        description: "What changed, what we learned, what to test next.",
      },
    ],
    // PLACEHOLDER – decorative phone + cards. Numbers are illustrative, not client results.
    visual: {
      isPlaceholder: true,
      sampleLabel: "Example",
      phone: {
        brand: "Your Brand",
        sponsored: "Sponsored · Hyderabad",
        headline: "Book your free consultation",
        subline: "Serving Hyderabad & Secunderabad",
        cta: "Learn more",
        likes: "1,284",
      },
      cards: {
        cpl: { label: "Cost per qualified lead", value: "-34%", trend: "vs. last 30 days" },
        enquiries: { label: "Qualified enquiries", value: "128", trend: "+18%" },
        calls: { label: "Booked calls", value: "36" },
        catchment: {
          label: "Hyderabad catchment",
          areas: ["Banjara Hills", "HITEC City", "Gachibowli", "Kukatpally", "Secunderabad"],
        },
      },
    },
  },

  /* ───────────── TRUST (new – not in doc) ───────────── */
  trust: {
    eyebrow: "Why teams trust Bixeltek",
    title: "Hyderabad-based. Clear on scope. Honest about outcomes.",
    stats: [
      { value: "5+", label: "Years of instagram and Facebook ads experience" }, 
      { value: "7-10X", label: "ROAS achieved for DTDC, E-commerce, Dental Clinics and More across the Industries" },
      { value: "4.9/5", label: "Average client rating" }, 
      { value: "3", label: "Markets: India, North America, Saudi Arabia" },
    ],
    factors: [
      {
        icon: "pin",
        title: "Based in Hyderabad",
        description: "A local team that works with businesses across India and international markets.",
      },
      {
        icon: "file",
        title: "Scope before work begins",
        description: "Deliverables, dependencies and measurement limits are agreed up front, not discovered later.",
      },
      {
        icon: "chart",
        title: "Transparent reporting",
        description: "Clear reporting on what changed, what we learned and what to test next.",
      },
      {
        icon: "shield",
        title: "No fixed-result promises",
        description: "We don't guarantee leads, sales or ROAS. We focus on evidence-led improvement.",
      },
    ],
  },

  /* ───────────── 2 · WHY THE WHOLE JOURNEY MATTERS ───────────── */
  journey: {
  eyebrow: "Why Meta Ads, and why the whole journey matters",
  h2: "An ad can earn attention. What happens next decides its value.",
  body: [
    "A campaign can generate views, clicks and form submissions and still miss what the business needs. The offer may be unclear, the creative may attract the wrong interest, the landing page may leave key questions unanswered, or the sales team may not be able to follow up quickly.",
    "That's why we look beyond the ad. We connect the campaign objective to the audience, message, destination and conversion data, so you can see what happens between someone seeing your ad and taking a real next step. Not every click or lead is worth the same, and we don't treat them as if it is.",
  ],
  localNote:
    "For Hyderabad businesses, that might mean promoting a service to a defined catchment area, introducing a new offer, or helping an online brand reach customers beyond its existing audience. The right approach depends on your business model and the action you want people to take.",
  cta: { label: "Talk Through Your Campaign Goals" },

    board: {
    hubLabel: "Ad → real next step",
    labels: { stage: "Stage", leak: "Where it can leak", check: "What we check" },
    // Stages + leak/check lines are distilled from the paragraph above.
    stages: [
      {
        title: "Creative & offer",
        icon: "pen",
        leak: "The creative attracts the wrong interest, or the offer is unclear, so people click without knowing what they'd get.",
        check: "Message-to-audience fit, and how clearly the offer and next step are stated.",
      },
      {
        title: "Destination",
        icon: "file",
        leak: "The landing page leaves key questions unanswered.",
        check: "Whether the page continues the ad's message and makes the next action easy.",
      },
      {
        title: "Conversion data",
        icon: "database",
        leak: "Clicks and form fills are counted, but not all of them are worth the same.",
        check: "Which events are tracked, and how reliable the data behind them is.",
      },
      {
        title: "Follow-up",
        icon: "phone",
        leak: "The sales team can't follow up quickly.",
        check: "Where leads wait, and how relevance is fed back to the campaign.",
      },
    ],
  },
},

  /* ───────────── 3 · WHAT BIXELTEK MANAGES ───────────── */
  scope: {
    eyebrow: "What Bixeltek manages",
    h2: "A practical scope, shaped around your facebook and instagram account",
    intro:
      "We establish what the campaign needs to achieve, review what's already in place and agree the work required. Depending on your needs, the scope can include:",
    items: [
      {
        icon: "compass",
        title: "Campaign strategy and account structure",
        description:
          "Set the campaign objective, audience approach and budget context, then structure the account around your offer, buying cycle and conversion data.",
        tags: ["Objective", "Audience approach", "Budget context"],
      },
      {
        icon: "users",
        title: "Audience and offer strategy",
        description:
          "Identify the customer groups and messages worth testing, drawing on customer insight and campaign learning. The narrowest audience isn't automatically the best one.",
        tags: ["Customer groups", "Message testing"],
      },
      {
        icon: "pen",
        title: "Ad copy and creative direction",
        description:
          "Develop messaging angles and creative briefs built around customer needs, the value of your product or service, likely objections and the action you want next. Video, photography and high-volume asset production are confirmed separately in scope.",
        tags: ["Messaging angles", "Creative briefs"],
      },
      {
        icon: "sliders",
        title: "Campaign setup and management",
        description:
          "Configure the agreed campaigns, placements, budgets, ads and conversion objectives. We monitor delivery and adjust based on performance, data quality and the stage of learning.",
        tags: ["Placements", "Budgets", "Monitoring"],
      },
      {
        icon: "scan",
        title: "Conversion tracking review",
        description:
          "Review your Meta Pixel and event setup where applicable, and flag measurement gaps before they influence optimisation decisions.",
        tags: ["Meta Pixel", "Events"],
      },
      {
        icon: "chart",
        title: "Reporting and improvement",
        description:
          "Review spend, delivery, conversion performance and agreed business indicators, then use the findings to prioritise the next campaign, creative, measurement or post-click improvements.",
        tags: ["Spend & delivery", "Conversions", "Next priorities"],
      },
    ],
    note: {
      label: "Scope note",
      text: "Landing-page development, new creative production, Pixel or Conversions API implementation, CRM integrations and automated follow-up may need separate scoping. We confirm deliverables before work begins.",
      separate: [
        "Landing pages",
        "Creative production",
        "Pixel / Conversions API",
        "CRM integrations",
        "Automated follow-up",
      ],
    },
  },

  /* ───────────── 4 · WHEN META ADS MAY BE THE RIGHT MOVE ───────────── */
  useCases: {
    eyebrow: "When Meta Ads may be the right move",
    h2: "Build the campaign around the decision your customer needs to make",
    intro:
      "Meta Ads can support different business objectives. Campaign structure should follow your offer, customer journey and measurement setup, not a one-size-fits-all formula.",
    items: [
      {
        icon: "phone",
        kicker: "Service & appointment-led",
        title: "You need more relevant enquiries",
        description:
          "For service businesses and appointment-led organisations, campaigns can send prospects to an instant form, website enquiry, call or another agreed contact path. The message and form should set expectations and make the next step clear.",
        tags: ["Instant form", "Website enquiry", "Call"],
      },
      {
        icon: "bag",
        kicker: "Ecommerce & consumer brands",
        title: "You're selling a product or offer",
        description:
          "For ecommerce and consumer brands, creative can explain the product's value and give new audiences a reason to explore it. When judging performance, purchase tracking, product-page clarity, stock and the economics of each sale all matter.",
        tags: ["Purchase tracking", "Product page", "Stock", "Sale economics"],
      },
      {
        icon: "refresh",
        kicker: "Retargeting",
        title: "You want to reconnect or do brand awareness with interested audiences",
        description:
          "Where audience size, consent and platform rules allow, retargeting can give eligible site visitors, or people who engaged with your content, a relevant next message. It should reflect what they did, not repeat the same ad to everyone.",
        tags: ["Eligible visitors", "Engaged audiences", "Consent & platform rules"],
      },
      {
        icon: "stethoscope",
        kicker: "Account diagnosis",
        title: "Your existing campaigns need a clearer diagnosis",
        description:
          "If spend is producing activity but not enough meaningful outcomes, we review the account, creative, offer, destination and follow-up together. The first fix may not be a new audience or a bigger budget.",
        tags: ["Account", "Creative", "Offer", "Destination", "Follow-up"],
      },
    ],
    cta: { label: "Review What Your Campaign Needs Next" },
  },

  /* ───────────── 5 · HOW WE WORK ───────────── */
  process: {
    eyebrow: "How we work",
    h2: "A clear process, from account review to the next decision",
    cta: { label: "Discuss Your Campaign Requirements" },
    steps: [
      {
        phase: "Discover",
        title: "Understand the business and offer",
        chips: ["Audience", "Offer", "Sales process", "Service area"],
        description:
          "Clarify who you want to reach, what you're offering, how your sales process works, your service area and the outcome the campaign should support.",
      },
      {
        phase: "Audit",
        title: "Review the account and conversion path",
        chips: ["Account history", "Campaign structure", "Creative", "Destination pages", "Tracking"],
        description:
          "Where access and data allow, review account history, campaign structure, creative, destination pages and tracking setup.",
      },
      {
        phase: "Plan",
        title: "Agree the strategy and measurement plan",
        chips: ["Conversion goal", "First tests", "Reporting", "Measurement limits"],
        description:
          "Choose the initial campaign approach, define the conversion goal, and agree the first tests, reporting expectations and any known measurement limits.",
      },
      {
        phase: "Launch",
        title: "Prepare and launch",
        chips: ["Ad copy", "Creative", "Campaign setup", "Conversion path"],
        description:
          "Prepare or coordinate the agreed ad copy and creative, configure campaigns and check the conversion path before launch. Production deliverables are confirmed in scope.",
      },
      {
        phase: "Improve",
        title: "Monitor, learn and improve",
        chips: ["Delivery", "Spend", "Conversion signals", "Creative performance"],
        description:
          "Review delivery, spend, conversion signals and creative performance in context, and prioritise changes based on evidence rather than change for its own sake.",
      },
    ],
  },

  /* ───────────── 6 · MEASUREMENT ───────────── */
  measurement: {
    eyebrow: "Measurement and optimisation",
    h2: "Know what your campaign is producing, and what the data can't tell you",
    body: [
      "Platform metrics are useful, but they aren't the full business picture. We agree on the actions that matter, such as a completed enquiry, a booked appointment or a purchase, and review how reliable the data behind them is.",
      "If you can share dependable lead or sales feedback, we can weigh lead relevance alongside lead volume. We also look at the destination experience: does the page continue the ad's message, answer the questions a customer is likely to have and make the next action easy?",
      "Tracking options depend on your website, access, consent requirements and existing integrations, so Pixel, Conversions API or CRM work is scoped to your actual setup.",
    ],
    layers: [
      {
        icon: "eye",
        label: "Platform metrics",
        caption: "Useful signals, not the full picture",
        items: ["Reach", "Clicks", "Cost per lead"],
      },
      {
        icon: "click",
        label: "Agreed actions",
        caption: "The events that matter to you",
        items: ["Completed enquiry", "Booked appointment", "Purchase"],
      },
      {
        icon: "badge",
        label: "Business signal",
        caption: "Where dependable feedback exists",
        items: ["Lead relevance", "Sales feedback"],
      },
    ],
    outcomesLabel: "The result is a clearer basis for decisions",
    outcomes: [
      "What changed",
      "What we learned",
      "What remains uncertain",
      "What to test next",
    ],
    caution: "No tracking method can guarantee perfect attribution.",
  },

  /* ───────────── 7 · WHY BIXELTEK ───────────── */
  why: {
  eyebrow: "Why Bixeltek",
  h2: "Paid social, connected to the rest of your digital growth",
  intro:
    "Bixeltek works across web development, performance marketing, search and automation. That matters when a campaign's next constraint sits outside Ads Manager: on a landing page, in conversion measurement or in the process that handles new enquiries.",
  capabilities: ["Web development", "Performance marketing", "Search", "Automation"],
  principles: [
    {
      icon: "target",
      title: "We start with the business objective",
      description:
        "The plan begins with the action your business needs, then connects audience, message and measurement to it.",
    },
    {
      icon: "eye",
      title: "We look beyond platform activity",
      description:
        "Reach, clicks and cost per lead are useful signals. Where reliable data exists, we also consider what those actions mean for your business and sales process.",
    },
    {
      icon: "link",
      title: "We connect the ad to the customer journey",
      description:
        "When the destination experience needs attention, Bixeltek's web and digital capabilities can help create a more coherent journey from ad to enquiry or purchase.",
    },
    {
      icon: "file",
      title: "We make scope and evidence clear",
      description:
        "Our recommendations explain what to change and why. Deliverables, dependencies and measurement limits are discussed openly, not hidden behind broad promises.",
    },
  ],
  closingNote:
    "Bixeltek is based in Hyderabad and works with businesses across India and international markets. We don't promise a fixed number of leads, sales or return on ad spend; outcomes depend on the offer, market, budget, creative, customer journey and follow-up.",

  proof: {
    disclaimer:
      "Screens are from live accounts we manage and illustrate our reporting. They are examples, not a promise of results; outcomes depend on the offer, market, budget, creative, website and follow-up.",
    shots: [
      {
        src: resultsOverviewImg.src,
        alt: "Meta Ads Manager results view showing purchases, cost per purchase and spend",
        label: "Results overview",
        caption: "Purchases, cost per purchase, spend and ROAS for the period",
      },
      {
        src: campaignListImg.src,
        alt: "Meta Ads Manager campaign list with purchases, cost per purchase and spend per campaign",
        label: "Campaign view",
        caption: "Every campaign with its purchases, cost and spend",
      },
      {
        src: resultsDetailImg.src,
        alt: "Meta Ads Manager detailed results with ROAS, reach and impressions",
        label: "Detailed results",
        caption: "Reach, impressions and ROAS beside the headline metrics",
      },
    ],
  },
},

  /* ───────────── TESTIMONIALS (new – not in doc) ───────────── */
  testimonials: {
    eyebrow: "Client voices",
    h2: "What working with Bixeltek feels like",
    // PLACEHOLDER – all three. Replace with real, approved client quotes.
    // NOTE: your copy doc says not to publish unverified testimonials – these are layout stand-ins only.
    items: [
      {
        quote:
          "They started by asking what a good enquiry looks like for us, not by showing us a dashboard. That changed how we judged every campaign after.",
        name: "Ananya Reddy",
        role: "Founder",
        company: "Deccan Dental Studio",
        area: "Banjara Hills, Hyderabad",
        engagement: "Lead generation · Instagram Ads",
        rating: 5,
      },
      {
        quote:
          "Clear scope, honest reporting, and no inflated promises. We always knew what was being tested and why.",
        name: "Vikram Nair",
        role: "Marketing Head",
        company: "Kora Living Interiors",
        area: "Gachibowli, Hyderabad",
        engagement: "Account review · Facebook Ads",
        rating: 5,
      },
      {
        quote:
          "They flagged a tracking gap on our site before touching the budget. Fixing that first made the rest of the work make sense.",
        name: "Rohan Mehta",
        role: "Co-founder",
        company: "Veda Botanics",
        area: "Hyderabad",
        engagement: "Ecommerce · Meta Ads management",
        rating: 5,
      },
    ],
  },

  /* ───────────── 8 · RELATED SERVICES (external section) ───────────── */
  related: {
    eyebrow: "Related services",
    h2: "The connected capabilities around your campaigns",
    intro: "When your campaign needs support beyond paid social, these services may help:",
    items: [
      {
        title: "Google Ads Management",
        description: "Reach people who are actively searching for your products and services.",
        href: "https://bixeltek.com/services/google-ads",
        verified: false, // VERIFY against live site
      },
      {
        title: "SEO Services",
        description: "Build organic search visibility among people researching and comparing options.",
        href: "https://bixeltek.com/services/seo",
        verified: false, // VERIFY
      },
      {
        title: "Web Design & Development",
        description: "Improve the page experience that turns campaign visits into enquiries or purchases.",
        href: "https://bixeltek.com/services/web-design",
        verified: false, // VERIFY
      },
      {
        title: "Automation & Analytics",
        description: "Connect the measurement and workflows that help your team handle enquiries.",
        href: "#", // PLACEHOLDER – doc says "confirm the relevant service destination before publishing"
        verified: false,
      },
    ],
  },

  /* ───────────── 9 · FAQ (external section) ───────────── */
  faq: {
    eyebrow: "FAQ",
    h2: "Frequently asked questions",
    items: [
      {
        question: "What is included in Meta Ads management?",
        answer:
          "The agreed scope may include strategy, account setup or review, campaign management, audience and offer testing, ad copy, creative direction, performance monitoring and reporting. Creative production, landing-page development, tracking implementation and CRM integrations are confirmed for each engagement.",
      },
      {
        question: "Are Meta Ads the same as Facebook Ads?",
        answer:
          "Meta Ads is the broader term for advertising across Meta's platforms, including Facebook and Instagram. The placements we use depend on the campaign objective, audience, creative and performance data.",
      },
      {
        question: "Are Meta Ads suitable for lead generation?",
        answer:
          "They can be, when the offer, audience, creative and follow-up process align. Leads can come through instant forms, website forms, calls or another agreed path. We consider lead relevance and your team's ability to respond, not just submission volume.",
      },
      {
        question: "Should we use instant forms or a website landing page?",
        answer:
          "It depends on the offer and how much context a prospect needs. Instant forms reduce friction; a landing page can explain a more considered service and answer questions before the enquiry. Where volume allows, we compare both on lead quality and reliable conversion data.",
      },
      {
        question: "Do we need Meta Pixel or Conversions API?",
        answer:
          "Not every account needs the same setup. These tools can help measure website events, but what you need depends on your site, event definitions, consent handling, access and integrations. Any implementation should be reviewed and tested, and none guarantees perfect attribution.",
      },
      {
        question: "How much budget do we need?",
        answer:
          "There's no single budget that suits every business. It depends on your offer, market, expected conversion costs, sales economics, creative needs and how much data is needed to make useful decisions. We recommend agreeing a realistic test budget and review plan before launch.",
      },
      {
        question: "How long does it take to see results?",
        answer:
          "Delivery and engagement signals may appear early, but reliable conclusions about lead quality or sales usually take longer. Timing depends on the objective, budget, conversion volume, buying cycle, tracking quality and follow-up. We don't promise a fixed timeline.",
      },
      {
        question: "Can you review campaigns managed by another agency?",
        answer:
          "Yes. With the necessary account access and history, we can review objectives, structure, creative, tracking, destination pages and business outcomes before recommending priorities.",
      },
      {
        question: "Can Meta Ads work alongside Google Ads and SEO?",
        answer:
          "Yes. Each channel plays a different role: Meta can introduce an offer or reconnect with eligible audiences, Google Ads can reach people actively searching, and SEO builds organic visibility over time. We assess their contribution in the context of the customer journey and your measurement.",
      },
      {
        question: "Do you guarantee leads, sales or ROAS?",
        answer:
          "No. No responsible campaign plan can guarantee a specific number of leads, sales or return on ad spend. Results depend on the offer, market, competition, budget, creative, website experience, measurement and follow-up. We focus on clear objectives, transparent reporting and evidence-led improvement.",
      },
    ],
  },

  /* ───────────── 10 · FINAL CTA (external section) ───────────── */
  finalCta: {
    eyebrow: "Let's talk",
    h2: "Let's identify what your Meta Ads need next",
    body: "Tell us what you're trying to achieve, what you're running today and where you're seeing friction. We'll talk through the practical priorities and the scope that makes sense for your business, whether you're launching a campaign, reviewing an account or trying to understand lead quality.",
    cta: { label: "Discuss Your Meta Ads" },
    footerLine: "Bixeltek · Hyderabad, India · Facebook and Instagram advertising",
  },
};

export default hyderabadMetaAds;
