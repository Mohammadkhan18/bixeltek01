import dentalImg from "@/assets/digital marketing for health care practices.jpg";
import corporateLegalImg from "@/assets/cooperate-legal.jpg";
import localImg from "@/assets/local-business.jpg";
import ecommerceImg from "@/assets/ecom-industry.png";
import b2bImg from "@/assets/b2b-business-business-corporate-connection-partnership-concept.jpg";
import roofingImg from "@/assets/Roofing_SP_0441-cleaned-1920x1280-1440x960.webp";
import realEstateImg from "@/assets/real-estate.jpg";
import carImg from "@/assets/digital marketing for car detailers.jpg";
﻿export interface GoogleAdsMetadata {
  title: string;
  description: string;
  url: string;
  canonical: string;
  openGraph: {
    title: string;
    description: string;
  };
}

export interface BreadcrumbItem {
  label: string;
  href?: string;
}

export interface JumpLinkItem {
  label: string;
  href: string;
}

export interface CaseStudyCard {
  title: string;
  description: string;
  periodLabel?: string;
  linkText: string;
  destination: string;
  metricHighlight?: string;
  image?: any;
}

export interface ProblemCard {
  title: string;
  description: string;
}

export interface ScopeCard {
  title: string;
  description: string;
}

export interface CampaignTypeCard {
  title: string;
  description: string;
  supportingText?: string;
}

export interface ConversionJourneyPanel {
  title: string;
  description: string;
}

export interface ReportingCard {
  title: string;
  description: string;
}

export interface StartingSituationCard {
  title: string;
  description: string;
}

export interface OnboardingStage {
  stageNumber: string;
  title: string;
  description: string;
}

export interface BudgetFeeCard {
  title: string;
  description: string;
}

export interface IndustryCard {
  title: string;
  description: string;
}

export interface RegionalLink {
  label: string;
  destination: string;
}

export interface FAQItem {
  question: string;
  answer: string;
}

export const googleAdsPreviewMetadata: GoogleAdsMetadata = {
  title: "Google Ads Management Services | Google Partner Agency | Bixeltek",
  description:
    "Google Partner agency managing $1M+ a year in Google Ads across India, Canada, the US, the UAE and Saudi Arabia. Free account audit. You own your account.",
  url: "https://bixeltek.com/services/google-ads",
  canonical: "https://bixeltek.com/services/google-ads",
  openGraph: {
    title: "Google Ads Management Services | Google Partner Agency | Bixeltek",
    description:
      "Google Partner agency managing $1M+ a year in Google Ads across India, Canada, the US, the UAE and Saudi Arabia. Free account audit. You own your account.",
  },
};

export const pageNavigationData = {
  breadcrumb: [
    { label: "Home", href: "/" },
    { label: "Services", href: "/services" },
    { label: "Google Ads Management" },
  ],
  jumpLinks: [
    { label: "Results", href: "#results" },
    { label: "What's Included", href: "#included" },
    { label: "Campaign Types", href: "#campaign-types" },
    { label: "Our Process", href: "#process" },
    { label: "Fees & Budget", href: "#fees-budget" },
    { label: "FAQs", href: "#faqs" },
  ],
};

export const heroPreviewData = {
  eyebrow: "GOOGLE PARTNER SINCE 2023 · $1M+ YEARLY AD SPEND MANAGED",
  h1: "Google Ads Management Services From a Google Partner Agency",
  p1: "Bixeltek has been a certified Google Partner since 2023 and manages $1M+ in yearly ad spend across India, Canada, the USA, the UAE and Saudi Arabia. We run Search, Performance Max, Shopping, YouTube, remarketing and Local Services Ads (for US & Canada) backed by landing pages built to convert and server-side tracking.",
  p2: "Whether you are launching your first campaign or fixing an underperforming account, we structure budgets, bidding, and negative keywords around qualified leads and profitable sales—not vanity clicks.",
  primaryButtonText: "Get a Free Google Ads Audit",
  primaryButtonHref: "#google-ads-review",
  secondaryLinkText: "Explore Our Results",
  secondaryLinkHref: "#results",
  trustStrip: [
    "Google Partner Since 2023",
    "$1M+ Yearly Ad Spend Managed",
    "India · Canada · USA · UAE · Saudi Arabia",
  ],
};

