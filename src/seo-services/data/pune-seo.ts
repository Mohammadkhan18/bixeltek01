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

export const seoPuneData: SeoCityData = {
  city: "Pune",
  slug: "/india/pune/seo",

  seo: {
    title: "SEO Services in Pune | Technical, Local & B2B SEO | Bixeltek",
    description:
      "Looking for SEO services in Pune? We improve your technical SEO, local visibility and content relevance to help the right customers find your business and enquire.",
    primaryKeyword: "SEO services in Pune",
    secondaryKeywords: [
      "SEO agency in Pune",
      "SEO company in Pune",
      "SEO consultant in Pune",
      "technical SEO services Pune",
      "local SEO services Pune",
      "B2B SEO services Pune",
      "ecommerce SEO services Pune",
      "SEO for IT companies in Pune",
    ],
    canonical: "https://bixeltek.com/india/pune/seo",
  },

  hero: {
    eyebrow: "SEARCH ENGINE OPTIMIZATION · PUNE",
    h1: "From Engineering Hubs to Growing Brands",
    h1Accent: " Make Your Business Easier to Find",
    body:
      "Whether you manufacture components, build software, develop products or serve customers across Pune, your next opportunity could begin with a Google search. When buyers look for a supplier, compare technology partners or search for a specialist nearby, your business needs to be visible and give them a reason to choose you. We bring technical SEO, content strategy and website optimisation together to help you reach the right audience and turn organic discovery into meaningful enquiries.",
    primaryCta: "Get in Touch",
    secondaryCta: "Explore Our SEO Approach",
    image: seoAnalyticsDashboardImg,
    imageLeft: localSeoAnalyticsDashboardImg,
    imageRight: localSearchDashboardImg,
  },

  challenges: {
    eyebrow: "THE SEO CHALLENGE IN PUNE",
    heading: "Your Industry May Be Growing. Is Your Website Keeping Up?",
    intro:
      "Pune buyers don't all search the same way. We identify where your website falls short of the visibility, clarity and experience each audience expects.",
    items: [
      {
        title: "Your Expertise Isn't Visible in Specific Searches",
        description:
          "Putting every capability on one general page hides what you specialise in. We build focused pages for the searches your buyers make.",
      },
      {
        title: "Your B2B Competitors Get Considered First",
        description:
          "Decision-makers compare capabilities and product details before enquiring. Unclear service pages give competitors the chance to win consideration first.",
      },
      {
        title: "Your Technology Services Attract the Wrong Searches",
        description:
          "Broad IT terms bring students and job seekers instead of clients. We separate commercial intent and target the solutions you sell.",
      },
      {
        title: "Your Local Visibility Doesn't Match Your Service Area",
        description:
          "Businesses serving Hinjawadi, Kharadi, Baner or Pimpri-Chinchwad need accurate local signals instead of repetitive area pages.",
      },
      {
        title: "Your Website Makes Important Pages Difficult to Find",
        description:
          "Overlapping pages, confusing navigation and weak internal links hide priority services. Better structure makes key pages easier to discover.",
      },
      {
        title: "Your Organic Traffic Isn't Creating Enquiries",
        description:
          "More visitors won't help if your offer or next step is unclear. We improve landing pages so relevant buyers enquire.",
      },
    ],
  },

  services: {
    eyebrow: "WHAT WE WORK ON",
    heading: "An SEO Strategy Built Around What Your Business Actually Sells",
    intro:
      "Your SEO strategy should reflect how customers evaluate your business—whether you manufacture products, sell technology services or run a retail brand.",
    items: [
      {
        title: "SEO Strategy & Keyword Research",
        description:
          "Identify relevant search opportunities, separate informational from commercial intent, analyse competitors and map keywords to the right pages.",
      },
      {
        title: "Technical SEO",
        description:
          "Improve crawling, indexation, site architecture, JavaScript rendering, Core Web Vitals, mobile performance, redirects, canonical tags and structured data.",
      },
      {
        title: "On-Page SEO",
        description:
          "Strengthen page titles, headings, content structure, internal links and relevance so visitors clearly understand your products, services and expertise.",
      },
      {
        title: "Content Strategy & SEO",
        description:
          "Plan service pages, product categories, industry pages and resources explaining your solutions and capabilities in language buyers understand.",
      },
      {
        title: "Local SEO",
        description:
          "Improve visibility across the parts of Pune you serve with Google Business Profile optimisation, accurate information and local landing pages.",
      },
      {
        title: "Authority & Off-Page SEO",
        description:
          "Build website credibility through relevant industry publications, legitimate business mentions and quality link opportunities rather than unrelated backlinks.",
      },
    ],
  },

  localMarket: {
    eyebrow: "SEO FOR PUNE'S INDUSTRIES",
    heading: "Different Businesses Need Different Search Strategies",
    intro:
      "Pune brings together industrial suppliers, technology companies, educational institutions and consumer brands. We shape your search strategy around the buyers you want to reach.",
    items: [
      {
        title: "Automotive, Manufacturing & Engineering",
        description:
          "From Pimpri-Chinchwad and Bhosari to Chakan and Talegaon, organise product and capability pages for OEMs, distributors and procurement teams.",
        image: itSaasImg,
      },
      {
        title: "IT, SaaS & Technology Companies",
        description:
          "Reach decision-makers in Hinjawadi, Kharadi and Baner with focused pages for your software services, solutions and business applications.",
        image: itSaasImg,
      },
      {
        title: "Healthcare & Specialist Practices",
        description:
          "Structure treatment pages, practitioner details and local search signals so patients find clear information before booking an appointment.",
        image: healthcareImg,
      },
      {
        title: "Education & Professional Training",
        description:
          "Improve programme, course and institution pages around student and parent questions on eligibility, facilities, outcomes and admissions.",
        image: educationImg,
      },
      {
        title: "Retail, Ecommerce & Consumer Brands",
        description:
          "Improve category structure, product pages, internal links and technical indexation so customers discover products easily through organic search.",
        image: retailEcomImg,
      },
      {
        title: "Real Estate & Property Businesses",
        description:
          "Organise project and property pages around genuine buyer and tenant intent without creating repetitive, low-value location pages.",
        image: realEstateImg,
      },
    ],
  },

  process: {
    eyebrow: "HOW WE APPROACH SEO",
    heading: "Start With Your Market. Then Decide What Your Website Needs.",
    intro:
      "Your SEO priorities should come from how your customers search and your website's current condition, not a fixed checklist.",
    steps: [
      {
        title: "Audit Your Website & Search Position",
        description:
          "Review technical health, indexed pages, organic traffic, landing-page performance and competitors within Pune's specific industry or service market.",
        get: "Website health & competitor assessment",
      },
      {
        title: "Map Keywords to Your Business Goals",
        description:
          "Research customer search terms, separate research-stage queries from commercial enquiries and assign each opportunity to the right page.",
        get: "Search intent & keyword mapping",
      },
      {
        title: "Fix Your Technical & Structural Gaps",
        description:
          "Resolve crawling, indexing, page performance, mobile usability and site structure issues so search engines and visitors navigate easily.",
        get: "Technical fixes & improved site architecture",
      },
      {
        title: "Make Your Content More Relevant to Buyers",
        description:
          "Strengthen priority service and product pages, develop supporting content and improve local relevance in clear, buyer-focused language.",
        get: "Relevant content & stronger search coverage",
      },
      {
        title: "Measure, Learn & Refine",
        description:
          "Track search visibility, landing-page performance, technical health and enquiries so real data guides your next priorities.",
        get: "Organic performance review & action plan",
      },
    ],
  },

  measurement: {
    eyebrow: "MEASURING SEO PERFORMANCE",
    heading: "Know Whether Search Is Bringing the Right Business Opportunities",
    intro:
      "A procurement enquiry or local patient booking matters more than unrelated visits. We measure organic performance against outcomes that fit your business.",
    metrics: [
      "Organic impressions, clicks and search visibility",
      "Non-branded keyword performance and intent coverage",
      "Indexed pages, crawl health and Core Web Vitals",
      "Relevant business enquiries, calls and conversions",
      "Local search visibility and Business Profile interactions",
      "Landing-page traffic quality and engagement",
    ],
    note:
      "Your reporting is based on available Google Search Console, analytics and agreed conversion-tracking data. We evaluate organic search performance separately from paid advertising campaigns.",
  },

  whyBixeltek: {
    eyebrow: "WHY BIXELTEK",
    heading: "SEO Works Better When Technology, Content and Growth Are Connected",
    intro:
      "Your website should explain what you offer and give buyers a clear next step. We connect SEO with the technology and systems behind it.",
    items: [
      {
        title: "Technical Understanding Beyond SEO Audits",
        description:
          "Our web development experience helps us address architecture, rendering, performance and indexing rather than treating technical SEO as a checklist.",
      },
      {
        title: "Search Priorities Based on Your Business Model",
        description:
          "Industrial firms, SaaS companies and local clinics need different strategies. We align keyword priorities with your buyers and buying cycle.",
      },
      {
        title: "Content That Explains Your Actual Capabilities",
        description:
          "We focus on services, technical expertise, product applications and industry experience rather than publishing pages just to increase volume.",
      },
      {
        title: "Organic Growth Connected to Your Website Performance",
        description:
          "We review page quality, navigation, calls to action, enquiry forms and conversion tracking so visibility can support business growth.",
      },
    ],
  },

  proof: {
    eyebrow: "OUR WORK",
    heading: "Digital Growth Should Be Connected to Measurable Business Outcomes",
    items: [
      {
        title: "Eazy Bike Repairs",
        category: "Lead Generation",
        result: "340+ leads",
        description:
          "A Hyderabad-focused acquisition campaign showing how we connect digital marketing, landing-page performance and measurable customer enquiries.",
        href: "/case-studies/google-ads-case-study-bike-repair-hyderabad",
        note: "Google Ads result, not an organic SEO result.",
      },
      {
        title: "Promenade Dental",
        category: "Healthcare",
        result: "212 calls · 72 new patient leads",
        description:
          "Campaign reporting for a dental practice between 18 March and 16 April 2025, demonstrating how digital acquisition can support patient enquiries.",
        href: "/case-studies/digital-marketing-for-dentists-case-study",
        note: "Paid campaign result, not an organic SEO result.",
      },
      {
        title: "Explore Bixeltek Projects",
        category: "Case Studies",
        result: "Across industries",
        description:
          "Explore our wider work across digital acquisition, ecommerce, website development and connected growth systems.",
        href: "/case-studies",
      },
    ],
  },

  faq: {
    eyebrow: "SEO QUESTIONS",
    heading: "Still Got Any Questions?",
    items: [
      {
        question: "How much do SEO services cost in Pune?",
        answer:
          "Pricing depends on your website size, industry competition, technical condition and required scope. An industrial catalogue needs a different scope from a local clinic, so we assess your site first.",
      },
      {
        question: "Can SEO help manufacturing and engineering companies in Pune?",
        answer:
          "Yes. We help manufacturing and engineering firms become discoverable for products, components, processes and technical capabilities through structured pages and clear specifications for procurement teams.",
      },
      {
        question: "How can IT companies in Hinjawadi and Kharadi attract B2B enquiries through SEO?",
        answer:
          "We target searches tied to your specific development services, enterprise solutions and industry applications, mapping search intent to focused pages that attract business decision-makers.",
      },
      {
        question: "Do you provide local SEO for businesses in Pune?",
        answer:
          "Yes. We improve local visibility across Pune and Pimpri-Chinchwad through Google Business Profile optimisation, consistent business information and relevant location pages for areas you genuinely serve.",
      },
      {
        question: "How long does SEO take to show results in Pune?",
        answer:
          "There is no guaranteed timeline. Progress depends on your website's history, competition, technical health and implementation speed, so we measure improvements against an initial performance baseline.",
      },
      {
        question: "Do you work with ecommerce businesses in Pune?",
        answer:
          "Yes. We improve ecommerce SEO through category and product-page optimisation, site architecture, technical indexation, internal linking and a smoother path from search to purchase.",
      },
      {
        question: "Can you improve the SEO of my existing website?",
        answer:
          "Yes. We audit your existing website, identify technical and content issues and prioritise improvements without assuming a complete redesign is necessary.",
      },
      {
        question: "Do you guarantee first-page rankings on Google?",
        answer:
          "No responsible SEO provider can guarantee a specific Google ranking. We focus on relevant search opportunities, sound optimisation, useful content and transparent performance measurement.",
      },
    ],
  },

  finalCta: {
    eyebrow: "LET'S DISCUSS YOUR ORGANIC GROWTH",
    heading: "Find Out Where Your Website Is Missing the Right Searches",
    body:
      "Whether you supply engineering components, offer technology services, run a local business or sell products online, your website should help the right customers understand what you offer and why they should choose you. Tell us about your business and the markets you want to reach. We'll discuss the search opportunities, website improvements and SEO priorities worth exploring.",
    cta: "Discuss Your SEO Requirements",
    href: "/contact-us",
    sectionSubtitle: "SEO & Measurement Stack",
    supportingCopy:
      "Technical SEO audits, search intent research, keyword mapping, content optimisation, Search Console diagnostics and conversion tracking connected to your business goals.",
  },
};
