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

export const seoMississaugaData: SeoCityData = {
  city: "Mississauga",
  slug: "/canada/mississauga/seo",

  seo: {
    title: "SEO Services in Mississauga | B2B, Local & Technical SEO | Bixeltek",
    description:
      "Improve your visibility in Mississauga with technical SEO, local search, B2B content strategy and conversion-focused SEO services from Bixeltek.",
    primaryKeyword: "SEO services in Mississauga",
    secondaryKeywords: [
      "SEO company in Mississauga",
      "SEO agency in Mississauga",
      "Mississauga SEO services",
      "local SEO Mississauga",
      "technical SEO Mississauga",
      "B2B SEO Mississauga",
      "industrial SEO Mississauga",
      "ecommerce SEO Mississauga",
      "SEO for manufacturers in Mississauga",
      "digital marketing agency Mississauga",
    ],
    canonical: "/canada/mississauga/seo",
  },

  hero: {
    eyebrow: "SEO SERVICES IN MISSISSAUGA",
    h1: "Your Business Has More to Offer",
    h1Accent: "Make Sure the Right Customers Can Find It.",
    body:
      "Mississauga businesses work across manufacturing, logistics, technology, life sciences, financial services and consumer markets. Whether you sell specialised products, provide business services or serve customers locally, your website needs to explain what you do and appear when people search for it. We build SEO strategies that connect your capabilities with relevant searches and meaningful business enquiries.",
    primaryCta: "Get in Touch",
    secondaryCta: "Explore Our SEO Services",
    image: seoAnalyticsDashboardImg,
    imageLeft: localSeoAnalyticsDashboardImg,
    imageRight: localSearchDashboardImg,
  },

  challenges: {
    eyebrow: "THE SEARCH CHALLENGE",
    heading: "Your capabilities may be stronger than your website makes them look.",
    intro:
      "Mississauga manufacturers, logistics providers, corporate offices and local businesses serve buyers who evaluate capabilities online. Broad descriptions or generic pages leave key services undiscovered.",
    items: [
      {
        title: "Your website does not explain your full capabilities",
        description:
          "Grouping processes, freight types or industry solutions under one broad page hides specialist capabilities from buyers searching for them.",
      },
      {
        title: "Your products and services are difficult to discover",
        description:
          "Limited product details, unclear categories and weak internal links keep equipment and specialist services invisible to researching buyers.",
      },
      {
        title: "Your website attracts the wrong kind of enquiries",
        description:
          "Without clear service scope, industry fit and capabilities on your pages, visitors enquire for work that doesn't match your business.",
      },
      {
        title: "Your business is difficult to find beyond referrals",
        description:
          "New buyers research suppliers independently. Your website should help them discover your expertise and assess capability fit.",
      },
      {
        title: "Your local and regional search presence is unclear",
        description:
          "Whether serving Mississauga, the GTA or national buyers, your site must show real coverage without repetitive city pages.",
      },
      {
        title: "Your website does not support a longer buying journey",
        description:
          "Corporate buyers review specifications, certifications and industries served before requesting quotes. Short generic pages leave key questions unanswered.",
      },
    ],
  },

  services: {
    eyebrow: "OUR SEO SERVICES",
    heading: "Make every important service, product and capability easier to find.",
    intro:
      "Manufacturers, logistics providers, corporate firms and retailers need different SEO priorities. We combine technical fixes, content planning and search optimisation around your business.",
    items: [
      {
        title: "SEO Audit & Strategy",
        description:
          "Review technical health, keyword opportunities, competitor pages and existing content to build a prioritised SEO roadmap aligned with your business goals.",
      },
      {
        title: "Technical SEO",
        description:
          "Improve crawlability, indexation, website architecture, internal linking, page speed, Core Web Vitals and structured data so service and product pages are discovered.",
      },
      {
        title: "B2B, Industrial & Product SEO",
        description:
          "Build visibility around manufacturing processes, components, equipment and product categories so procurement teams, engineers and buyers can evaluate your capabilities.",
      },
      {
        title: "On-Page & Content SEO",
        description:
          "Optimise titles, headings, metadata, internal links and industry or service pages around buyer questions and real search intent.",
      },
      {
        title: "Local & Ecommerce SEO",
        description:
          "Strengthen Google Business Profile signals, local landing pages, category architecture and technical ecommerce foundations for local and online buyers.",
      },
      {
        title: "Authority & Conversion Tracking",
        description:
          "Build credible industry references and quality links while connecting Search Console and analytics data to quotation requests, enquiries and conversions.",
      },
    ],
  },

  localMarket: {
    eyebrow: "UNDERSTANDING MISSISSAUGA",
    heading: "Different Businesses Need Different Search Strategies",
    intro:
      "Mississauga has distinct employment areas and clusters across manufacturing, aerospace, life sciences, technology, finance and logistics. Your SEO strategy should reflect your specific capabilities.",
    items: [
      {
        title: "Advanced Manufacturing, Aerospace & Automotive",
        description:
          "Manufacturers and industrial suppliers need focused pages explaining production capabilities, components, processes, certifications and industries served so buyers can find them.",
        image: itSaasImg,
      },
      {
        title: "Smart Logistics, Transportation & Warehousing",
        description:
          "Near Toronto Pearson and major employment corridors, freight, warehousing and supply-chain firms need focused pages for services, facilities, cargo capabilities and coverage.",
        image: localServicesImg,
      },
      {
        title: "Life Sciences, Pharmaceuticals & Healthcare",
        description:
          "Pharmaceutical, biotech and research firms need pages explaining technologies and capabilities, while clinics need clear treatment, specialist and local patient content.",
        image: healthcareImg,
      },
      {
        title: "Technology, Software & Financial Services",
        description:
          "Tech providers and financial firms across Mississauga's business centres need pages explaining software solutions, integrations, expertise and business outcomes.",
        image: itSaasImg,
      },
      {
        title: "Corporate, Consulting & Professional Services",
        description:
          "Consultancies and scientific or technical firms can improve visibility through focused service pages, industry content and clear explanations of expertise.",
        image: localServicesImg,
      },
      {
        title: "Retail, Ecommerce & Local Businesses",
        description:
          "Retailers, restaurants and local services across Mississauga corridors need useful service pages, accurate business details, product categories and local search optimisation.",
        image: retailEcomImg,
      },
    ],
  },

  process: {
    eyebrow: "OUR SEO PROCESS",
    heading: "Turn your business capabilities into a search strategy customers can understand.",
    intro:
      "We start by understanding what you deliver and who needs it, then map searches to pages, strengthen technical foundations and build buyer-focused content.",
    steps: [
      {
        title: "Understand Your Business & Capabilities",
        description:
          "Review your services, products, industries served and technical capabilities—identifying what B2B buyers need before requesting a quotation.",
        get: "Offerings, audience & capability brief",
      },
      {
        title: "Research Buyer Searches & Competitors",
        description:
          "Research keywords by product, service, industry and location, reviewing competitors to spot gaps between buyer searches and your website.",
        get: "Intent-mapped search & content plan",
      },
      {
        title: "Strengthen Technical SEO & Website Structure",
        description:
          "Assess crawlability, indexation, hierarchy, internal links, mobile speed, Core Web Vitals and structured data—prioritising large product and service architectures.",
        get: "Accessible, technically reliable site",
      },
      {
        title: "Build Pages Around Products, Services & Industries",
        description:
          "Improve existing pages and plan content for product categories, technical capabilities, industry services and justified local pages.",
        get: "Capability, product & industry pages",
      },
      {
        title: "Measure Search Performance & Improve",
        description:
          "Monitor organic visibility, key landing pages, indexation and conversion activity to see whether visits generate relevant enquiries or quote requests.",
        get: "Performance report & next priorities",
      },
    ],
  },

  measurement: {
    eyebrow: "SEO PERFORMANCE",
    heading: "Measure whether search is bringing the right buyers to your business.",
    intro:
      "For Mississauga businesses, visit value depends on buyer intent. We track which searches bring visitors, which pages they reach and resulting business actions.",
    metrics: [
      "Organic visibility for priority product, service and industry searches",
      "Search impressions, clicks and click-through rates from Google Search Console",
      "Performance of product, category, capability and service landing pages",
      "Indexation and technical health of important website pages",
      "Qualified enquiries, quotation requests and tracked conversion actions",
      "Local search interactions and Google Business Profile performance",
    ],
    note:
      "SEO performance depends on competition, your starting position, website condition, content quality and implementation. We use measurable progress to guide improvements and do not promise fixed rankings or guaranteed enquiry volumes.",
  },

  whyBixeltek: {
    eyebrow: "WHY BIXELTEK",
    heading: "Your website should make your business easier to discover and easier to evaluate.",
    intro:
      "A business website should explain what you deliver, who you serve and why buyers should contact you—combining SEO, development and digital growth.",
    items: [
      {
        title: "Focused Structure & Buyer Evaluation",
        description:
          "We organise products, specifications, processes and industries served into focused pages so B2B and industrial buyers can evaluate you before enquiring.",
      },
      {
        title: "SEO Connected With Web Development",
        description:
          "Our development experience helps us address site architecture, product and service page organisation, mobile usability and technical SEO implementation.",
      },
      {
        title: "Genuine Opportunities Over Filler Pages",
        description:
          "We build separate service, product or location pages only where distinct customer intent exists, avoiding repetitive pages that add little value.",
      },
      {
        title: "Enquiries & Connected Growth Channels",
        description:
          "We align messaging, quote forms and conversion tracking while connecting SEO with ecommerce, web development, paid ads, analytics and automation.",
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
        question: "How can SEO help my business in Mississauga?",
        answer:
          "SEO helps your business appear when buyers search for local services, B2B capabilities, industrial processes or product categories across Mississauga, the GTA and Canada.",
      },
      {
        question: "Do you provide SEO for manufacturers and logistics companies?",
        answer:
          "Yes. Manufacturing and logistics SEO focuses on products, components, production processes, certifications, freight, warehousing and service coverage so procurement teams and buyers can evaluate you.",
      },
      {
        question: "Can you improve SEO for large product catalogues?",
        answer:
          "Yes. Larger catalogues often need work across category structure, product information, internal linking, crawlability and indexation so search engines and customers discover important pages.",
      },
      {
        question: "Can you target customers across Mississauga and the GTA?",
        answer:
          "Yes. If you genuinely serve the Greater Toronto Area, we plan regional SEO that distinguishes Mississauga from neighbouring cities wherever separate location pages are justified.",
      },
      {
        question: "Do you offer local SEO for Mississauga businesses?",
        answer:
          "Yes. Local SEO can include Google Business Profile optimisation, consistent business details, location landing pages, local content and conversion tracking tailored to your physical or service-area setup.",
      },
      {
        question: "Can SEO help my company reach customers across Canada?",
        answer:
          "Yes. If you sell or serve nationally, we can plan a Canadian SEO strategy with national service pages, product targeting and clear separation between local and national offerings.",
      },
      {
        question: "How long does SEO take and do you guarantee rankings?",
        answer:
          "Timelines depend on competition, site condition and required work. No responsible agency guarantees first-page rankings; we focus on technical quality, relevant content and measurable progress instead.",
      },
      {
        question: "Can you work with a Mississauga business remotely?",
        answer:
          "Yes. Strategy, planning, analytics and reporting are managed remotely. Bixeltek is based in Hyderabad, India, and works with businesses targeting Canada, without representing itself as having a Mississauga office.",
      },
    ],
  },

  finalCta: {
    eyebrow: "START WITH YOUR WEBSITE",
    heading: "Can the right customers find your products and capabilities in Mississauga?",
    body:
      "Let's review your website, understand which services and products you want to be discovered for, and identify the gaps affecting your search visibility. Start with an SEO audit focused on your business and the buyers you want to reach.",
    cta: "Get My Free SEO Audit",
    href: "/contact",
    sectionSubtitle:
      "Understand your search visibility. Find the gaps. Plan your next steps.",
    supportingCopy:
      "A practical review of your website, search opportunities and conversion journey. No guaranteed rankings or generic SEO checklist.",
  },
};