export const selectedWorkPreviewData = {
  eyebrow: "SELECTED CLIENT WORK",
  h2: "See How We Approach Real Acquisition Challenges",
  intro:
    "A local service needs relevant calls. A dental practice needs treatment enquiries. An online store needs purchases at a workable acquisition cost. These projects show how we adapt the campaign and customer journey to the business behind them.",
  cards: [
    {
      title: "Canadian Dental Practice",
      description:
        "Treatment-focused search advertising designed to reach people looking for emergency care, implants and other dental services. The published 30-day snapshot reports 212 phone calls from Google Ads and 72 new patient leads, tracked as separate measures.",
      periodLabel: "March 18–April 16, 2025",
      linkText: "Explore the Dental Case Study",
      destination: "/case-studies/digital-marketing-for-dentists-case-study",
      metricHighlight: "212 Calls · 72 Leads",
    },
    {
      title: "Eazy Bike Repairs, Hyderabad",
      description:
        "A campaign built around the business's doorstep servicing offer and relevant local searches. The project combined account recovery, service-specific advertising and ongoing optimisation to rebuild its online enquiry channel.",
      linkText: "Explore the Bike Repair Case Study",
      destination:
        "/case-studies/google-ads-case-study-bike-repair-hyderabad",
      metricHighlight: "340+ Leads Rebuilt",
    },
    {
      title: "TumbleWash, Gurgaon",
      description:
        "A local laundry acquisition project addressing irrelevant traffic, inefficient spending and a weak landing-page journey. The work brought keyword targeting, mobile conversion improvements and campaign management into one approach.",
      linkText: "Explore the Laundry Case Study",
      destination: "/case-studies/Tumblewash-Casestudy",
      metricHighlight: "436% ROAS · 477+ Calls",
    },
  ],
  supportingNote:
    "Results reflect individual projects and reporting periods. Calls, leads, bookings and customers are different measures; outcomes depend on the market, budget, offer and sales process.",
};

export const businessProblemPreviewData = {
  eyebrow: "GOOGLE ADS PROBLEMS WE FIX",
  h2: "Google Ads Problems We Fix",
  intro:
    "Google Ads can spend money and still leave you with questions. Are the enquiries any good? Which services bring customers? Is the landing page helping people act? We look at the whole path from search to sale so every change is based on evidence.",
  cards: [
    {
      title: "Google Ads Spend Is High but Leads Are Few",
      description:
        "Broad targeting, irrelevant searches and unclear offers can use up a budget without bringing useful enquiries. We find where the money goes and focus campaigns on the services, products and areas you actually serve.",
    },
    {
      title: "You Get Clicks but No Calls or Form Fills",
      description:
        "The ad may be working while the landing page puts people off or makes contact hard. We check that the page matches the ad, works on mobile, builds trust and makes it easy to call, book or buy.",
    },
    {
      title: "You Can't See Which Ads Bring Customers",
      description:
        "A count of form fills doesn't tell you how many became customers. We set up tracking for calls, forms, bookings and sales, and connect your CRM, so you can see the cost of each real customer.",
    },
    {
      title: "Smart Bidding Is Chasing Cheap, Low-Value Leads",
      description:
        "Automated bidding without the right signals can favour lots of cheap leads over profitable ones. We feed it the value of each lead or sale so it bids for the customers worth most to you.",
    },
    {
      title: "Your Ads Were Disapproved or the Account Is Suspended",
      description:
        "We find the policy issue, fix the ads, landing pages or account details behind it and appeal with Google, as we did for Eazy Bike Repairs.",
    },
    {
      title: "Your Cost per Click Keeps Rising",
      description:
        "We tighten match types and negative keywords, improve ad relevance and landing pages to lift Quality Score, and move budget to the hours and areas that convert.",
    },
  ],
};

