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

export const seoBangaloreData: SeoCityData = {
  city: "Bangalore",
  slug: "/bangalore/seo-services",

  seo: {
    title: "SEO Services in Bangalore | Technical, Local & Growth SEO | Bixeltek",
    description:
      "Looking for SEO services in Bangalore? We improve your technical SEO, local visibility and content strategy to help you reach the right customers and generate more relevant enquiries.",
    primaryKeyword: "SEO services in Bangalore",
    secondaryKeywords: [
      "SEO agency in Bangalore",
      "SEO company in Bangalore",
      "SEO experts in Bangalore",
      "technical SEO services Bangalore",
      "local SEO services Bangalore",
      "ecommerce SEO Bangalore",
      "enterprise SEO Bangalore",
      "Bengaluru SEO services",
    ],
    canonical: "https://bixeltek.com/bangalore/seo-services",
  },

  hero: {
    eyebrow: "SEARCH ENGINE OPTIMIZATION · BANGALORE",
    h1: "Get Discovered in a",
    h1Accent: "City That Searches Before It Chooses",
    body:
      "Your next customer could be comparing software providers, researching a specialist, evaluating a property or searching for a service nearby. If your website does not appear when they are looking, your competitors get the opportunity instead. We help you improve your search visibility through technical SEO, useful content and local optimisation, so the right people can find your business and take the next step.",
    primaryCta: "Get in Touch",
    secondaryCta: "Explore Our SEO Approach",
    image: seoAnalyticsDashboardImg,
    imageLeft: localSeoAnalyticsDashboardImg,
    imageRight: localSearchDashboardImg,
  },

  challenges: {
    eyebrow: "THE REAL SEO CHALLENGE",
    heading: "Being Online Is Easy. Getting Chosen Is Harder.",
    intro:
      "Competing in Bangalore requires more than being online. We identify what holds your search performance back and focus on searches that bring real opportunities.",
    items: [
      {
        title: "Established Competitors Are Getting Found First",
        description:
          "Established competitors may have years of content behind them. We target relevant opportunities where your expertise and services can compete.",
      },
      {
        title: "Customers Cannot Find Your Specific Services",
        description:
          "A single overview page cannot answer every query. We build dedicated pages so customers find each specific solution you offer.",
      },
      {
        title: "Your Local Visibility Is Not Reaching the Right Areas",
        description:
          "If you serve Whitefield, HSR Layout or Electronic City, we strengthen your location signals without creating unnecessary duplicate pages.",
      },
      {
        title: "Technical Issues Are Holding Your Website Back",
        description:
          "Slow pages, weak site architecture, JavaScript rendering or indexing issues block search engines. We identify and fix these technical problems.",
      },
      {
        title: "Your Content Gets Visits but Does Not Help Win Customers",
        description:
          "Visitors need more than generic articles. We create content that explains your services, answers buyer questions and encourages enquiries.",
      },
      {
        title: "You Cannot Connect SEO Activity to Business Results",
        description:
          "Rankings matter only when they bring enquiries. We connect search performance with landing-page activity, conversion tracking and user actions.",
      },
    ],
  },

  services: {
    eyebrow: "WHAT WE WORK ON",
    heading: "Everything Your Website Needs to Compete in Search",
    intro:
      "Your SEO strategy should reflect what you sell and how customers decide. We combine technical, content and local work to build stronger search visibility.",
    items: [
      {
        title: "SEO Strategy & Search Intent Research",
        description:
          "We research how customers search, analyse competitors and map keyword opportunities to the right pages on your website.",
      },
      {
        title: "Technical SEO",
        description:
          "We resolve technical issues across crawling, indexing, site architecture, JavaScript rendering, Core Web Vitals, canonicalisation and structured data foundations.",
      },
      {
        title: "On-Page SEO",
        description:
          "We improve page titles, headings, content structure, internal links and relevance so search engines and visitors understand each page.",
      },
      {
        title: "Content & Topical Authority",
        description:
          "We build useful service pages, solution pages and supporting content around the questions your B2B and everyday buyers research.",
      },
      {
        title: "Local SEO",
        description:
          "We strengthen Google Business Profile optimisation, business information accuracy and relevant location pages for areas you genuinely serve.",
      },
      {
        title: "Authority & Off-Page SEO",
        description:
          "We build website credibility through relevant publishing opportunities, genuine industry mentions and a considered, sustainable link acquisition strategy.",
      },
    ],
  },

  localMarket: {
    eyebrow: "SEO FOR BANGALORE BUSINESSES",
    heading: "Different Businesses Need Different Search Strategies",
    intro:
      "A SaaS company in Koramangala, a clinic in Jayanagar and a property developer near Whitefield face different searches. We shape your strategy around your market.",
    items: [
      {
        title: "Technology, SaaS & GCCs",
        description:
          "For software and tech firms across Koramangala, HSR Layout, Whitefield or Outer Ring Road, we structure solution pages around decision-maker questions.",
        image: itSaasImg,
      },
      {
        title: "Healthcare & Specialist Clinics",
        description:
          "We help clinics build treatment-specific pages, accurate local business information and clear answers to common patient questions before booking.",
        image: healthcareImg,
      },
      {
        title: "Real Estate & Property",
        description:
          "We organise project, locality and property-category pages around location, budget and feature searches so buyers can evaluate your offerings.",
        image: realEstateImg,
      },
      {
        title: "Education & Professional Training",
        description:
          "We connect course and programme pages with the searches students and professionals use when comparing institutions, certifications and career options.",
        image: educationImg,
      },
      {
        title: "Retail & Ecommerce",
        description:
          "We improve product and category structure, product information, indexation and supporting content to make discovery easier and support purchases.",
        image: retailEcomImg,
      },
      {
        title: "Engineering, Manufacturing & B2B",
        description:
          "For Bangalore's engineering, aerospace and industrial businesses, we build capability pages around specific components and services procurement teams search for.",
        image: localServicesImg,
      },
    ],
  },

  process: {
    eyebrow: "HOW WE APPROACH SEO",
    heading: "We Understand Your Business Before We Optimise Your Website",
    intro:
      "We review your website, competitors and customer searches first, then prioritise the SEO work that can make the biggest commercial difference.",
    steps: [
      {
        title: "Audit & Understand",
        description:
          "We review your website's technical health, search visibility, key landing pages, competitors and where visitors drop off before contacting you.",
        get: "Technical, search & competitor audit",
      },
      {
        title: "Research & Map",
        description:
          "We identify search opportunities, group keywords by intent and map them to pages that need creation, improvement or consolidation.",
        get: "Search intent & keyword mapping plan",
      },
      {
        title: "Fix & Optimise",
        description:
          "We prioritise technical fixes alongside page structure, metadata, internal linking, content relevance and key landing-page experience for visitors.",
        get: "Technical fixes & optimised core pages",
      },
      {
        title: "Build Relevance & Authority",
        description:
          "We develop supporting content, strengthen local search presence where relevant and pursue credible opportunities to build website authority.",
        get: "Content, local & authority improvements",
      },
      {
        title: "Measure & Refine",
        description:
          "We review Search Console, analytics, landing-page performance and organic enquiries to refine priorities and plan the next improvements.",
        get: "Performance review & next priorities",
      },
    ],
  },

  measurement: {
    eyebrow: "MEASURING PROGRESS",
    heading: "We Measure More Than Rankings. We Look at What They Bring You.",
    intro:
      "Rankings and traffic matter when they reach the right audience. We track how people find your website, what they visit and whether they act.",
    metrics: [
      "Search impressions, clicks and query performance",
      "Keyword visibility across priority topics and services",
      "Organic landing-page traffic and engagement",
      "Relevant organic enquiries and tracked conversions",
      "Local search visibility and business profile interactions",
      "Indexation, crawl health and technical performance",
    ],
    note:
      "Your reporting depends on the availability and reliability of Google Search Console, analytics and agreed conversion tracking. We monitor rankings and traffic as performance indicators, not guaranteed outcomes.",
  },

  whyBixeltek: {
    eyebrow: "WHY BIXELTEK",
    heading: "Get SEO That Connects Development, Search and Business Growth",
    intro:
      "Your search performance depends on technical foundations, content, user experience and conversions. We connect web development, digital growth and automation to turn visibility into opportunities.",
    items: [
      {
        title: "We Understand the Development Behind Your Website",
        description:
          "Our web development experience helps us investigate technical SEO at its source, including site architecture, rendering, performance and implementation challenges.",
      },
      {
        title: "We Build Your Strategy Around Your Market",
        description:
          "We take time to understand your business model, competitors, customers and service areas before deciding which keywords and pages deserve attention.",
      },
      {
        title: "We Create Content That Helps Your Customers Decide",
        description:
          "We focus on useful service and solution content that answers real customer questions instead of publishing pages just to target keywords.",
      },
      {
        title: "We Connect Search Visibility With Conversions",
        description:
          "We connect SEO with landing-page experience, analytics and conversion tracking so visibility supports the actions you want visitors to take.",
      },
    ],
  },

  proof: {
    eyebrow: "OUR WORK",
    heading: "See How We Connect Digital Work With Business Outcomes",
    items: [
      {
        title: "Explore Bixeltek Projects",
        category: "Case Studies",
        result: "Work across industries",
        description:
          "Explore selected projects where we have worked on websites, digital acquisition and growth systems. You can see the business challenges behind the work and understand how we approach different digital requirements.",
        href: "/case-studies",
        note: "These projects demonstrate our wider digital experience. They should not be interpreted as Bangalore-specific organic SEO results.",
      },
    ],
  },

  faq: {
    eyebrow: "SEO QUESTIONS",
    heading: "Still Got Any Questions?",
    items: [
      {
        question: "How much do SEO services cost in Bangalore?",
        answer:
          "Pricing depends on website size, competition, technical condition, target markets and ongoing work required. Local, ecommerce and SaaS sites have different needs, so we review your site before recommending a scope.",
      },
      {
        question: "How long does SEO take to show results?",
        answer:
          "SEO has no fixed timeline. Progress depends on your website's current condition, competition, search demand and required improvements. We set clear priorities early and monitor changes using search and business data.",
      },
      {
        question: "Do you provide local SEO across Bangalore?",
        answer:
          "Yes. We improve Google Business Profile, local landing pages and business information consistency across areas you genuinely serve—such as Whitefield, Koramangala, HSR Layout, Indiranagar or Electronic City—without repetitive pages.",
      },
      {
        question: "Can you help our SaaS or technology company improve SEO?",
        answer:
          "Yes. We work on solution pages, product content, industry use cases, technical SEO and supporting resources mapped to your actual product and decision-makers rather than broad technology keywords.",
      },
      {
        question: "Do you work with ecommerce websites?",
        answer:
          "Yes. We improve category and product pages, site architecture, product discovery, structured data and indexation, tailored to your ecommerce platform, catalogue size and how customers search.",
      },
      {
        question: "Can you target customers in specific Bangalore areas?",
        answer:
          "Yes, where your business genuinely serves those locations. We plan relevant location pages and local signals around actual service coverage instead of creating near-identical pages for every neighbourhood.",
      },
      {
        question: "Can you improve SEO on our existing website?",
        answer:
          "Yes. We review your existing website, search performance, technical setup and content first. A complete rebuild isn't automatically needed; we identify what works and which improvements to prioritise.",
      },
      {
        question: "Do you guarantee first-page Google rankings?",
        answer:
          "No responsible SEO provider can guarantee specific rankings, as results depend on competition, relevance and search systems. We build a sound strategy, target meaningful opportunities and provide transparent reporting.",
      },
    ],
  },

  finalCta: {
    eyebrow: "LET'S TALK ABOUT YOUR SEARCH VISIBILITY",
    heading: "Let's Find the Search Opportunities Your Business Is Missing",
    body:
      "Tell us what you offer, who you want to reach and where you want your business to grow. We will review your website, understand what you are trying to achieve and discuss the SEO opportunities, technical improvements and search priorities worth pursuing.",
    cta: "Discuss Your SEO Requirements",
    href: "/contact-us",
    sectionSubtitle: "SEO & Measurement Stack",
    supportingCopy:
      "We bring together technical SEO audits, Search Console diagnostics, keyword mapping and conversion tracking to give your business a clearer, more connected growth strategy.",
  },
};