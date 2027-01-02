
import type { SeoCityData } from "../seo-types";

import seoAnalyticsDashboardImg from "@/assets/Bixeltek SEO Analytics Dashboard.png";
import localSearchDashboardImg from "@/assets/Bixeltek Local Search Dashboard.png";
import localSeoAnalyticsDashboardImg from "@/assets/Local SEO Analytics Dashboard.png";

import healthcareImg from "@/assets/medical-clinics-overview.jpg";
import itSaasImg from "@/assets/technology-overview.jpg";
import realEstateImg from "@/assets/real-estate-overview.jpg";
import educationImg from "@/assets/education-overview.jpg";
import retailEcomImg from "@/assets/retail-overview.jpg";
import localServicesImg from "@/assets/consulting-overview.jpg";

export const seoMumbaiData: SeoCityData = {
  city: "Mumbai",
  slug: "/india/mumbai/seo",

  seo: {
    title: "SEO Services in Mumbai | Technical & Local SEO | Bixeltek",

    description:
      "SEO services in Mumbai for businesses competing in local and national search. Technical SEO, content strategy, local visibility and conversion-focused optimisation.",

    primaryKeyword: "SEO services in Mumbai",

    secondaryKeywords: [
      "SEO agency in Mumbai",
      "SEO company in Mumbai",
      "SEO experts in Mumbai",
      "technical SEO services Mumbai",
      "local SEO services Mumbai",
      "enterprise SEO Mumbai",
      "ecommerce SEO Mumbai",
      "SEO consultant Mumbai",
    ],

    canonical: "https://bixeltek.com/india/mumbai/seo",
  },

  hero: {
    eyebrow: "SEARCH ENGINE OPTIMIZATION · MUMBAI",

    h1: "Compete for the Searches that",

    h1Accent: "Move Mumbai Businesses Forward",

    body:
      "In a market as competitive as Mumbai, being visible for a broad keyword is not enough. Your business needs to appear when the right people are comparing providers, researching solutions or looking for a service in a specific part of the city. We work across technical SEO, content, local search and website experience to help your business earn relevant visibility and turn it into enquiries.",

    primaryCta: "Get in Touch",

    secondaryCta: "Explore Our SEO Approach",

    image: seoAnalyticsDashboardImg,
    imageLeft: localSeoAnalyticsDashboardImg,
    imageRight: localSearchDashboardImg,
  },

  challenges: {
    eyebrow: "THE SEARCH CHALLENGE IN A COMPETITIVE MARKET",

    heading: "Being Visible in Mumbai Is One Thing. Being Found by the Right Customer Is Another.",

    intro:
      "Mumbai businesses compete across crowded industries and distinct districts. Your website needs the right pages, technical foundations and local relevance for the markets you want to reach.",

    items: [
      {
        title: "Competing Against Established Brands",

        description:
          "Established brands hold broad terms across finance, property and healthcare. We target specific services and buyer intent instead.",
      },
      {
        title: "One Website Trying to Target Every Audience",

        description:
          "Serving corporate buyers, consumers and multiple locations on mixed pages dilutes relevance. We structure pages around distinct journeys.",
      },
      {
        title: "Local Searches Are Not the Same Across Mumbai",

        description:
          "Searches vary from Andheri to South Mumbai and Navi Mumbai. We align local signals with the areas you genuinely serve.",
      },
      {
        title: "High-Value Services Have Weak Search Coverage",

        description:
          "Ranking only for your brand name leaves revenue services invisible. We map commercial intent to dedicated service pages.",
      },
      {
        title: "A Large Website Has Become Difficult to Crawl",

        description:
          "Duplicate URLs, thin pages and weak internal linking hide valuable content. We fix the technical issues affecting key pages.",
      },
      {
        title: "Search Traffic Is Not Translating Into Enquiries",

        description:
          "Visitors leave when information is unclear or next steps are hidden. We align landing-page clarity with organic visibility.",
      },
    ],
  },

  services: {
    eyebrow: "WHAT WE WORK ON",

    heading: "A Search Strategy Built Around Your Website, Market and Customers",

    intro:
      "SEO is not one task. We combine the areas that matter to your website and business model, prioritising implementation by search opportunity and commercial relevance.",

    items: [
      {
        title: "SEO Strategy & Search Research",

        description:
          "Research customer searches, analyse competitors and map intent-grouped queries to the right pages, separating broad service intent from genuine location intent.",
      },
      {
        title: "Technical SEO",

        description:
          "Resolve crawling, indexing, rendering, site architecture, Core Web Vitals, canonicalisation, redirects, structured data and XML sitemap barriers affecting key pages.",
      },
      {
        title: "On-Page SEO",

        description:
          "Improve page titles, headings, content structure, internal links, image details and topical relevance so each page clearly communicates what it offers.",
      },
      {
        title: "Content & Semantic SEO",

        description:
          "Build useful service pages, industry content and supporting resources around real customer questions without producing repetitive pages just to target keywords.",
      },
      {
        title: "Local SEO",

        description:
          "Improve Google Business Profile details, local landing pages, business information, review processes and location relevance for businesses serving Mumbai and surrounding areas.",
      },
      {
        title: "Authority & Off-Page SEO",

        description:
          "Develop a sustainable approach to relevant backlinks, industry mentions, digital PR and credible references focused on editorial quality over bulk links.",
      },
    ],
  },

  localMarket: {
    eyebrow: "SEO FOR MUMBAI'S BUSINESS LANDSCAPE",

    heading: "Different Businesses Need Different Search Strategies",

    intro:
      "Financial firms, media businesses, tech companies, retailers and healthcare providers operate across distinct Mumbai districts. Your SEO strategy should reflect your services and audience.",

    items: [
      {
        title: "Financial Services & Professional Firms",

        description:
          "For firms around BKC, Fort, Nariman Point and Lower Parel, we build service-specific content, expertise signals and clear architecture for high-consideration searches.",

        image: itSaasImg,
      },
      {
        title: "Media, Entertainment & Production",

        description:
          "For media and production businesses around Andheri and Goregaon, we structure content around production services, creative capabilities and B2B client enquiries.",

        image: localServicesImg,
      },
      {
        title: "IT, Technology & Business Services",

        description:
          "For tech businesses across Andheri–Kurla, Powai, Thane and Navi Mumbai, we build topical coverage around software solutions, industry use cases and buyer questions.",

        image: itSaasImg,
      },
      {
        title: "Real Estate & Property Businesses",

        description:
          "We structure project pages, locality content and supporting details around property type and buyer requirements without creating thin, repetitive location pages.",

        image: realEstateImg,
      },
      {
        title: "Retail & Ecommerce Brands",

        description:
          "We improve category architecture, product information, technical ecommerce SEO and supporting content to drive non-branded product discovery and category visibility.",

        image: retailEcomImg,
      },
      {
        title: "Healthcare & Education",

        description:
          "We align treatment, speciality, programme and course pages with the practical questions patients, students and families use when comparing options.",

        image: healthcareImg,
      },
    ],
  },

  process: {
    eyebrow: "HOW WE APPROACH SEO",

    heading: "Understand the Search Opportunity Before Deciding What to Optimise",

    intro:
      "We start by understanding your current visibility, website structure and commercial priorities. The result is a focused SEO roadmap, not an unprioritised list of tasks.",

    steps: [
      {
        title: "Audit the Website & Search Performance",

        description:
          "Review technical health, indexing, Search Console performance, landing pages, competitors and the enquiry journey to find what limits key pages.",

        get: "Technical audit, search baseline and opportunity review",
      },
      {
        title: "Map Search Intent & Market Opportunities",

        description:
          "Research keywords, group queries by intent and map them to pages, separating broad Mumbai searches from genuine service-area and neighbourhood opportunities.",

        get: "Keyword map, intent clusters and content priorities",
      },
      {
        title: "Fix Technical & On-Page Foundations",

        description:
          "Prioritise crawling, indexing, page structure, internal links, metadata, canonicals and structured data, coordinating development changes where technical implementation is needed.",

        get: "Technical fixes and optimised priority pages",
      },
      {
        title: "Build Relevant Content & Local Signals",

        description:
          "Improve service pages, industry content and local landing pages while strengthening Google Business Profile details that support local discovery.",

        get: "Improved topical coverage and local relevance",
      },
      {
        title: "Measure, Learn & Refine",

        description:
          "Review organic search performance, landing-page behaviour, relevant enquiries and technical health to decide which opportunities deserve the next round of work.",

        get: "Performance review and prioritised next actions",
      },
    ],
  },

  measurement: {
    eyebrow: "MEASURING ORGANIC GROWTH",

    heading: "Know Which Searches Bring Attention and Which Pages Create Opportunities",

    intro:
      "A rise in impressions doesn't automatically mean more business. We evaluate search visibility alongside landing-page performance and the actions visitors take.",

    metrics: [
      "Search impressions and organic clicks by query",
      "Keyword visibility for priority services and topics",
      "Organic landing-page traffic and engagement",
      "Index coverage, crawl issues and technical health",
      "Relevant enquiries, calls and tracked conversions",
      "Local search visibility and Google Business Profile interactions",
    ],

    note:
      "Reporting depends on Search Console, analytics access, available historical data and the conversion tracking agreed for the project. Local visibility can vary by searcher location and query.",
  },

  whyBixeltek: {
    eyebrow: "WHY BIXELTEK",

    heading: "SEO Needs More Than Content Production. It Needs Technical and Commercial Understanding.",

    intro:
      "We approach SEO as part of a wider digital growth system. Search visibility depends on how your website is built, how clearly your services are explained, how your pages connect and what happens after a visitor arrives.",

    items: [
      {
        title: "Development-Aware SEO",

        description:
          "Our website development experience helps us investigate technical SEO at the implementation level, including rendering, site architecture, performance and indexing issues.",
      },
      {
        title: "Search Intent Before Keyword Volume",

        description:
          "We look at what a searcher is trying to accomplish and which page should satisfy that need, avoiding keywords that bring visits with little commercial relevance.",
      },
      {
        title: "Content That Adds Information",

        description:
          "We prioritise useful service pages, industry knowledge and genuinely helpful answers instead of creating near-identical pages for every locality.",
      },
      {
        title: "Measurement Connected to Enquiries",

        description:
          "We connect Search Console, analytics and conversion tracking with your wider digital infrastructure so SEO is evaluated beyond rankings alone.",
      },
    ],
  },

  proof: {
    eyebrow: "OUR WORK",

    heading: "Search and Digital Growth Need Work That Can Be Examined",

    items: [
      {
        title: "Eazy Bike Repairs",

        category: "Lead Generation · Hyderabad",

        result: "340+ leads",

        description:
          "A Hyderabad-focused Google Ads campaign demonstrating Bixeltek's experience connecting digital acquisition with business enquiries.",

        href: "/case-studies/google-ads-case-study-bike-repair-hyderabad",

        note:
          "Paid Google Ads result. This is not an organic SEO ranking or traffic result.",
      },
      {
        title: "Promenade Dental",

        category: "Healthcare · Lead Generation",

        result: "212 calls · 72 new patient leads",

        description:
          "Campaign reporting for a dental practice between 18 March and 16 April 2025, showing the importance of measuring meaningful actions rather than traffic alone.",

        href: "/case-studies/digital-marketing-for-dentists-case-study",

        note:
          "Paid campaign result. This is not an organic SEO result.",
      },
      {
        title: "Explore Bixeltek Projects",

        category: "Web, Marketing & Growth Systems",

        result: "Work across industries",

        description:
          "Explore Bixeltek's wider project experience across website development, digital acquisition and growth systems.",

        href: "/case-studies",
      },
    ],
  },

  faq: {
    eyebrow: "SEO QUESTIONS",

    heading: "Still Got Any Questions?",

    items: [
      {
        question: "How much do SEO services cost in Mumbai?",

        answer:
          "SEO pricing depends on website size, competition, current visibility, technical condition and ongoing work required. Local, ecommerce and corporate sites need different effort, so we define scope after reviewing your site.",
      },
      {
        question: "How long does SEO take to show results?",

        answer:
          "SEO has no guaranteed timeline. Progress depends on your website's condition, competition, industry, content quality and implementation effort. We establish a baseline and monitor progress rather than promising fixed-day rankings.",
      },
      {
        question: "Can you help my business rank in areas such as Andheri, BKC or Navi Mumbai?",

        answer:
          "We plan coverage for areas you genuinely serve using relevant location pages, business profiles or stronger service pages, without creating separate neighbourhood pages where there is no distinct local service.",
      },
      {
        question: "Do you work with financial services and B2B companies?",

        answer:
          "Yes. B2B and high-consideration services require detailed service content, industry information, technical SEO and a clear enquiry path mapped to the decision-making process rather than broad traffic keywords.",
      },
      {
        question: "Do you offer ecommerce SEO in Mumbai?",

        answer:
          "Yes. Ecommerce SEO covers category and product-page optimisation, technical issues, faceted navigation, internal linking, structured data and non-branded product discovery tailored to your catalogue and platform.",
      },
      {
        question: "Can you improve the SEO of my existing website without rebuilding it?",

        answer:
          "Often, yes. We audit your existing website's technical condition, structure and search performance first. If the current platform supports the required improvements, optimisation is more appropriate than a rebuild.",
      },
      {
        question: "Do you guarantee first-page rankings on Google?",

        answer:
          "No. Search rankings are influenced by competition, relevance, website quality and search engine systems that no agency controls. We focus on sound SEO implementation, measurable progress and transparent reporting.",
      },
      {
        question: "Does Bixeltek have an office in Mumbai?",

        answer:
          "Bixeltek is based in Hyderabad and serves businesses in Mumbai remotely. Project discussions, reporting and coordination are handled online; we do not claim to have a Mumbai office or local team.",
      },
    ],
  },

  finalCta: {
    eyebrow: "LET'S TALK ABOUT YOUR SEARCH VISIBILITY",

    heading: "Find the Search Opportunities Your Competitors Are Already Competing For",

    body:
      "Tell us what your business offers, which customers you want to reach and where your website is struggling. We will discuss the search opportunities worth investigating, the technical or content issues that may be holding you back and the work that makes sense to prioritise.",

    cta: "Discuss Your SEO Requirements",

    href: "/contact-us",

    sectionSubtitle: "SEO & Measurement Stack",

    supportingCopy:
      "Technical SEO audits, Google Search Console diagnostics, keyword and intent mapping, local search analysis and conversion measurement connected from the start.",
  },
};

export default seoMumbaiData;