export const managementScopePreviewData = {
  eyebrow: "THE MANAGEMENT SCOPE",
  h2: "What Our Google Ads Management Covers",
  intro:
    "We manage the decisions that shape campaign performance: what to advertise, who to reach, how to allocate the budget and what to measure. Your proposal defines the work required for your account and the support included after launch.",
  cards: [
    {
      title: "Strategy & Account Assessment",
      description:
        "We review your business goals, priority offers, target markets and existing performance. Keyword demand, competition and customer economics help establish where paid search can contribute and which opportunities deserve the budget.",
    },
    {
      title: "Campaign Setup & Restructuring",
      description:
        "We build or reorganise campaigns around relevant services, products and search intent. The work includes targeting, keyword selection, negative keywords, ads and assets, with a structure that supports clear analysis and budget decisions.",
    },
    {
      title: "Conversion Tracking & Validation",
      description:
        "We identify the actions that matter and assess whether they are measured correctly. Depending on the scope, this may include GA4, Google Tag Manager, purchase events, form submissions, call measurement and integration with existing systems.",
    },
    {
      title: "Ongoing Campaign Optimisation",
      description:
        "We review search terms, spending, conversion trends and campaign settings to guide changes. Optimisation can include exclusions, ad testing, bidding adjustments and budget reallocation, informed by performance and lead-quality feedback.",
    },
    {
      title: "Landing-Page Assessment",
      description:
        "We assess whether the page matches the ad and makes the next action clear. Recommendations address the offer, page structure, trust signals, forms and mobile experience. Development or a new landing page can be scoped where needed.",
    },
    {
      title: "Reporting & Performance Reviews",
      description:
        "Reporting explains what the account delivered, where performance changed and what we recommend next. Your engagement defines the reporting cadence, review meetings and metrics relevant to your business.",
    },
  ],
  scopeNote:
    "Landing-page development, extensive tracking repairs, CRM implementation, creative production and account recovery are included only where specified in your proposal.",
};

export const campaignSelectionPreviewData = {
  eyebrow: "CAMPAIGN TYPES",
  h2: "Google Ads Campaign Types We Manage",
  intro:
    "Campaign selection starts with the business objective and available evidence. We assess demand, budget, measurement and creative requirements before recommending where to advertise.",
  cards: [
    {
      title: "Google Search Ads",
      description:
        "Reach people actively looking for your products or services. Search campaigns can support local enquiries, treatment searches, B2B demand and other journeys where the customer expresses a relevant need. We align keywords, ads and landing pages with that intent.",
      supportingText:
        "AI Max for Search can expand targeting and adapt assets. We assess its suitability and test it with appropriate measurement and controls.",
    },
    {
      title: "Local Services Ads (US & Canada)",
      description:
        "Capture high-intent local calls and booked jobs at the very top of Google with Google Guaranteed / Screened listings for eligible home services, dental and legal businesses in the US and Canada.",
    },
    {
      title: "Shopping Ads",
      description:
        "Help shoppers discover products with images, prices and relevant product information. For ecommerce accounts, we assess feed quality, catalogue structure, purchase tracking and commercial priorities to guide campaign setup and optimisation.",
    },
    {
      title: "Performance Max",
      description:
        "Use a campaign that can reach customers across Google's advertising inventory. We assess conversion goals, product feeds where relevant, assets and available controls so the campaign has a clear role in the acquisition strategy.",
    },
    {
      title: "Display & YouTube Advertising",
      description:
        "Introduce your business, explain the offer and support consideration through visual advertising. These campaigns require appropriate creative and measurement so their contribution can be assessed against the role they play in the customer journey.",
    },
    {
      title: "Remarketing",
      description:
        "Reconnect with eligible audiences who have previously engaged with your business. We consider the purchase cycle, audience size and applicable policies to determine whether remarketing has a useful role in bringing interested visitors back.",
    },
  ],
};

export const conversionJourneyPreviewData = {
  eyebrow: "AFTER THE CLICK",
  h2: "Landing Pages, Tracking and Follow-Up After the Click",
  intro:
    "Campaign performance depends on the experience that follows the ad. Our web development and measurement capabilities help address the gaps between attracting a visitor, receiving an enquiry and understanding its value.",
  panels: [
    {
      title: "A Page That Matches the Search",
      description:
        "Someone looking for a specific treatment, service or product should arrive at a page that answers that need. We assess whether the destination explains the offer, establishes trust and makes the next step easy to take.",
    },
    {
      title: "Measurement That Reflects the Business",
      description:
        "We distinguish useful actions from incidental activity. For a service business, a phone-number click and a qualified call mean different things. For a store, purchase tracking needs accurate values so campaign decisions reflect sales performance.",
    },
    {
      title: "A Follow-Up Process That Supports Sales",
      description:
        "The client's response process affects whether an enquiry progresses. Where required, we can scope CRM connections, lead routing, notifications and follow-up automation to help the team handle opportunities more consistently.",
    },
  ],
  supportingLink: {
    text: "Explore Our Web Design & Development Services",
    destination: "/services/web-design",
  },
};

