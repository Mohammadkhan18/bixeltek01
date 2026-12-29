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

export const seoTorontoData: SeoCityData = {
  city: "Toronto",
  slug: "/canada/toronto/seo",

  seo: {
    title: "SEO Services in Toronto | Technical, Local & B2B SEO | Bixeltek",
    description:
      "Improve your search visibility in Toronto with technical SEO, local optimisation, content strategy and conversion-focused SEO services from Bixeltek.",
    primaryKeyword: "SEO services in Toronto",
    secondaryKeywords: [
      "SEO company in Toronto",
      "SEO agency in Toronto",
      "Toronto SEO services",
      "local SEO Toronto",
      "technical SEO Toronto",
      "B2B SEO Toronto",
      "enterprise SEO Toronto",
      "ecommerce SEO Toronto",
      "SEO for small businesses Toronto",
      "digital marketing agency Toronto",
    ],
    canonical: "/canada/toronto/seo",
  },

  hero: {
    eyebrow: "SEO SERVICES IN TORONTO",
    h1: "Toronto Has Users Searching for What You",
    h1Accent: "Offer Make Sure They Find Your Business",
    body:
      "From financial services and technology companies to healthcare providers, professional firms and growing consumer brands, Toronto businesses compete for attention across a crowded search market. We help your website reach relevant searches, communicate your expertise and turn organic visibility into meaningful business opportunities.",
    primaryCta: "Get in Touch",
    secondaryCta: "Explore Our SEO Services",
    image: seoAnalyticsDashboardImg,
    imageLeft: localSeoAnalyticsDashboardImg,
    imageRight: localSearchDashboardImg,
  },

  challenges: {
    eyebrow: "THE SEARCH CHALLENGE",
    heading: "Being Good Isn't Enough If Customers Can't Find You.",
    intro:
      "Toronto customers compare multiple providers before enquiring. Whether you offer B2B services, software, healthcare or retail, these common website gaps can limit your organic visibility.",
    items: [
      {
        title: "Your competitors own the searches your customers make",
        description:
          "Customers compare several providers before enquiring. Broad keywords and weak landing pages leave your business overlooked against stronger competitors.",
      },
      {
        title: "Your website does not explain complex services clearly",
        description:
          "Finance, tech and consulting buyers need more than brief summaries. Focused pages must explain capabilities, use cases and answers.",
      },
      {
        title: "Your local search presence does not match your coverage",
        description:
          "Whether serving Downtown Toronto, North York or the wider GTA, location pages and signals must reflect where you actually operate.",
      },
      {
        title: "Your website attracts traffic without building confidence",
        description:
          "High-value buyers look for experience, specialisation, project examples and clear next steps before starting a conversation.",
      },
      {
        title: "Your content does not cover the full buying journey",
        description:
          "A homepage and a few broad pages miss the questions buyers ask while researching solutions and comparing providers.",
      },
      {
        title: "Your website structure is holding back important pages",
        description:
          "Duplicate URLs, weak internal links and indexation issues keep important service and product pages hidden from search engines.",
      },
    ],
  },

  services: {
    eyebrow: "OUR SEO SERVICES",
    heading: "A complete SEO strategy for the way Toronto businesses compete.",
    intro:
      "Tech companies, financial firms and local businesses need different search strategies. We combine technical SEO, content, local search and authority building around your business model.",
    items: [
      {
        title: "SEO Audit & Strategy",
        description:
          "Review technical health, keyword opportunities, competitor pages and existing content to build a prioritised SEO roadmap aligned with your business goals.",
      },
      {
        title: "Technical SEO",
        description:
          "Improve crawlability, indexation, website architecture, internal linking, page speed, Core Web Vitals and structured data so important pages perform reliably.",
      },
      {
        title: "On-Page SEO",
        description:
          "Optimise titles, headings, metadata, content structure and internal links so key pages match relevant searches and clearly explain your services.",
      },
      {
        title: "Content, B2B & Enterprise SEO",
        description:
          "Plan focused service, industry, product and supporting pages around buyer questions and search intent rather than publishing filler content.",
      },
      {
        title: "Local & Ecommerce SEO",
        description:
          "Strengthen Google Business Profile signals, local landing pages, category architecture and product-page structure to help Toronto and online buyers find you.",
      },
      {
        title: "Authority & Conversion Tracking",
        description:
          "Build credible industry references and quality links while connecting Search Console and analytics data to enquiries, sales and conversions.",
      },
    ],
  },

  localMarket: {
    eyebrow: "UNDERSTANDING TORONTO",
    heading: "Different Businesses Need Different Search Strategies",
    intro:
      "Toronto's economy spans finance, technology, life sciences, creative industries, property and retail. Your SEO strategy should reflect the specific districts, customers and industries you serve.",
    items: [
      {
        title: "Financial Services, Fintech & Professional Firms",
        description:
          "Banking, insurance, investment and corporate firms need pages communicating specialised expertise, service scope, credibility and answers to client questions.",
        image: localServicesImg,
      },
      {
        title: "Technology, SaaS & Enterprise Solutions",
        description:
          "Software, AI, fintech and cybersecurity companies need focused pages explaining products, integrations, use cases and industry-specific solutions for buyers.",
        image: itSaasImg,
      },
      {
        title: "Healthcare, Life Sciences & Medical Technology",
        description:
          "Clinics need clear treatment and specialist pages, while life sciences and medtech firms need content explaining technologies, research and commercial offerings.",
        image: healthcareImg,
      },
      {
        title: "Film, Media, Design & Creative Industries",
        description:
          "Production studios, agencies and creative firms can use focused service pages and portfolio content to showcase specialisations and production capabilities.",
        image: itSaasImg,
      },
      {
        title: "Real Estate, Construction & Property Services",
        description:
          "Developers, brokers and contractors need websites explaining project experience, services, property categories and the Toronto neighbourhoods they genuinely cover.",
        image: realEstateImg,
      },
      {
        title: "Retail, Ecommerce, Food & Consumer Brands",
        description:
          "Retail and food brands need strong product categories, useful product details, local store pages and sound ecommerce structure for discovery.",
        image: retailEcomImg,
      },
    ],
  },

  process: {
    eyebrow: "OUR SEO PROCESS",
    heading: "Build your search strategy around the people you want to reach.",
    intro:
      "We start by understanding your business, customers and competitors, then prioritise technical foundations, content improvements and authority work that fit your market.",
    steps: [
      {
        title: "Understand Your Business & Competitive Position",
        description:
          "Review your services, products, target customers and whether you compete locally in Toronto, across the GTA or nationally.",
        get: "Audience, competitor & SEO roadmap",
      },
      {
        title: "Map Search Intent to Your Website",
        description:
          "Research keywords by service, product, industry and location, reviewing competing pages to plan targeted improvements and new pages.",
        get: "Intent-mapped keyword & page plan",
      },
      {
        title: "Improve Technical SEO & Website Architecture",
        description:
          "Assess crawlability, indexation, architecture, mobile usability, page speed, Core Web Vitals, structured data and internal links to prioritise fixes.",
        get: "Accessible, technically reliable site",
      },
      {
        title: "Build Content That Demonstrates Your Expertise",
        description:
          "Strengthen service, industry, product and location pages around specific capabilities, use cases and the questions buyers ask.",
        get: "Buyer-focused service & industry pages",
      },
      {
        title: "Measure Performance & Refine the Plan",
        description:
          "Monitor organic visibility, landing-page performance, technical health and conversion actions to guide ongoing improvements and next priorities.",
        get: "Performance report & next priorities",
      },
    ],
  },

  measurement: {
    eyebrow: "SEO PERFORMANCE",
    heading: "Understand what organic search contributes to your business.",
    intro:
      "Rankings and traffic show visibility changes, but not the full picture. We track which searches bring visitors and whether those visits drive business actions.",
    metrics: [
      "Organic visibility for priority service, product and industry searches",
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
    heading: "Turn User Search Visibility Into Business Growth.",
    intro:
      "Getting discovered is only step one. Your site must also explain your offer, build trust and convert visitors—combining SEO, development and digital growth.",
    items: [
      {
        title: "Structure & Complex Offerings",
        description:
          "We organise services, products, capabilities and use cases into clear landing pages so buyers in tech, finance and healthcare can evaluate you.",
      },
      {
        title: "SEO Connected With Web Development",
        description:
          "Our development experience helps us address site architecture, page performance, mobile usability and technical implementation needed to support your SEO strategy.",
      },
      {
        title: "Careful Local & Conversion Focus",
        description:
          "We plan Toronto and GTA location pages around genuine coverage while optimising messaging, calls to action, forms and conversion tracking.",
      },
      {
        title: "Connected Digital Growth Channels",
        description:
          "SEO can work alongside Google Ads, Meta Ads, ecommerce, mobile apps, analytics and automation when your business needs broader growth support.",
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
        question: "How can SEO help my business in Toronto?",
        answer:
          "SEO helps your business appear when customers search for relevant products and services, connecting what people look for with clear website pages that help them evaluate your business.",
      },
      {
        question: "Do you provide local SEO for Toronto businesses?",
        answer:
          "Yes. Local SEO can include Google Business Profile optimisation, consistent business details, location landing pages, local content and conversion tracking tailored to your physical or service-area setup.",
      },
      {
        question: "Can you target customers across the Greater Toronto Area?",
        answer:
          "Yes. If you genuinely serve Mississauga, Brampton, Markham, Vaughan or other GTA areas, we build useful location pages for each area rather than repeating identical city templates.",
      },
      {
        question: "Do you provide SEO for technology and SaaS companies?",
        answer:
          "Yes. Technology and SaaS SEO focuses on product capabilities, integrations, use cases, industry solutions and buyer research questions, aligning content and architecture with how buyers evaluate software.",
      },
      {
        question: "Can SEO help financial, healthcare and ecommerce businesses?",
        answer:
          "Yes. We tailor strategies for financial services, clinics, life sciences and ecommerce—covering focused service or treatment pages, category architecture, product discovery and technical indexation.",
      },
      {
        question: "Can you target customers throughout Canada from Toronto?",
        answer:
          "Yes. If you sell or serve nationally, we can plan a Canadian SEO strategy with national service pages, product targeting and clear separation between local and national offerings.",
      },
      {
        question: "How long does SEO take and do you guarantee rankings?",
        answer:
          "Timelines depend on competition, site condition and required work. No responsible agency guarantees first-page rankings; we focus on technical quality, relevant content and measurable progress instead.",
      },
      {
        question: "Can you work with a Toronto business remotely?",
        answer:
          "Yes. Strategy, planning, analytics and reporting are managed remotely. Bixeltek is based in Hyderabad, India, and works with businesses targeting Canada, without representing itself as having a Toronto office.",
      },
    ],
  },

  finalCta: {
    eyebrow: "START WITH YOUR WEBSITE",
    heading: "Is your website reaching the customers searching for your services in Toronto?",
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