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

export const seoVancouverData: SeoCityData = {
  city: "Vancouver",
  slug: "/canada/vancouver/seo",

  seo: {
    title: "SEO Services in Vancouver | Local, Technical & B2B SEO | Bixeltek",
    description:
      "Grow your visibility in Vancouver with technical SEO, local search optimisation, content strategy and conversion-focused SEO services from Bixeltek.",
    primaryKeyword: "SEO services in Vancouver",
    secondaryKeywords: [
      "SEO company in Vancouver",
      "SEO agency in Vancouver",
      "Vancouver SEO services",
      "local SEO Vancouver",
      "technical SEO Vancouver",
      "digital marketing agency Vancouver",
      "B2B SEO Vancouver",
      "ecommerce SEO Vancouver",
      "SEO for small businesses Vancouver",
      "Google ranking services Vancouver",
    ],
    canonical: "/canada/vancouver/seo",
  },

  hero: {
    eyebrow: "SEO SERVICES IN VANCOUVER",
    h1: "Your Next Customer Is Searching",
    h1Accent: "Make Sure They Find Your Business",
    body:
      "Vancouver businesses compete across technology, professional services, healthcare, retail, real estate and creative industries. Your next customer could be comparing providers, researching a service or looking for a business nearby. We build SEO strategies that help your website appear for relevant searches, communicate your value and turn the right visits into enquiries.",
    primaryCta: "Get in Touch",
    secondaryCta: "Explore Our SEO Services",
    image: seoAnalyticsDashboardImg,
    imageLeft: localSeoAnalyticsDashboardImg,
    imageRight: localSearchDashboardImg,
  },

  challenges: {
   eyebrow: "THE SEARCH CHALLENGE",
    heading: "A Good Looking Website always Isn't Enough.",
    intro:
      "Vancouver customers compare businesses online before making contact. Whether you serve a neighbourhood, Metro Vancouver or all of Canada, these gaps can hold visibility back.",
    items: [
      {
        title: "Your competitors appear for the services you offer",
        description:
          "Buyers comparing specialists or local providers find alternatives first when your pages aren't aligned with their actual searches.",
      },
      {
        title: "Your website targets broad keywords but misses specific intent",
        description:
          "One general page cannot rank for every treatment, software solution or service. Focused pages are needed for specific searches.",
      },
      {
        title: "Your local visibility does not reflect where you operate",
        description:
          "Whether serving Downtown, Kitsilano, Burnaby or Surrey, your local SEO signals must match your real locations and service coverage.",
      },
      {
        title: "Your website does not demonstrate enough expertise",
        description:
          "Thin service pages make it hard for buyers to evaluate your experience, process and specialisation before making contact.",
      },
      {
        title: "Your website attracts visitors but does not convert them",
        description:
          "More traffic won't fix a confusing enquiry path. Visitors need clear service details, options and an easy way to contact you.",
      },
      {
        title: "Your website is not structured for long-term growth",
        description:
          "Duplicate pages, weak internal links and indexation gaps hide key pages as you add new services, products or locations.",
      },
    ],
  },

  services: {
    eyebrow: "OUR SEO SERVICES",
    heading: "Get your business in front of people already searching for what you offer.",
    intro:
      "A local service business, tech company and ecommerce brand need different search strategies. We combine technical fixes, content planning and local SEO around your goals.",
    items: [
      {
        title: "SEO Audit & Strategy",
        description:
          "Review your website, competitors, keyword coverage, technical health and existing content to build a prioritised SEO roadmap around your biggest opportunities.",
      },
      {
        title: "Technical SEO",
        description:
          "Assess and improve crawlability, indexation, website architecture, internal linking, page speed, Core Web Vitals and structured data to support search visibility.",
      },
      {
        title: "On-Page SEO",
        description:
          "Optimise titles, headings, metadata, content structure and internal links so important pages match relevant searches and provide clear, useful information.",
      },
      {
        title: "Content & B2B SEO",
        description:
          "Plan service, industry, location and supporting pages around buyer questions and search intent to support both quick enquiries and longer consideration.",
      },
      {
        title: "Local & Ecommerce SEO",
        description:
          "Strengthen Google Business Profile signals, local landing pages, category architecture and product-page content so local and online customers find your offerings.",
      },
      {
        title: "Authority & Conversion Tracking",
        description:
          "Build credible industry references and quality links while connecting Search Console and analytics data to enquiries and meaningful conversion actions.",
      },
    ],
  },

  localMarket: {
    eyebrow: "UNDERSTANDING VANCOUVER",
    heading: "Different Businesses Need Different Search Strategies",
    intro:
      "Vancouver spans professional services, technology, healthcare, retail, real estate and creative industries, plus Pacific trade links. Different buying journeys require tailored SEO strategies.",
    items: [
      {
        title: "Technology, SaaS & Digital Businesses",
        description:
          "Software, digital enterprise and emerging-tech companies need search pages explaining products, technical capabilities, integrations and the business problems they solve.",
        image: itSaasImg,
      },
      {
        title: "Professional, Financial & Business Services",
        description:
          "Consultancies and financial firms compete on trust and need pages explaining specialised services, industry experience and clear reasons to start a conversation.",
        image: localServicesImg,
      },
      {
        title: "Healthcare, Dental & Life Sciences",
        description:
          "Clinics need discoverable treatment, specialist and local pages, while life sciences firms need content clearly communicating research, technology and capabilities.",
        image: healthcareImg,
      },
      {
        title: "Film, Animation & Creative Industries",
        description:
          "Film, animation, VFX and digital media studios can use focused pages showcasing their specialisations, portfolios, production capabilities and creative services.",
        image: itSaasImg,
      },
      {
        title: "Real Estate, Construction & Property Services",
        description:
          "Developers, brokers and contractors need focused landing pages explaining neighbourhood expertise, property types, service coverage and relevant project experience.",
        image: realEstateImg,
      },
      {
        title: "Retail, Ecommerce & Consumer Brands",
        description:
          "Retail and consumer brands need non-branded visibility through strong product categories, useful product details, local store pages and sound ecommerce structure.",
        image: retailEcomImg,
      },
    ],
  },

  process: {
    eyebrow: "OUR SEO PROCESS",
    heading: "A practical SEO plan built around your customers and the way they search.",
    intro:
      "We start by understanding your business, customers and target searches—not stuffing keywords. Then we prioritise website, content and authority improvements for sustainable growth.",
    steps: [
      {
        title: "Understand Your Business & Target Audience",
        description:
          "Review your services, products, customer profiles and whether your audience is local to Vancouver, Metro Vancouver or across Canada.",
        get: "Audience, competitor & SEO roadmap",
      },
      {
        title: "Research Search Demand & Competitors",
        description:
          "Research keywords by service, product, location and intent, reviewing competing pages to identify where focused landing pages are needed.",
        get: "Intent-mapped keyword & page plan",
      },
      {
        title: "Improve Technical SEO & Website Structure",
        description:
          "Assess crawlability, indexation, architecture, mobile usability, page speed, Core Web Vitals, structured data and internal links to prioritise fixes.",
        get: "Accessible, technically reliable site",
      },
      {
        title: "Strengthen Content & Search Relevance",
        description:
          "Improve service, industry, product and location pages with useful buyer information and supporting resources that strengthen overall site structure.",
        get: "Relevant, decision-ready website pages",
      },
      {
        title: "Track Performance & Keep Improving",
        description:
          "Monitor organic visibility, landing-page performance, technical health and conversion actions to identify what works and what to prioritise next.",
        get: "Performance report & next priorities",
      },
    ],
  },

  measurement: {
    eyebrow: "SEO PERFORMANCE",
    heading: "Measure more than rankings. Understand what organic search contributes to your business.",
    intro:
      "Traffic and rankings show visibility trends, not the whole story. We track which searches bring visitors, which pages they view and resulting business actions.",
    metrics: [
      "Organic visibility for priority service, product and local searches",
      "Search impressions, clicks and click-through rates from Google Search Console",
      "Performance of important service, product and location landing pages",
      "Indexation and technical health of key website pages",
      "Qualified enquiries, phone calls and tracked conversion actions",
      "Local search interactions and Google Business Profile performance",
    ],
    note:
      "SEO performance depends on competition, your starting position, website condition, content quality and implementation. We use measurable progress to guide improvements and do not promise fixed rankings or guaranteed enquiry volumes.",
  },

  whyBixeltek: {
    eyebrow: "WHY BIXELTEK",
    heading: "Your website, search strategy and customer journey should work as one.",
    intro:
      "Getting discovered is only step one. Your site must explain your offer, build trust and make action easy—combining SEO, development and digital growth.",
    items: [
      {
        title: "Structure & Post-Search Experience",
        description:
          "We organise services, products and supporting content into clear structures while improving messaging, calls to action, forms and conversion tracking.",
      },
      {
        title: "SEO Connected With Web Development",
        description:
          "Our development experience helps us address architecture, page performance, mobile usability and the technical implementation needed to support your SEO strategy.",
      },
      {
        title: "Local & Wider Market Targeting",
        description:
          "We plan Vancouver, Metro Vancouver and national Canadian targeting around genuine business coverage rather than creating repetitive city pages.",
      },
      {
        title: "Connected Growth & Clear Reporting",
        description:
          "SEO works alongside paid ads, ecommerce, analytics and automation, with reporting focused on website performance and customer actions over ranking screenshots.",
      },
    ],
  },

  proof: {
    eyebrow: "OUR WORK",
    heading: "Digital growth work backed by measurable campaign activity.",
    items: [
      {
        title: "Eazy Bike Repairs",
        category: "Google Ads · Lead Generation",
        result: "340+ leads",
        description:
          "A lead-generation campaign for a bike repair business. This example demonstrates paid search campaign activity and lead generation, not organic SEO results.",
        href: "/case-studies/google-ads-case-study-bike-repair-hyderabad",
        note: "Google Ads case study. Not an organic SEO result.",
      },
      {
        title: "Promenade Dental",
        category: "Paid Campaigns · Healthcare",
        result: "212 calls · 72 new patient leads",
        description:
          "A dental marketing campaign focused on generating calls and new patient enquiries. The figures represent paid campaign performance, not organic search results.",
        href: "/case-studies/digital-marketing-for-dentists-case-study",
        note: "Paid marketing case study. Not an organic SEO result.",
      },
      {
        title: "Explore More Bixeltek Projects",
        category: "Digital Strategy · Development · Marketing",
        result: "View our projects",
        description:
          "Explore more of our work across websites, digital marketing and business growth projects to understand the capabilities we bring to different industries.",
        href: "/case-studies",
      },
    ],
  },

  faq: {
    eyebrow: "FREQUENTLY ASKED QUESTIONS",
    heading: "Still Got Any Questions?",
    items: [
      {
        question: "How can SEO help my business in Vancouver?",
        answer:
          "SEO helps your business appear when customers search for relevant products and services, connecting what people look for with clear website pages that help them evaluate your business.",
      },
      {
        question: "Do you provide local SEO for Vancouver businesses?",
        answer:
          "Yes. Local SEO can include Google Business Profile optimisation, consistent business details, location landing pages, local content and conversion tracking tailored to your physical or service-area setup.",
      },
      {
        question: "Can you target customers across Metro Vancouver?",
        answer:
          "Yes. If you genuinely serve Burnaby, Richmond, Surrey or other Metro Vancouver areas, we build useful location pages for each area rather than repeating identical city templates.",
      },
      {
        question: "Do you offer SEO for technology and SaaS companies?",
        answer:
          "Yes. Technology and SaaS SEO focuses on product capabilities, integrations, use cases, industry solutions and buyer research questions, aligning content and architecture with how buyers evaluate software.",
      },
      {
        question: "Can SEO help healthcare clinics and ecommerce businesses?",
        answer:
          "Yes. We build treatment, specialist and local pages for clinics, and handle product, category, architecture, internal linking and technical indexation improvements for Canadian ecommerce stores.",
      },
      {
        question: "Can you target customers throughout Canada from a Vancouver business?",
        answer:
          "Yes. If you sell or serve nationally, we can plan a Canadian SEO strategy with national service pages, product targeting and clear separation between local and national offerings.",
      },
      {
        question: "How long does SEO take and do you guarantee rankings?",
        answer:
          "Timelines depend on competition, site condition and required work. No responsible agency guarantees first-page rankings; we focus on technical quality, relevant content and measurable progress instead.",
      },
      {
        question: "Can you work with a Vancouver business remotely?",
        answer:
          "Yes. Strategy, planning, analytics and reporting are managed remotely. Bixeltek is based in Hyderabad, India, and works with businesses targeting Canada, without representing itself as having a Vancouver office.",
      },
    ],
  },

  finalCta: {
    eyebrow: "START WITH YOUR WEBSITE",
    heading: "Is your website reaching the customers searching for your services in Vancouver?",
    body:
      "Let's review your current search visibility, identify the pages competing for your most important services and understand what is holding your website back. Start with an SEO audit focused on your business, your customers and the opportunities in your market.",
    cta: "Get My Free SEO Audit",
    href: "/contact",
    sectionSubtitle:
      "Find the gaps. Understand the opportunities. Plan your next steps.",
    supportingCopy:
      "A practical review of your website, search opportunities and conversion journey. No guaranteed rankings or generic SEO checklist.",
  },
};