export const reportingLeadQualityPreviewData = {
  eyebrow: "MEASURE THE BUSINESS OUTCOME",
  h2: "Understand What Your Advertising Is Bringing Into the Business",
  intro:
    "We establish the primary measures before optimisation begins. With reliable tracking and client feedback, campaign reporting can show where relevant enquiries or sales originate and which opportunities justify further investment.",
  cards: [
    {
      title: "Service & Local Businesses",
      description:
        "Relevant calls, qualified enquiries, booked appointments or jobs, and acquisition cost where booking or sales data is available.",
    },
    {
      title: "Ecommerce Businesses",
      description:
        "Purchases, conversion value, advertising return and acquisition cost, considered alongside the margins and repeat-purchase behaviour that make growth commercially useful.",
    },
    {
      title: "B2B & Longer Sales Cycles",
      description:
        "Qualified enquiries, sales opportunities and pipeline progress, with closed-business reporting where the CRM and attribution process support it.",
    },
  ],
  supportingParagraph:
    "Better feedback improves campaign decisions. Where appropriate, we can scope offline conversion imports so qualified or completed outcomes inform optimisation. We agree the data requirements and responsibilities with your team.",
};

export const startingSituationsPreviewData = {
  eyebrow: "START FROM WHERE YOU ARE",
  h2: "Launch a New Account or Improve the One You Have",
  cards: [
    {
      title: "New to Google Ads?",
      description:
        "Start by assessing whether there is relevant demand, a suitable offer and enough budget to test the opportunity. We review your website and measurement requirements, then recommend a focused launch plan with clear priorities.",
    },
    {
      title: "Already Running Campaigns?",
      description:
        "We assess the account's structure, spending, conversion setup and customer journey to identify what should change. The recommendations may involve focused improvements or a broader restructure, depending on what the evidence shows.",
    },
  ],
  buttonText: "Talk to an Expert",
  buttonHref: "#google-ads-review",
};

export const onboardingTimelinePreviewData = {
  eyebrow: "HOW THE ENGAGEMENT WORKS",
  h2: "How Google Ads Management Works: The First 90 Days",
  intro:
    "The first 90 days establish the foundations for informed campaign decisions. Timing depends on account access, tracking readiness, approvals and the buying cycle. We confirm delivery milestones during onboarding.",
  stages: [
    {
      stageNumber: "Stage 1",
      title: "Assess & Prioritise",
      description:
        "We agree the business objective, review existing data and confirm account access. The initial plan identifies campaign priorities, measurement gaps, website requirements and the budget available to address them.",
    },
    {
      stageNumber: "Stage 2",
      title: "Build & Validate",
      description:
        "We prepare the agreed campaigns, ads, targeting and measurement. Launch follows the required checks and approvals, including confirmation that the destination pages and conversion actions are ready.",
    },
    {
      stageNumber: "Stage 3",
      title: "Review Early Performance",
      description:
        "We examine search relevance, spending, conversion behaviour and enquiry feedback. Early findings guide exclusions, ad changes and budget decisions while we assess whether enough data has accumulated for wider changes.",
    },
    {
      stageNumber: "Stage 4",
      title: "Improve & Evaluate Expansion",
      description:
        "We prioritise improvements based on campaign and business evidence. Expansion may involve another service, location or campaign type when performance, available demand and operational capacity justify it.",
    },
  ],
  supportingParagraph:
    "Your team provides timely approvals, accurate business information and feedback on enquiry quality or sales. We manage the agreed campaign work and explain how that feedback affects our recommendations.",
};

export const budgetFeesPreviewData = {
  eyebrow: "COST",
  h2: "How Much Does Google Ads Management Cost?",
  intro:
    "The right investment depends on your market, offer and acquisition economics. We separate media spending from management and implementation costs so you can assess the full commitment before work begins.",
  cards: [
    {
      title: "Advertising Budget",
      description:
        "Paid directly to Google. Minimum sensible starting budgets depend on market CPCs—typically ₹40,000+/mo in India, $1,500+/mo in the US & Canada, and SAR 5,000+/mo in Saudi Arabia.",
    },
    {
      title: "Management Fee",
      description:
        "Covers strategy, weekly query pruning, bid optimization, and Looker Studio reporting. Management starts at ₹50,000 + GST a month in India, with custom monthly retainers for the US, Canada, UAE and Saudi Arabia.",
    },
    {
      title: "Setup & Supporting Work",
      description:
        "New account architecture, dedicated landing pages, server-side GTM tracking, product-feed work, or CRM integrations are scoped separately upfront (from ₹50,000 + GST one-time setup in India) so ongoing management stays transparent.",
    },
  ],
  supportingParagraph:
    "Your proposal also confirms payment terms, reporting arrangements, engagement duration, cancellation terms and account access. Client-owned Google Ads accounts remain accessible to the client, with Bixeltek connected for the agreed management work.",
  buttonText: "Get in Touch",
  buttonHref: "#google-ads-review",
};

