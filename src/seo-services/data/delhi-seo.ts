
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

export const seoDelhiData: SeoCityData = {
  city: "Delhi",
  slug: "/india/delhi/seo",

  seo: {
    title: "SEO Services in Delhi | Technical & Organic Growth | Bixeltek",
    description:
      "Looking for SEO services in Delhi? We improve your technical SEO, content strategy and local search visibility to help you reach the right customers and generate relevant enquiries.",
    primaryKeyword: "SEO services in Delhi",
    secondaryKeywords: [
      "SEO agency in Delhi",
      "SEO company in Delhi",
      "SEO consultant in Delhi",
      "technical SEO services in Delhi",
      "local SEO services in Delhi",
      "organic SEO services Delhi",
      "ecommerce SEO agency Delhi",
      "B2B SEO services Delhi",
    ],
    canonical: "https://bixeltek.com/india/delhi/seo",
  },

  hero: {
    eyebrow: "SEARCH ENGINE OPTIMIZATION · DELHI",
    h1: "Your Next Customer Already",
    h1Accent: "Searching Can They Find You?",
    body:
      "Your next customer could be comparing professional firms, researching a business solution, looking for a specialist or searching for a product you sell. If your website does not appear when they are ready to make a decision, your competitors get the opportunity instead. We combine technical SEO, useful content and website optimisation to help the right people discover your business and take the next step.",
    primaryCta: "Get in Touch",
    secondaryCta: "Explore Our SEO Approach",
    image: seoAnalyticsDashboardImg,
    imageLeft: localSeoAnalyticsDashboardImg,
    imageRight: localSearchDashboardImg,
  },

  challenges: {
    eyebrow: "THE SEARCH VISIBILITY GAP",
    heading: "Your Reputation Matters. But Can Customers Find You Online?",
    intro:
      "Being established in Delhi does not automatically make you visible in search. We identify where your website falls short and which search opportunities deserve attention.",
    items: [
      {
        title: "Your Competitors Are Getting Found Before You",
        description:
          "Established competitors often have years of content and backlinks. We analyse where they win attention and identify realistic opportunities to compete.",
      },
      {
        title: "Customers Cannot Find Your Specific Services",
        description:
          "Grouping all services onto a few general pages misses specific searches. We organise your site around your actual solutions and customer needs.",
      },
      {
        title: "Potential B2B Buyers Cannot Evaluate Your Capabilities",
        description:
          "Decision-makers research providers before making contact. We build pages that clearly explain your expertise, processes, industry experience and delivery capabilities.",
      },
      {
        title: "Your Local Search Presence Does Not Reflect Where You Work",
        description:
          "Your website and business details should reflect where you operate. We strengthen local relevance so customers in the areas you serve find you.",
      },
      {
        title: "Your Products and Categories Are Missing Search Opportunities",
        description:
          "Weak category structures, duplicate descriptions and indexation issues hide products. We improve ecommerce structure and product details for searchers.",
      },
      {
        title: "Visitors Reach Your Website but Do Not Enquire",
        description:
          "Visitors leave if your offer or next step is unclear. We align landing-page clarity and conversion paths with organic search traffic.",
      },
    ],
  },

  services: {
    eyebrow: "WHAT YOUR SEO NEEDS",
    heading: "Build Search Visibility Around the Way Your Customers Buy",
    intro:
      "Professional firms, retailers and tech companies each need a different route to organic growth. We combine technical, content and authority work to reach your audience.",
    items: [
      {
        title: "SEO Strategy & Keyword Research",
        description:
          "We study how customers search, analyse competitors and map keyword priorities to the right pages to avoid overlap and support business goals.",
      },
      {
        title: "Technical SEO",
        description:
          "We resolve structural barriers across site architecture, JavaScript rendering, Core Web Vitals, redirects, canonical tags, XML sitemaps and structured data.",
      },
      {
        title: "On-Page SEO",
        description:
          "We improve page titles, headings, content relevance, internal linking and page structure so search engines and visitors quickly understand each page.",
      },
      {
        title: "Content Strategy & SEO",
        description:
          "We build service pages, industry pages and supporting resources around buyer questions, explaining B2B capabilities, processes and specialisations clearly.",
      },
      {
        title: "Local SEO",
        description:
          "We improve local discovery through Google Business Profile optimisation, accurate business details, location-specific pages, local relevance and review signals.",
      },
      {
        title: "Authority & Off-Page SEO",
        description:
          "We strengthen credibility through relevant link opportunities, industry publications and legitimate business mentions rather than collecting unrelated backlinks.",
      },
    ],
  },

  localMarket: {
    eyebrow: "SEO ACROSS DELHI'S BUSINESS LANDSCAPE",
    heading: "Different Businesses Need Different Search Strategies",
    intro:
      "Whether you offer professional services, sell products or provide healthcare, we shape your SEO strategy around your industry, audience and buying decisions.",
    items: [
      {
        title: "Professional & Financial Services",
        description:
          "For consultancies, CA firms, legal practices and financial companies, we build visibility around specialised services and the questions clients ask before choosing.",
        image: localServicesImg,
      },
      {
        title: "IT, Technology & B2B Companies",
        description:
          "We organise service pages around what you do, the industries you serve and problems you solve so B2B decision-makers can evaluate your offering.",
        image: itSaasImg,
      },
      {
        title: "Retail, Wholesale & Ecommerce",
        description:
          "We improve website structure, product discovery, location relevance and commercial pages to connect physical stores, distributors and online brands with active buyers.",
        image: retailEcomImg,
      },
      {
        title: "Healthcare & Specialist Clinics",
        description:
          "We strengthen treatment pages, practitioner information and local search signals so prospective patients can evaluate clinics and services before booking.",
        image: healthcareImg,
      },
      {
        title: "Education & Professional Training",
        description:
          "We organise course and programme pages around searches on admissions, qualifications and career outcomes so students and families can evaluate options.",
        image: educationImg,
      },
      {
        title: "Real Estate & Property Businesses",
        description:
          "We structure project pages, property categories and location content around buyer and investor searches without creating thin pages for every neighbourhood.",
        image: realEstateImg,
      },
    ],
  },

  process: {
    eyebrow: "FROM SEARCH RESEARCH TO IMPLEMENTATION",
    heading: "We Prioritise the SEO Changes That Can Move Your Business Forward",
    intro:
      "Rather than a generic task list, we review your website, competitors and customer journeys first to build a practical, prioritised SEO roadmap.",
    steps: [
      {
        title: "Understand Your Website & Market",
        description:
          "We review organic performance, technical condition, landing pages, competitors, target customers and the markets or locations you want to reach.",
        get: "Website, competitor & search audit",
      },
      {
        title: "Find the Right Search Opportunities",
        description:
          "We research how buyers search, group keywords by intent, identify content gaps and prioritise pages where your business can stand apart.",
        get: "Keyword clusters & page-level priorities",
      },
      {
        title: "Strengthen the Technical Foundation",
        description:
          "We address crawling, indexing, page speed, mobile experience, internal linking and structural issues while accounting for how your website is maintained.",
        get: "Technical improvements & indexation plan",
      },
      {
        title: "Build Relevant Pages & Authority",
        description:
          "We improve key service and landing pages, develop supporting content, strengthen local relevance and pursue credible off-page authority opportunities.",
        get: "Optimised content & authority development",
      },
      {
        title: "Evaluate Performance & Adjust",
        description:
          "We compare search visibility, landing-page performance, technical health and tracked enquiries against your baseline to refine priorities as demand shifts.",
        get: "Performance review & next-stage roadmap",
      },
    ],
  },

  measurement: {
    eyebrow: "MEASURING ORGANIC GROWTH",
    heading: "We Look Beyond Rankings to Understand What SEO Brings You",
    intro:
      "Better rankings matter when they reach the right customers. We track visibility changes, landing-page visits and whether those visits lead to meaningful business actions.",
    metrics: [
      "Organic impressions, clicks and search visibility",
      "Non-branded keyword performance and search intent coverage",
      "Qualified organic traffic to priority service and product pages",
      "Relevant enquiries, calls, bookings and tracked conversions",
      "Local search visibility and Google Business Profile interactions",
      "Indexation, crawl health and Core Web Vitals",
    ],
    note:
      "Your reporting is based on available Google Search Console, analytics and agreed conversion-tracking data. We report organic SEO outcomes separately from paid advertising performance.",
  },

  whyBixeltek: {
    eyebrow: "WHY BIXELTEK",
    heading: "You Get SEO Backed by Website Development and Business Thinking",
    intro:
      "Organic search depends on technical architecture, clear content and conversion experience. Working across web development and digital growth, we align all three in one strategy.",
    items: [
      {
        title: "We Understand the Development Behind Your Website",
        description:
          "Our web development experience helps us look beyond surface audits to understand how site architecture, rendering, performance and indexing affect visibility.",
      },
      {
        title: "We Start With the Searches That Matter to Your Business",
        description:
          "Not every keyword deserves a dedicated page. We identify searches aligned with your services, customer requirements and acquisition goals, then prioritise them.",
      },
      {
        title: "We Create Content That Helps Customers Make Decisions",
        description:
          "We focus on useful service information, industry relevance and clear explanations instead of increasing word counts just to target more keywords.",
      },
      {
        title: "We Connect Organic Visibility With Conversions",
        description:
          "We review page experience, calls to action, enquiry journeys and conversion tracking alongside SEO to strengthen both discovery and lead capture.",
      },
    ],
  },

  proof: {
    eyebrow: "OUR WORK",
    heading: "See How We Connect Digital Acquisition With Business Outcomes",
    items: [
      {
        title: "Eazy Bike Repairs",
        category: "Lead Generation",
        result: "340+ leads",
        description:
          "We worked on a Hyderabad-focused acquisition campaign designed to generate business enquiries. The project demonstrates our experience connecting digital marketing activity with measurable outcomes.",
        href: "/case-studies/google-ads-case-study-bike-repair-hyderabad",
        note: "Google Ads result, not an organic SEO result.",
      },
      {
        title: "Promenade Dental",
        category: "Healthcare",
        result: "212 calls · 72 new patient leads",
        description:
          "Campaign reporting for a dental practice between 18 March and 16 April 2025, demonstrating how paid digital acquisition can support patient enquiries.",
        href: "/case-studies/digital-marketing-for-dentists-case-study",
        note: "Paid campaign result, not an organic SEO result.",
      },
      {
        title: "Explore Bixeltek Projects",
        category: "Case Studies",
        result: "Across industries",
        description:
          "Explore our work across digital acquisition, website development, ecommerce and connected growth systems to understand the different challenges we help businesses solve.",
        href: "/case-studies",
      },
    ],
  },

  faq: {
    eyebrow: "SEO QUESTIONS FROM DELHI BUSINESSES",
    heading: "Still Got Any Questions?",
    items: [
      {
        question: "How much do SEO services cost in Delhi?",
        answer:
          "Cost depends on website size, industry, competition, technical condition and ongoing work required. Professional firms, ecommerce stores and multi-location businesses have different needs, so we assess your site before recommending a scope.",
      },
      {
        question: "Is SEO different if I target Delhi and the wider NCR?",
        answer:
          "Yes. Delhi, Gurugram, Noida and other NCR markets have distinct commercial areas and search needs. We target locations you genuinely serve, ensuring any separate location pages offer useful, market-specific information.",
      },
      {
        question: "How long does SEO take to produce results in Delhi?",
        answer:
          "There is no fixed timeline, as progress depends on competition, site history, technical issues and implementation resources. Technical and on-page fixes often show earlier progress than broader authority work.",
      },
      {
        question: "Can you provide local SEO for areas like Nehru Place, Connaught Place and Saket?",
        answer:
          "Yes. We build local SEO around the areas you genuinely serve, covering Google Business Profile optimisation, business information accuracy, relevant local landing pages, service content and review signals.",
      },
      {
        question: "Can SEO generate enquiries for my B2B or professional services company?",
        answer:
          "Yes. B2B SEO reaches decision-makers researching providers and evaluating capabilities. We target commercial searches around your expertise while improving landing pages so prospects have a clear reason to enquire.",
      },
      {
        question: "Do you work on ecommerce SEO for Delhi-based retailers?",
        answer:
          "Yes. We improve category structures, product pages, technical indexation, internal linking and supporting content while reviewing store navigation so organic traffic reaches relevant products and categories.",
      },
      {
        question: "Can you improve my existing website's SEO without rebuilding it?",
        answer:
          "Yes. We assess whether your existing website's structure and technology can support the improvements needed. Many SEO issues are resolved through technical fixes, better content and internal linking without a rebuild.",
      },
      {
        question: "Do you guarantee first-page rankings on Google?",
        answer:
          "No responsible SEO provider can guarantee specific Google rankings, as results depend on competition, search intent and algorithm changes. We focus on sound optimisation, relevant content and transparent measurement.",
      },
    ],
  },

  finalCta: {
    eyebrow: "LET'S LOOK AT YOUR ORGANIC SEARCH OPPORTUNITIES",
    heading: "Let's Find the Searches Your Business Should Be Competing For",
    body:
      "Whether you want to reach more professional clients, improve product discovery or generate enquiries from customers across Delhi, we should start by understanding your website and goals. Tell us what your business offers and where you want to grow. We'll discuss the search opportunities, technical improvements and priorities worth pursuing.",
    cta: "Discuss Your SEO Requirements",
    href: "/contact-us",
    sectionSubtitle: "SEO & Measurement Stack",
    supportingCopy:
      "We connect search intent research, technical diagnostics, content mapping, Search Console analysis and conversion tracking to the business objectives you want to achieve.",
  },
};
