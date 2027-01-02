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

export const seoAlKhobarData: SeoCityData = {
  city: "Al Khobar",
  slug: "/saudi-arabia/al-khobar/seo",

  seo: {
    title: "SEO Services in Al Khobar | Local, B2B & Technical SEO | Bixeltek",
    description:
      "Reach more customers searching in Al Khobar. Bixeltek provides technical SEO, local SEO, content strategy and conversion-focused search optimisation for Saudi businesses.",
    primaryKeyword: "SEO services in Al Khobar",
    secondaryKeywords: [
      "SEO company in Al Khobar",
      "SEO agency in Al Khobar",
      "Al Khobar SEO services",
      "local SEO Al Khobar",
      "technical SEO Al Khobar",
      "B2B SEO Al Khobar",
      "Google ranking services Al Khobar",
      "Arabic SEO services",
      "SEO for businesses in Eastern Province",
      "digital marketing agency Al Khobar",
    ],
    canonical: "/saudi-arabia/al-khobar/seo",
  },

  hero: {
    eyebrow: "SEO SERVICES IN AL KHOBAR",
    h1: "Your Next Customer Could Be Looking",
    h1Accent: "Across the Gulf. Can They Find You?",
    body:
      "Al Khobar connects businesses, residents and visitors across the Eastern Province and beyond. Whether you serve local customers, corporate clients or people travelling between Saudi Arabia and Bahrain, your website needs to appear for the searches that matter. We build SEO strategies that make your services easier to discover and your business easier to evaluate.",
    primaryCta: "Get in Touch",
    secondaryCta: "Explore Our SEO Services",
    image: seoAnalyticsDashboardImg,
    imageLeft: localSeoAnalyticsDashboardImg,
    imageRight: localSearchDashboardImg,
  },

  challenges: {
    eyebrow: "THE SEARCH CHALLENGE",
    heading: "A strong local reputation needs a website that can reach beyond word of mouth.",
    intro:
      "Al Khobar businesses serve local residents, the wider Eastern Province and neighbouring markets. Online research happens before contact, so your website must clearly explain your offer.",
    items: [
      {
        title: "Your business depends too heavily on referrals",
        description:
          "Referrals help, but people also search Google for Al Khobar providers. Your pages need to explain your offer clearly.",
      },
      {
        title: "Your services are difficult to distinguish",
        description:
          "Grouping everything under broad headings confuses visitors. Dedicated service pages help buyers compare and help search engines rank you.",
      },
      {
        title: "You are not reaching customers beyond your immediate area",
        description:
          "Businesses serving the Eastern Province or neighbouring markets need location pages reflecting their real coverage, not one keyword.",
      },
      {
        title: "Your website does not answer the questions customers ask before choosing",
        description:
          "Buyers compare experience, specialisation and availability. Leaving key questions unanswered sends visitors elsewhere.",
      },
      {
        title: "Your local search presence is incomplete",
        description:
          "Missing location details, weak local pages and inconsistent business profiles make it harder for customers to find and trust you.",
      },
      {
        title: "Your Arabic and English audiences need relevant content",
        description:
          "Direct translations miss how each audience searches. Language strategy must align terminology, intent and page structure.",
      },
    ],
  },

  services: {
    eyebrow: "OUR SEO SERVICES",
    heading: "Get found by the people looking for what your business actually offers.",
    intro:
      "A clinic, hotel, property business and professional firm compete for different searches. We combine core SEO activities around your services, audience and growth priorities.",
    items: [
      {
        title: "SEO Audit & Strategy",
        description:
          "Review technical health, keyword opportunities, competitors and existing content to build a prioritised SEO roadmap aligned with your commercial objectives.",
      },
      {
        title: "Technical SEO",
        description:
          "Improve crawlability, indexation, site architecture, internal linking, page speed, Core Web Vitals and structured data so important pages are discovered.",
      },
      {
        title: "On-Page SEO",
        description:
          "Optimise titles, headings, metadata, content structure and internal links so service pages match relevant searches and visitors understand your offering.",
      },
      {
        title: "Content, Arabic & English SEO",
        description:
          "Plan service, industry and bilingual Arabic and English pages around real search intent and customer questions rather than publishing filler content.",
      },
      {
        title: "Local & Regional SEO",
        description:
          "Strengthen Google Business Profile signals, local landing pages, business information consistency and conversion tracking across Al Khobar and the Eastern Province.",
      },
      {
        title: "Authority & Analytics",
        description:
          "Build credible industry references and quality links while connecting Search Console and analytics data to calls, enquiries and conversions.",
      },
    ],
  },

  localMarket: {
    eyebrow: "UNDERSTANDING AL KHOBAR",
    heading: "Different Businesses Need Different Search Strategies",
    intro:
      "Al Khobar's economy spans retail, hospitality, healthcare, property, professional services and Eastern Province industry. Your SEO strategy should reflect the market your business genuinely serves.",
    items: [
      {
        title: "Retail, Shopping & Consumer Businesses",
        description:
          "Strong category pages, useful product information and accurate local business details help shoppers discover your stores and products before visiting.",
        image: retailEcomImg,
      },
      {
        title: "Hospitality, Restaurants & Tourism",
        description:
          "Corniche hotels, restaurants and waterfront venues need discoverable pages for accommodation, dining and experiences with clear information for visitors.",
        image: localServicesImg,
      },
      {
        title: "Healthcare, Dental & Specialist Clinics",
        description:
          "Healthcare websites need clear treatment details, specialist profiles, accessible contact routes and local pages helping patients understand their options.",
        image: healthcareImg,
      },
      {
        title: "Real Estate, Property & Construction",
        description:
          "Developers, brokers and contractors need focused pages explaining available services, property types, project experience and the areas they genuinely serve.",
        image: realEstateImg,
      },
      {
        title: "Professional, Financial & Business Services",
        description:
          "Consultancies, financial firms and corporate advisors need pages communicating specialisations, client needs, service scope and clear reasons to start a conversation.",
        image: localServicesImg,
      },
      {
        title: "Technology, Engineering & Industrial Support",
        description:
          "Technology providers, engineering consultants and industrial suppliers near Eastern Province energy hubs can reach buyers through focused capability pages.",
        image: itSaasImg,
      },
    ],
  },

  process: {
    eyebrow: "OUR SEO PROCESS",
    heading: "Understand your customers first. Then build the search strategy around them.",
    intro:
      "We start with your business and audience—whether local consumers, corporate buyers or Bahrain visitors—and connect keyword research, technical fixes and content to their journeys.",
    steps: [
      {
        title: "Understand Your Market & Service Coverage",
        description:
          "Review your business model, services, target customers and genuine coverage across Al Khobar, the Eastern Province or neighbouring markets.",
        get: "Audience, priority & coverage plan",
      },
      {
        title: "Research How Your Customers Search",
        description:
          "Identify relevant keywords grouped by service, location, language and intent to decide which pages need improvement or creation.",
        get: "Intent-mapped search & content plan",
      },
      {
        title: "Strengthen Your Website's Foundations",
        description:
          "Assess crawlability, indexation, site architecture, page speed, mobile experience, structured data and internal links to prioritise technical fixes.",
        get: "Clean indexation & technical foundation",
      },
      {
        title: "Build Relevant Local & Service Content",
        description:
          "Improve service pages and plan distinct local, Arabic or English pages where justified, avoiding duplicate city-name templates.",
        get: "Service, local & bilingual pages",
      },
      {
        title: "Measure Enquiries & Refine the Strategy",
        description:
          "Monitor organic visibility, landing-page performance, local activity and conversion actions to guide ongoing improvements and next priorities.",
        get: "Performance report & next actions",
      },
    ],
  },

  measurement: {
    eyebrow: "SEO PERFORMANCE",
    heading: "Know which searches bring the right people to your business.",
    intro:
      "More visits don't automatically mean more business. We track how customers discover your site, which services attract searches and whether visitors take action.",
    metrics: [
      "Organic visibility for priority service, product and location searches",
      "Search impressions, clicks and click-through rates from Google Search Console",
      "Performance of key service, category and location landing pages",
      "Indexation and technical health of important website pages",
      "Qualified enquiries, phone calls and tracked conversion actions",
      "Local search interactions and Google Business Profile performance",
    ],
    note:
      "SEO performance depends on competition, your starting position, website condition, content quality and implementation. We use measurable progress to guide the work and do not promise fixed rankings or guaranteed enquiry volumes.",
  },

  whyBixeltek: {
    eyebrow: "WHY BIXELTEK",
    heading: "Make your search visibility work harder for your business.",
    intro:
      "Getting discovered is only half the work. We combine SEO, web development and growth capabilities so your site explains your services and converts visitors.",
    items: [
      {
        title: "Complete Customer Journey & Structure",
        description:
          "We organise service, industry and location pages around genuine search intent so visitors can compare offerings and submit enquiries easily.",
      },
      {
        title: "SEO Connected With Web Development",
        description:
          "Our development experience helps us address site architecture, page speed, mobile usability and technical implementation supporting your SEO strategy.",
      },
      {
        title: "Local, Regional & Bilingual Strategy",
        description:
          "We plan Al Khobar, Dammam and Dhahran targeting around real coverage, with distinct content for Arabic, English, consumer and corporate audiences.",
      },
      {
        title: "Connected Growth & Measurable Actions",
        description:
          "SEO works alongside Google Ads, Meta Ads, ecommerce, analytics and automation when your business needs broader digital growth support.",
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
        question: "How can SEO help my business in Al Khobar?",
        answer:
          "SEO helps your business appear when customers search for relevant products and services, connecting what people look for with clear website pages that help them evaluate your business.",
      },
      {
        question: "Can you target customers in Al Khobar, Dammam and Dhahran?",
        answer:
          "Yes. We plan regional SEO strategies when your business genuinely serves those areas, using website structure and useful location content rather than duplicating pages with different city names.",
      },
      {
        question: "Can SEO help my business reach customers in Bahrain?",
        answer:
          "It can if you serve Bahrain and search demand exists. We assess audience, language and targeting requirements separately rather than assuming Bahrain rankings follow automatically from Al Khobar.",
      },
      {
        question: "Do you provide local SEO for Al Khobar businesses?",
        answer:
          "Yes. Local SEO can include Google Business Profile optimisation, consistent business details, location landing pages, local content and conversion tracking tailored to your physical or service-area setup.",
      },
      {
        question: "Can you provide Arabic and English SEO?",
        answer:
          "Yes. We plan Arabic and English strategies around each audience's search behaviour, covering language-specific keywords, page organisation, internal links and technical language targeting within your confirmed project scope.",
      },
      {
        question: "How long does SEO take to show results?",
        answer:
          "Timelines depend on your website's current condition, competition, authority and required work. Technical fixes can be implemented earlier, while sustainable organic visibility requires consistent optimisation and measurement.",
      },
      {
        question: "Do you guarantee first-page Google rankings?",
        answer:
          "No. Rankings depend on competition, search intent, Google's systems and factors outside an agency's control. We focus on technical quality, relevant content and measurable progress rather than fixed positions.",
      },
      {
        question: "Can you work with an Al Khobar business remotely?",
        answer:
          "Yes. Strategy, planning, analytics and reporting are managed remotely. Bixeltek is based in Hyderabad, India, and works with businesses targeting markets beyond its home location, without an Al Khobar office.",
      },
    ],
  },

  finalCta: {
    eyebrow: "START WITH YOUR WEBSITE",
    heading: "Can the right customers find your business when they search in Al Khobar?",
    body:
      "Let's review your website, understand which services and locations you want to compete for, and identify the gaps affecting your search visibility. Start with an SEO audit focused on your business and the customers you want to reach.",
    cta: "Get My Free SEO Audit",
    href: "/contact",
    sectionSubtitle:
      "Understand your search visibility. Find the gaps. Plan the next steps.",
    supportingCopy:
      "A practical review of your website, search opportunities and conversion journey. No guaranteed rankings or generic SEO checklist.",
  },
};