export const businessMarketsPreviewData = {
  eyebrow: "BY INDUSTRY",
  h2: "Google Ads for Your Industry",
  intro:
    "Your customer's decision process shapes the campaign. We adapt the approach to what people search for, what they need to trust and how an enquiry or purchase progresses in your business.",
  cards: [
    {
      title: "Dental & Healthcare Practices",
      description:
        "Treatment and location searches, informative landing pages and a clear route to an appointment enquiry. Campaign priorities reflect the services offered, available capacity and relevant advertising requirements.",
      visitorQuestion: "Can Google Ads predictably bring qualified new patients to our clinic?",
      focus: [
        "High-intent treatment & emergency searches",
        "Call tracking & appointment conversion paths",
        "Google Partner & healthcare ad compliance",
      ],
      image: dentalImg,
      imageAlt: "Dental & healthcare practice Google Ads campaign",
      link: "/industries/dental-marketing-agency",
      linkText: "Google Ads for dentists →",
    },
    {
      title: "Local & Multi-Location Services",
      description:
        "Service-area targeting, relevant calls and quote requests, with a clear connection to the team responsible for each location. We consider geography, seasonality and service priorities when allocating the budget.",
      visitorQuestion: "How do we generate quote requests in specific service territories without wasted spend?",
      focus: [
        "Radius & location-tier bidding",
        "Call extensions & click-to-lead routing",
        "Negative keyword & query waste elimination",
      ],
      image: localImg,
      imageAlt: "Local service business advertising across target territories",
      link: "/industries/hvac",
      linkText: "Google Ads for home services →",
    },
    {
      title: "Ecommerce & Consumer Brands",
      description:
        "Product discovery and purchase journeys informed by catalogue quality, conversion data and commercial priorities. Campaign decisions consider which products and customers can support viable growth.",
      visitorQuestion: "Can our ad spend scale profitably across Shopping and Performance Max?",
      focus: [
        "Product feed optimization & merchant center health",
        "Target ROAS & margin-based asset groups",
        "New vs returning customer attribution",
      ],
      image: ecommerceImg,
      imageAlt: "Ecommerce Google Shopping and Performance Max campaign management",
      link: "/industries/retail",
      linkText: "Google Ads for retail brands →",
    },
    {
      title: "B2B & Professional Services",
      description:
        "Advertising that helps prospective buyers understand the offer and make a relevant enquiry. Measurement considers lead quality and the longer path from first contact to a sales opportunity.",
      visitorQuestion: "Can Google search capture decision-makers researching complex enterprise solutions?",
      focus: [
        "Qualified lead capture & CRM pipeline sync",
        "High-intent commercial query filtering",
        "Multi-touch attribution & offline conversions",
      ],
      image: corporateLegalImg,
      imageAlt: "B2B lead generation and search intent capture",
      link: "/industries/legal",
      linkText: "Google Ads for law firms →",
    },
    {
      title: "Plumbing and HVAC",
      description:
        "High-ticket replacement and emergency repair campaigns engineered with strict geo-radius boundaries, negative query filtering, and real-time call tracking to eliminate wasted spend.",
      visitorQuestion: "How do we win high-value plumbing and HVAC jobs in our primary service areas?",
      focus: [
        "Geo-fenced territory radius bidding",
        "Emergency click-to-call routing",
        "High-ticket service call funnels",
      ],
      image: roofingImg,
      imageAlt: "Plumbing and HVAC Google Ads acquisition campaigns",
      link: "/industries/plumbing",
      linkText: "Google Ads for plumbing & HVAC →",
    },
    {
      title: "Real Estate & Construction",
      description:
        "Campaigns structured to capture qualified home buyers, commercial tenants, and property investors with high-intent localized search ads and hyper-targeted display remarketing.",
      visitorQuestion: "Can Google search reliably connect us with verified property buyers and commercial lease leads?",
      focus: [
        "High-intent commercial property search",
        "Verified lead form conversion paths",
        "Project-tier asset segmentation",
      ],
      image: realEstateImg,
      imageAlt: "Real estate and construction digital advertising",
      link: "/industries/real-estate",
      linkText: "Real Estate Ads →",
    },
    {
      title: "Technology & Enterprise SaaS",
      description:
        "Reach IT leaders, CTOs, and technical buyers through intent-driven search, demo booking landing page experiences, and closed-loop CRM offline conversion synchronization.",
      visitorQuestion: "Can Google Ads reach enterprise decision-makers and convert high-ACV pipeline opportunities?",
      focus: [
        "B2B intent qualification filters",
        "Demo & trial conversion tracking",
        "HubSpot & Salesforce pipeline sync",
      ],
      image: b2bImg,
      imageAlt: "Enterprise technology and SaaS search advertising",
      link: "/industries/technology-saas",
      linkText: "Tech & SaaS Ads →",
    },
    {
      title: "Automotive & Dealerships",
      description:
        "Drive showroom visits, test-drive inquiries, and high-margin service center bookings through localized Google Maps promotions, mobile extensions, and vehicle inventory ads.",
      visitorQuestion: "How do we drive high-intent local repair bookings and vehicle sales inquiries with measurable ROAS?",
      focus: [
        "Google Maps & local call extensions",
        "High-margin repair query prioritization",
        "Cross-device appointment attribution",
      ],
      image: carImg,
      imageAlt: "Automotive dealership and service center advertising",
      link: "/industries/automotive",
      linkText: "Automotive Ads →",
    },
  ],
  regionalIntro:
    "We support businesses across India, Canada, the USA and Saudi Arabia, adapting the work to the market, target locations and customer journey.",
  regionalLinks: [
    { label: "Hyderabad", destination: "/google-ads-agency-hyderabad" },
    { label: "Toronto", destination: "/toronto/google-ads-management" },
    { label: "Mississauga", destination: "/mississauga/google-ads" },
    { label: "Vancouver", destination: "/vancouver/google-ads" },
  ],
};

