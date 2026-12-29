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

export const seoRiyadhData: SeoCityData = {
  city: "Riyadh",
  slug: "/saudi-arabia/riyadh/seo",

  seo: {
    title: "SEO Services in Riyadh | B2B, Local & Technical SEO | Bixeltek",
    description:
      "Make your business easier to find in Riyadh. Bixeltek delivers technical SEO, local search, content strategy and conversion-focused SEO for Saudi businesses.",
    primaryKeyword: "SEO services in Riyadh",
    secondaryKeywords: [
      "SEO company in Riyadh",
      "SEO agency in Riyadh",
      "Riyadh SEO services",
      "local SEO Riyadh",
      "technical SEO Riyadh",
      "B2B SEO Riyadh",
      "enterprise SEO Saudi Arabia",
      "Arabic SEO services",
      "Google ranking services Riyadh",
      "SEO for businesses in Saudi Arabia",
    ],
    canonical: "/saudi-arabia/riyadh/seo",
  },

  hero: {
    eyebrow: "SEO SERVICES IN RIYADH",
    h1: "Your Business Is Competing for More",
    h1Accent: "Than Attention Make It Easier to Find",
    body:
      "In Riyadh, your next customer could be comparing several providers before making a decision. If your services, expertise and value are difficult to find on Google, that consideration may go to another business. We build SEO around what your customers search for, what makes your business credible and what helps them take the next step.",
    primaryCta: "Get in Touch",
    secondaryCta: "Explore Our SEO Services",
    image: seoAnalyticsDashboardImg,
    imageLeft: localSeoAnalyticsDashboardImg,
    imageRight: localSearchDashboardImg,
  },

  challenges: {
    eyebrow: "THE SEARCH CHALLENGE",
    heading: "Being established in Riyadh does not automatically make your business visible online.",
    intro:
      "When buyers search independently, your website must explain what you do, show why you are credible and make the next step clear.",
    items: [
      {
        title: "Your services are described too broadly",
        description:
          "Broad service descriptions miss what buyers actually search for. Dedicated pages give specific capabilities and solutions a place to rank.",
      },
      {
        title: "Your competitors appear before you",
        description:
          "Targeting only a few broad terms leaves valuable service, location and industry searches to competing Riyadh providers.",
      },
      {
        title: "Your website does not build enough confidence",
        description:
          "Corporate buyers want to see your experience, delivery approach and expertise before starting a conversation.",
      },
      {
        title: "Your pages attract visits but not serious enquiries",
        description:
          "Traffic means little if visitors cannot understand your offer, compare services or find a clear enquiry route.",
      },
      {
        title: "Your website structure limits your growth",
        description:
          "Weak internal links, duplicate pages and unclear hierarchy make new services, industries and locations harder to crawl.",
      },
      {
        title: "Your Arabic and English search presence is disconnected",
        description:
          "Translated pages aren't enough. Arabic and English search intent, terminology and page structure must work together.",
      },
    ],
  },

  services: {
    eyebrow: "OUR SEO SERVICES",
    heading: "Build search visibility around the way your business wins customers.",
    intro:
      "Riyadh businesses have different buying journeys. We select and combine core SEO services around your business model rather than applying one checklist.",
    items: [
      {
        title: "SEO Audit & Strategy",
        description:
          "Assess technical health, competitors, keyword opportunities and conversion tracking to build a practical SEO roadmap for B2B and consumer search.",
      },
      {
        title: "Technical SEO",
        description:
          "Improve crawlability, indexation, site architecture, internal linking, Core Web Vitals, structured data and multilingual technical foundations.",
      },
      {
        title: "On-Page SEO",
        description:
          "Strengthen page titles, headings, metadata, content structure and internal links so key service and B2B pages communicate clearly.",
      },
      {
        title: "Content Strategy & Bilingual SEO",
        description:
          "Plan service, industry and supporting pages around buyer questions, accounting for Arabic and English search intent and terminology.",
      },
      {
        title: "Local SEO",
        description:
          "Improve location-based visibility through Google Business Profile optimisation, local landing pages, consistent business details and interaction tracking.",
      },
      {
        title: "Authority & Off-Page SEO",
        description:
          "Strengthen credibility through relevant industry references, digital PR opportunities and quality links focused on relevance and trust.",
      },
    ],
  },

  localMarket: {
    eyebrow: "UNDERSTANDING RIYADH",
    heading: "Different Businesses Need Different Search Strategies",
    intro:
      "Riyadh brings together corporate headquarters, technology firms, construction businesses and retailers. Your SEO strategy should reflect how your customers search and decide.",
    items: [
      {
        title: "Corporate, Financial & Professional Services",
        description:
          "Communicate consulting, financial, legal and compliance expertise through clear service architecture and credible supporting content for corporate buyers.",
        image: localServicesImg,
      },
      {
        title: "Technology, Software & IT Services",
        description:
          "Build focused pages around platforms, integrations, business problems and implementation capabilities for buyers comparing technology providers.",
        image: itSaasImg,
      },
      {
        title: "Construction, Engineering & Real Estate",
        description:
          "Distinguish project capabilities, service areas and property categories for contractors, engineering consultants, developers and brokers.",
        image: realEstateImg,
      },
      {
        title: "Healthcare, Dental & Specialist Clinics",
        description:
          "Help patients discover treatments, specialists and clinics through useful treatment details, local pages and accessible appointment routes.",
        image: healthcareImg,
      },
      {
        title: "Retail, Ecommerce & Consumer Brands",
        description:
          "Improve non-branded discovery through organised product categories, useful product information, location details and sound ecommerce structure.",
        image: retailEcomImg,
      },
      {
        title: "Education, Training & Business Development",
        description:
          "Make programmes, qualifications and courses easier to evaluate with clear curriculum pages and straightforward enquiry paths.",
        image: educationImg,
      },
    ],
  },

  process: {
    eyebrow: "OUR SEO PROCESS",
    heading: "A search strategy built around your market, website and business goals.",
    intro:
      "First, we understand what you offer and how buyers search. Then we prioritise technical, content and authority work that improves visibility.",
    steps: [
      {
        title: "Understand Your Business & Buyers",
        description:
          "Review your services, target customers, website and commercial priorities to understand what B2B or consumer buyers actively compare.",
        get: "Audience, competitor & SEO audit",
      },
      {
        title: "Map Search Intent to the Right Pages",
        description:
          "Research keywords by intent, service, industry and location, identifying which existing pages to improve and where new pages are needed.",
        get: "Intent-mapped keyword & page plan",
      },
      {
        title: "Fix the Technical Foundation",
        description:
          "Examine indexation, crawl paths, architecture, mobile performance, Core Web Vitals, structured data and internal links by business impact.",
        get: "Clean indexation & technical reliability",
      },
      {
        title: "Improve Content & Business Credibility",
        description:
          "Strengthen service and industry pages, planning Arabic and English structures around language-specific search intent rather than direct translation.",
        get: "Clearer, buyer-focused multilingual pages",
      },
      {
        title: "Measure, Learn & Improve",
        description:
          "Monitor search visibility, landing-page behaviour, technical health and conversions so real data guides your next round of improvements.",
        get: "Performance review & priority plan",
      },
    ],
  },

  measurement: {
    eyebrow: "SEO PERFORMANCE",
    heading: "Measure whether search visibility is creating better business opportunities.",
    intro:
      "Rankings and traffic are useful indicators, not the complete picture. We track how people find you and whether they take meaningful action.",
    metrics: [
      "Organic visibility for priority service, industry and location searches",
      "Search impressions, clicks and click-through rates from Google Search Console",
      "Growth and performance of important organic landing pages",
      "Indexation and technical health of service, product and location pages",
      "Qualified enquiries, calls and tracked conversion actions",
      "Performance of Arabic and English search experiences, where applicable",
    ],
    note:
      "SEO results depend on your starting position, competition, website condition, industry and implementation. We use performance data to guide improvements and do not promise fixed rankings or guaranteed lead volumes.",
  },

  whyBixeltek: {
    eyebrow: "WHY BIXELTEK",
    heading: "SEO works better when your website, content and conversion journey work together.",
    intro:
      "Getting found is only part of the job. We connect SEO with website development, content and conversion tracking to support enquiries.",
    items: [
      {
        title: "Development-Aware SEO",
        description:
          "Our web development experience helps us address architecture, page experience, performance and technical implementation alongside your SEO plan.",
      },
      {
        title: "Beyond Individual Keywords",
        description:
          "We organise services, industries and regional pages around genuine location and buyer intent rather than repetitive, low-value pages.",
      },
      {
        title: "Focused on the Enquiry Journey",
        description:
          "We review messaging, calls to action, forms and contact routes so visitors can understand your offering and enquire easily.",
      },
      {
        title: "Connected Measurement & Digital Capabilities",
        description:
          "Search Console, analytics and conversion tracking connect SEO to website performance alongside ecommerce, paid media and automation when needed.",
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
        question: "How can SEO help my business in Riyadh?",
        answer:
          "SEO helps your business appear when buyers search for relevant services or products, improving visibility and qualified enquiry opportunities based on your industry and audience.",
      },
      {
        question: "Do you provide SEO for B2B, corporate and multi-service websites?",
        answer:
          "Yes. We structure complex service, capability and industry pages alongside technical SEO, crawlability and internal linking around the information business buyers compare.",
      },
      {
        question: "Do you offer Arabic and English SEO for Riyadh businesses?",
        answer:
          "Yes. We plan Arabic and English strategies around language-specific search intent, site structure and technical targeting, with content production scope agreed per project.",
      },
      {
        question: "Can you target customers in specific Riyadh districts?",
        answer:
          "Yes, where you genuinely serve those districts. We plan Google Business Profile optimisation and local pages with meaningful information rather than repetitive district copy.",
      },
      {
        question: "How long does SEO take to show results in Riyadh?",
        answer:
          "SEO is gradual and depends on your site's condition, competition and authority. Technical fixes come earlier, while broader visibility requires sustained work.",
      },
      {
        question: "Can SEO help generate enquiries instead of just website traffic?",
        answer:
          "Yes. We connect relevant search intent with useful landing pages, clear conversion paths and analytics tracking to evaluate enquiries beyond traffic alone.",
      },
      {
        question: "Do you guarantee first-page Google rankings?",
        answer:
          "No responsible SEO provider can guarantee a specific Google ranking. We focus on technical improvements, relevant content, authority and measurable progress.",
      },
      {
        question: "Can you work with a business based in Riyadh if your agency is elsewhere?",
        answer:
          "Yes. Bixeltek is based in Hyderabad, India, and delivers SEO remotely via website access, analytics and regular reporting. We do not claim a Riyadh office.",
      },
    ],
  },

  finalCta: {
    eyebrow: "START WITH YOUR WEBSITE",
    heading: "Is your website helping the right customers find your business in Riyadh?",
    body:
      "Let's look at your current search visibility, the pages competing for your most important services and the improvements that could make your website more effective. Start with an SEO audit built around your business goals.",
    cta: "Get My Free SEO Audit",
    href: "/contact",
    sectionSubtitle: "Find the gaps. Understand the opportunities. Plan your next steps.",
    supportingCopy:
      "No ranking promises or generic checklists. Just a clearer view of what your website needs to compete in search.",
  },
};