export const faqPreviewData = {
  h2: "Google Ads Management FAQs",
  faqs: [
    {
      question: "What does a Google Ads management agency do?",
      answer:
        "A management agency plans, builds and improves campaigns on your behalf. The work typically includes targeting, keywords, ads, bidding, budget allocation and reporting. At Bixeltek, the scope also considers measurement and the destination page so campaign decisions connect to the customer journey.",
    },
    {
      question: "How much should we spend on Google Ads?",
      answer:
        "The budget depends on your location, industry, demand and acquisition goals. It should be sufficient to test relevant searches and learn from meaningful outcomes. We assess those factors and your website readiness before recommending a starting budget and explaining its assumptions.",
    },
    {
      question: "Is the advertising budget included in your management fee?",
      answer:
        "Media spend and management are separate costs. Your proposal identifies the management fee, advertising budget and any implementation work required. Billing arrangements are agreed before launch so you understand what is paid to Google and what covers Bixeltek's services.",
    },
    {
      question: "How quickly can campaigns launch and produce results?",
      answer:
        "Launch depends on account access, approvals, tracking and landing-page readiness. Campaigns may begin attracting traffic once eligible to serve, but dependable performance takes time to assess. The buying cycle and volume of useful conversion data influence when meaningful conclusions can be drawn.",
    },
    {
      question: "Can you improve our existing account?",
      answer:
        "Yes. We assess the current structure, targeting, spending and conversion setup before recommending changes. Access to account data and feedback on enquiry quality help us distinguish problems in the campaign from issues in the website or sales process.",
    },
    {
      question: "Do we need a new website or landing page?",
      answer:
        "Not necessarily. We first assess whether the current page answers the searcher's need, establishes trust and supports the intended action. Focused improvements may be enough. A new landing page or rebuild is proposed only where the requirements justify that work.",
    },
    {
      question: "How do you measure whether leads are qualified?",
      answer:
        "We agree what a qualified enquiry means for your business and identify how your team records it. Call outcomes, booking data or CRM status can provide useful feedback. Where systems support it, deeper conversion measurement can be separately scoped to inform campaign optimisation.",
    },
    {
      question: "Do you manage Performance Max and use AI Max?",
      answer:
        "We assess Performance Max where it fits the campaign objective and available data. AI Max for Search is a separate suite of Search features. Either should have a defined role, appropriate controls and a measurement approach that helps evaluate its contribution.",
    },
    {
      question: "Do you guarantee leads, revenue or return on ad spend?",
      answer:
        "We do not promise a fixed outcome across different businesses. Results depend on competition, budget, the offer, the website and sales execution. We agree the management scope, establish measurement and use performance evidence to guide improvements and investment decisions.",
    },
    {
      question: "Who owns the Google Ads account?",
      answer:
        "The proposed management arrangement uses a client-owned account with access retained by your business. Bixeltek connects through the appropriate management permissions. Account access, billing responsibilities and the handover process are confirmed in the engagement terms before work starts.",
    },
    {
      question: "Can you help with disapprovals or a suspended account?",
      answer:
        "We can assess the issue and scope support with policy checks, corrections and the relevant review process. Reinstatement and approval decisions remain with Google. Recovery work is separately agreed when required, and no universal recovery time is promised.",
    },
    {
      question: "Do we need to buy your other services?",
      answer:
        "Google Ads management can be scoped as a standalone engagement. If the website, tracking or enquiry process needs work, we explain why and identify the options. Your proposal confirms which supporting services, if any, are included.",
    },
    {
      question: "How much does Google Ads management cost?",
      answer:
        "Management starts at ₹50,000 + GST a month in India (with custom retainers for the US, Canada, UAE and Saudi Arabia), separate from your ad spend paid directly to Google. Typical starting ad budgets are ₹40,000+/mo in India, $1,500+/mo in the US and Canada, and SAR 5,000+/mo in Saudi Arabia.",
    },
    {
      question: "Do you run Google Ads for dental practices?",
      answer:
        "Yes. Dental and healthcare is our largest Google Ads client group across Canada, the US and India—pairing treatment-specific Search campaigns with call tracking and patient-ready landing pages.",
    },
  ],
};

export const finalOfferPreviewData = {
  eyebrow: "YOUR NEXT STEP",
  h2: "Find Out What Your Google Ads Account Needs Next",
  intro:
    "If you are already advertising, request a free initial account review. We assess the available campaign data and the main conversion journey to identify visible gaps and recommend priorities. If you are preparing to launch, we assess the opportunity and the foundations needed to start.",
  points: [
    {
      title: "What the Initial Review Covers",
      description:
        "Search relevance and spending, campaign structure, conversion measurement and the destination-page journey. The depth of the assessment depends on available access and information.",
    },
    {
      title: "What You Receive",
      description:
        "A concise summary of the main observations and recommended next steps, discussed with our team. Detailed technical audits, implementation plans and development work are scoped separately where required.",
    },
    {
      title: "What We Need",
      description:
        "Your website, target market and business objective. For an existing account, we arrange appropriate access to review performance. You can begin the enquiry without providing account credentials.",
    },
  ],
  form: {
    title: "Request Your Free Google Ads Review",
    submitButton: "Request My Free Review",
    microcopy:
      "No obligation. We will contact you to confirm the review requirements and next steps.",
    privacyText:
      "By submitting this form, you agree that Bixeltek may contact you about your enquiry. Read our Privacy Policy to understand how we handle your information.",
    privacyDestination: "/privacy-policy",
    successHeading: "Your Review Request Has Been Received",
    successMessage:
      "Thank you for contacting Bixeltek. Our team will review your enquiry and contact you about the next step. If account access is required, we will explain how to grant the appropriate permissions.",
    alternativeContact:
      "Prefer to speak first? Call +91 9100032301 or email hello@bixeltek.com.",
    phoneLink: "tel:+919100032301",
    emailLink: "mailto:hello@bixeltek.com",
  },
};

export const googleAdsOverviewData = {
  eyebrow: "WHAT IS GOOGLE ADS MANAGEMENT?",
  h2: "What Is Google Ads Management?",
  intro:
    "Google Ads is Google's advertising platform. Your ad appears when someone searches for what you sell, and you pay when they click. Google Ads management is the ongoing work of choosing keywords, writing ads, setting budgets and bids, and checking every week which searches turn into calls, bookings and sales.",
  body: [
    "Because people only see your ad when they are already looking, Google Ads is usually the fastest way to win customers who are ready to buy. It can show your business on Google Search, Shopping, YouTube, Maps and partner websites.",
    "We don't optimize for clicks or impressions. We set up bidding, conversion tracking and landing pages so your budget turns into qualified phone calls, booked consultations and sales you can measure."
  ],
  closingCopy: "",
};

export const googleAdsWhyChooseData = {
  eyebrow: "WHY BIXELTEK",
  h2: "Why Choose Bixeltek as Your Google Ads Agency",
  intro:
    "We don't manage Google Ads in isolation. The same team builds your landing pages, sets up your tracking and connects leads to your CRM, so we can see which searches turn into customers.",
  points: [
    { title: "Certified Official Google Partner Agency with verified track record" },
    { title: "Commercial-first approach: optimizing for revenue, not vanity clicks" },
    { title: "Custom landing page alignment to maximize post-click conversion rates" },
    { title: "Full GA4 & Google Tag Manager server-side attribution tracking" },
    { title: "100% transparent client account ownership with direct spend visibility" },
  ],
  closingCopy:
    "Work directly with certified PPC strategists focused entirely on reducing your customer acquisition cost.",
};

export const googleAdsRelatedServicesData = {
  eyebrow: "RELATED SERVICES",
  h2: "Services That Make Google Ads Work Better",
  intro:
    "Paid search thrives when backed by strong organic authority, Meta retargeting, server-side analytics, and conversion-focused landing pages. Explore our connected solutions.",
  cards: [
    {
      title: "Web Design & Development",
      description:
        "High-performance, conversion-focused websites and dedicated landing pages built to turn advertising clicks into confirmed leads and revenue.",
      linkText: "Explore Web Design",
      destination: "/services/web-design",
    },
    {
      title: "SEO & Search Visibility",
      description:
        "Rank in organic results alongside your ads, so you keep getting found when you pause spend.",
      linkText: "Explore SEO Services",
      destination: "/services/seo-services",
    },
    {
      title: "Meta Ads Management",
      description:
        "Pair high-intent Google Search with Instagram and Facebook retargeting and demand generation campaigns.",
      linkText: "Explore Meta Ads",
      destination: "/services/meta-ads",
    },
    {
      title: "Analytics & Tracking",
      description:
        "GA4, server-side GTM, call tracking, and offline CRM conversion imports so Google Ads bids on real revenue.",
      linkText: "Explore Analytics & Tracking",
      destination: "/services/analytics-tracking",
    },
    {
      title: "Conversion Rate Optimization",
      description:
        "Optimize the post-click experience with user behavior analytics, A/B testing, and form improvements that lower cost per lead.",
      linkText: "Explore CRO Services",
      destination: "/services/conversion-rate-optimization",
    },
    {
      title: "Ecommerce Web Solutions",
      description:
        "Custom Shopify, WooCommerce, and headless ecommerce platforms built for product discovery, checkout optimization, and Google Shopping synergy.",
      linkText: "Explore Ecommerce",
      destination: "/services/ecommerce-development",
    },
    {
      title: "Digital Marketing Services",
      description:
        "See how Google Ads, SEO, Meta Ads, CRO and tracking work together as one connected acquisition plan.",
      linkText: "Explore Digital Marketing Services",
      destination: "/services/grow",
    },
  ],
};

export const googleAdsTechnologiesData = [
  {
    name: "Google Ads",
    iconKey: "googleads",
    iconColor: "text-[#4285F4]",
  },
  {
    name: "Google Analytics 4",
    iconKey: "analytics",
    iconColor: "text-[#E37400]",
  },
  {
    name: "Google Tag Manager",
    iconKey: "tagmanager",
    iconColor: "text-[#246FDB]",
  },
  {
    name: "Google Merchant Center",
    iconKey: "google",
    iconColor: "text-[#34A853]",
  },
  {
    name: "Looker Studio",
    iconKey: "looker",
    iconColor: "text-[#4285F4]",
  },
  {
    name: "Meta Ads Manager",
    iconKey: "meta",
    iconColor: "text-[#0081FB]",
  },
  {
    name: "Semrush",
    iconKey: "semrush",
    iconColor: "text-[#FF642D]",
  },
  {
    name: "Shopify / Feeds",
    iconKey: "shopify",
    iconColor: "text-[#96BF48]",
  },
  {
    name: "WordPress / Forms",
    iconKey: "wordpress",
    iconColor: "text-[#21759B]",
  },
  {
    name: "HubSpot CRM",
    iconKey: "hubspot",
    iconColor: "text-[#FF7A59]",
  },
  {
    name: "Zapier / Webhooks",
    iconKey: "zapier",
    iconColor: "text-[#FF4A00]",
  },
];




// ============================================================
// CERTIFICATES & BADGES DATA
// ============================================================

export interface GoogleAdsCertificateBadge {
  title: string;
  subtitle?: string;
  category?: string;
  image?: any;
  badgeLabel?: string;
}

export const googleAdsCertificatesData = {
  eyebrow: "OFFICIAL GOOGLE CERTIFICATIONS",
  h2: "Google Ads Certifications Our Team Holds",
  intro:
    "Our team holds verified Google certifications across search, shopping, display advertising, and web measurement.",
};
