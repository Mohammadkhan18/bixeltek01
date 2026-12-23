import dentalImg from "@/assets/digital marketing for health care practices.jpg";
import localImg from "@/assets/local-business.jpg";
import ecommerceImg from "@/assets/ecom-industry.png";
import b2bImg from "@/assets/b2b-business-business-corporate-connection-partnership-concept.jpg";
import type { StaticImageData } from "next/image";

// Import your local assets from /src/assets
import shopifyImg from "@/assets/shopify-industry.webp";
import wooImg from "@/assets/woocommerce-industry.webp";
import customImg from "@/assets/ecom-industry.png";
import headlessImg from "@/assets/headlessEcom-industry.webp";
import bigCommerceImg from "@/assets/bigcommerce-industry.png";
import ecomHeroImg from "@/assets/9908291_4283580.jpg";
import storeJourneyImg from "@/assets/Flowers Shop Ecommerce Website.png";
import ecomControlpanels from '@/assets/ecom-controlpanels.jpg'
import ecomPostLaunchImg from "@/assets/omacomputers.com_home_(hd screenshot).png";
import whychooseImg from "@/assets/why-choose-bixeltek-for-webdesign.jpg";

export interface EcommerceMetadata {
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

export interface WhyChoosePoint {
  title: string;
}

export interface EcommerceWhyChooseData {
  eyebrow: string;
  h2: string;
  intro: string;
  image?: StaticImageData | string;
  points: WhyChoosePoint[];
  closingCopy?: string;
  ctaText?: string;
  ctaHref?: string;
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
  href?: string;
  linkText?: string;
}

export interface PlatformOptionCard {
  title: string;
  description: string;
  linkText?: string;
  destination?: string;
  image?: StaticImageData | string;
  badge?: string;
}


export interface StoreExperiencePanel {
  title: string;
  description: string;
}

export interface ConnectedSystemCard {
  title: string;
  description: string;
}

export interface AutomationUseCaseCard {
  title: string;
  description: string;
  examples?: string[];
}


export interface ProcessStage {
  stageNumber: string;
  title: string;
  description: string;
}

export interface InvestmentFactorCard {
  title: string;
  description: string;
}

export interface RelatedServiceCard {
  title: string;
  description: string;
  linkText: string;
  destination: string;
}

export interface FAQItem {
  question: string;
  answer: string;
}

export interface PostLaunchGrowthItem {
  title: string;
  description: string;
}

// -----------------------------------------------------------------------------
// 1. Metadata
// -----------------------------------------------------------------------------
export const ecommercePreviewMetadata: EcommerceMetadata = {
  title: "Ecommerce Website Development Services: Shopify, WooCommerce & Custom | Bixeltek",
  description:
    "Ecommerce website development on Shopify, WooCommerce or custom builds, with payments, inventory and ERP connected. For brands in India, Saudi Arabia, the UAE, the US and Canada.",
  url: "https://bixeltek.com/services/ecommerce-development",
  canonical: "https://bixeltek.com/services/ecommerce-development",
  openGraph: {
    title: "Ecommerce Website Development Services: Shopify, WooCommerce & Custom | Bixeltek",
    description:
      "Ecommerce website development on Shopify, WooCommerce or custom builds, with payments, inventory and ERP connected. For brands in India, Saudi Arabia, the UAE, the US and Canada.",
  },
};

// -----------------------------------------------------------------------------
// 2. Page Navigation & Breadcrumbs
// -----------------------------------------------------------------------------
export const ecommercePageNavigationData = {
  breadcrumb: [
    { label: "Home", href: "/" },
    { label: "Services", href: "/services" },
    { label: "Ecommerce Website Development" },
  ] as BreadcrumbItem[],
  jumpLinks: [
    { label: "Our Work", href: "#selected-work" },
    { label: "Common Challenges", href: "#challenges" },
    { label: "What's Included", href: "#services" },
    { label: "Platform Options", href: "#platforms" },
    { label: "Store Experience", href: "#experience" },
    { label: "Our Process", href: "#process" },
    { label: "Beyond Launch", href: "#beyond-launch" },
    { label: "Why Bixeltek", href: "#why-bixeltek" },
    { label: "Investment", href: "#investment" },
    { label: "Related Services", href: "#related-services" },
    { label: "FAQs", href: "#faqs" },
  ] as JumpLinkItem[],
};

// -----------------------------------------------------------------------------
// 3. Hero
// -----------------------------------------------------------------------------
export const ecommerceHeroPreviewData = {
  eyebrow: "ECOMMERCE DEVELOPMENT · SHOPIFY · WOOCOMMERCE · CUSTOM",
  h1: "Ecommerce Website Development That Works From Product to Purchase",
  p1: "Your online store needs to do more than display products. It needs to help shoppers find what they want, pay with trusted local gateways and complete checkout fast—while giving your team clean control over orders, inventory and shipping.",
  p2: "We design and build ecommerce websites on Shopify, WooCommerce, BigCommerce and headless stacks (Medusa, Next.js)—including Arabic and right-to-left (RTL) storefronts for Saudi Arabia and UAE, with standard stores launching in 45 days.",
  primaryButtonText: "Plan My Store",
  primaryButtonHref: "#plan-project",
  secondaryLinkText: "Explore Store Results",
  secondaryLinkHref: "#selected-work",
  microcopy:
    "45-day launch timelines · Up to 50 products & payment gateway setup included · Serving India, Canada, the US, Saudi Arabia & UAE.",
  image: ecomHeroImg,
};

// -----------------------------------------------------------------------------
// 4. Selected Work
// -----------------------------------------------------------------------------
export const ecommerceSelectedWorkPreviewData = {
  eyebrow: "RESULTS FROM STORES WE BUILT AND GREW",
  h2: "Results From Stores We Built and Grew",
  intro:
    "Every store is built around real catalogue structure, local payment preferences and conversion-focused checkout flows. Explore how our ecommerce builds perform in production.",
  cards: [
    {
      title: "Guerr Clothing — Custom Medusa Headless Store",
      description:
        "A custom Medusa & Next.js headless ecommerce platform built for an Indian D2C apparel brand—featuring OTP-secured checkout, Razorpay payments, automated abandoned cart recovery, Shiprocket fulfillment and an integrated influencer program.",
      linkText: "Explore the Guerr Case Study",
      destination: "/case-studies/guerr-clothing-case-study",
    },
    {
      title: "TumbleWash — Ecommerce & Local Service Booking",
      description:
        "An ecommerce and local-service ordering experience designed to move visitors smoothly from service discovery to online booking and payment.",
      linkText: "Explore the TumbleWash Case Study",
      destination: "/case-studies/Tumblewash-Casestudy",
    },
    {
      title: "OMA Computers — Multi-Category Electronics Store",
      description:
        "High-SKU electronics storefront built for fast category filtering, clear product specifications and streamlined checkout.",
      linkText: "Explore OMA Computers Case Study",
      destination: "/case-studies/oma-computers-ecommerce-website-case-study",
    },
  ] as CaseStudyCard[],
  supportingNote:
    "Case studies show real store architectures, local payment integrations and verified commercial outcomes.",
};

// -----------------------------------------------------------------------------
// 5. Common Challenges
// -----------------------------------------------------------------------------
export const ecommerceProblemPreviewData = {
  eyebrow: "ECOMMERCE PROBLEMS WE FIX",
  h2: "Ecommerce Problems We Fix",
  intro:
    "The next step isn't always a new website. It's finding the problem that makes your current store harder to grow or run, and fixing that first.",
  cards: [
    {
      title: "Your Store Gets Visitors but Few Sales",
      description:
        "When product details, prices, delivery information or reviews leave questions unanswered, shoppers leave without buying. We make sure the store answers those questions at the moment shoppers need them.",
    },
    {
      title: "Managing the Store Takes Too Much Work",
      description:
        "Updating products by hand, stock that doesn't sync and repetitive order tasks turn daily store management into a burden. The right setup and integrations remove most of that work.",
    },
    {
      title: "You've Outgrown Shopify, WooCommerce or Your Current Platform",
      description:
        "Stores outgrow their setup as the catalogue, integrations or business rules get more complex. We work out whether your current platform can be extended or whether moving to another one is worth it.",
    },
    {
      title: "A Redesign Is Needed, but the Scope Is Unclear",
      description:
        "Not every problem needs a full rebuild. We find what's working, what isn't and what needs to change, so you don't pay for development or a migration you don't need.",
    },
    {
      title: "Customers Drop Off at Checkout",
      description:
        "Unclear delivery costs, too many steps or missing local payment options (UPI, mada, Tabby, Tamara, Apple Pay) stop orders at the last step. We find where people leave and fix that step first.",
    },
  ] as ProblemCard[],
};

// -----------------------------------------------------------------------------
// 6. What's Included (Scope)
// -----------------------------------------------------------------------------
export const ecommerceScopePreviewData = {
  eyebrow: "OUR ECOMMERCE DEVELOPMENT SERVICES",
  h2: "What Our Ecommerce Development Covers",
  intro:
    "We bring storefront UX, multi-market payment gateways, Arabic/RTL localization and backend operations together into one dependable ecommerce system.",
  cards: [
    {
      title: "Ecommerce Strategy & Catalogue Architecture",
      description:
        "Define category taxonomy, product variants, filtering, search intent and platform scope before development begins.",
    },
    {
      title: "UX/UI & Arabic RTL Storefronts",
      description:
        "Design high-converting product pages, cart drawers and checkout flows—including full Arabic and right-to-left (RTL) storefronts for Saudi Arabia and UAE.",
    },
    {
      title: "Storefront & Checkout Development",
      description:
        "Build responsive stores on Shopify, WooCommerce, BigCommerce or headless Medusa/Next.js with up to 50 initial products configured and QA-tested.",
    },
    {
      title: "Regional Payment Gateways",
      description:
        "Configure market-ready checkout gateways: Razorpay, PayU and Cashfree in India; Mada, Tabby and Tamara in Saudi Arabia; Stripe in the US and Canada.",
    },
    {
      title: "Platform Migration & Launch",
      description:
        "Move products, customer data, order history and URL redirects safely from legacy platforms with zero-downtime launch checks.",
    },
    {
      title: "Technical SEO & Conversion Tracking",
      description:
        "Set up clean category URLs, product schema, GA4 ecommerce events and Google Merchant Center readiness from day one.",
    },
  ] as ScopeCard[],
};

// -----------------------------------------------------------------------------
// 7. Platform Options
// -----------------------------------------------------------------------------
// data/ecommercePlatformsPreviewData.ts


export const ecommercePlatformsPreviewData = {
  eyebrow: "FIND THE RIGHT FOUNDATION",
  h2: "Ecommerce Platforms We Build On",
  intro:
    "We compare platforms around your catalogue size, checkout workflows and internal team—building on Shopify, WooCommerce, BigCommerce, and Headless Commerce (Medusa, Next.js).",
  cards: [
    {
      title: "Shopify",
      description:
        "A managed ecommerce platform ideal for D2C brands and retail stores that want reliable hosting, fast checkout, an extensive app ecosystem and straightforward daily order management.",
      linkText: "Explore Shopify Development",
      destination: "/services/ecommerce-development/shopify",
      image: shopifyImg,
    },
    {
      title: "WooCommerce",
      description:
        "A flexible WordPress-based ecommerce platform suited to businesses that want full data ownership, content-rich SEO publishing and custom plugin or checkout workflows.",
      linkText: "Explore WooCommerce Development",
      destination: "/services/ecommerce-development/woocommerce",
      image: wooImg,
    },
    {
      title: "BigCommerce",
      description:
        "As a BigCommerce partner, we build scalable stores for growing B2B and multi-channel catalogues that need strong native features, multi-storefront support and low transaction overhead.",
      linkText: "Discuss a BigCommerce Build",
      destination: "#plan-project",
      image: bigCommerceImg,
    },
    {
      title: "Headless Commerce (Medusa, Next.js)",
      description:
        "A decoupled commerce architecture using Medusa.js and Next.js when you need sub-second storefront speed, custom checkout logic, multi-vendor flows or bespoke ERP integrations.",
      linkText: "Plan a Headless Store",
      destination: "#plan-project",
      image: headlessImg,
    },
    {
      title: "Custom Ecommerce",
      description:
        "Bespoke commerce applications engineered for specialized B2B ordering portals, subscription rules or proprietary workflows that off-the-shelf platforms cannot support cleanly.",
      linkText: "Discuss Custom Ecommerce",
      destination: "#plan-project",
      image: customImg,
    },
  ] as PlatformOptionCard[],
};

// -----------------------------------------------------------------------------
// 8. Store Experience
// -----------------------------------------------------------------------------
export const storeExperiencePreviewData = {
  eyebrow: "DESIGNED AROUND THE BUYER",
  h2: "Give Customers the Information They Need to Buy",
  intro:
    "A good ecommerce experience anticipates the decisions customers need to make. The design should make those decisions easier without overwhelming people with unnecessary content or steps.",
  image: ecomControlpanels,
  panels: [
    {
      title: "Product Discovery",
      description:
        "Organise products into useful categories and collections, with navigation, search and filtering appropriate to the size of the catalogue.",
    },
    {
      title: "Product Information",
      description:
        "Present descriptions, specifications, images, variants, availability and other relevant details in a way that helps customers evaluate their options.",
    },
    {
      title: "Cart & Checkout",
      description:
        "Make product selection, cart review, delivery information and payment steps clear and predictable, while avoiding unnecessary friction.",
    },
    {
      title: "Mobile Usability",
      description:
        "Ensure customers can browse, compare products and complete purchases comfortably across mobile devices, tablets and desktops.",
    },
  ] as StoreExperiencePanel[],
};

// -----------------------------------------------------------------------------
// 9. Connected Business Systems
// -----------------------------------------------------------------------------
export const connectedSystemsPreviewData = {
  eyebrow: "PAYMENTS, SHIPPING & ERP",
  h2: "Payments, Shipping and ERP Integrations",
  intro:
    "An ecommerce website succeeds when local payment gateways, shipping carriers and ERP/inventory systems work together seamlessly from checkout to delivery.",
  cards: [
    {
      title: "Payment Gateways by Market",
      description:
        "India: Razorpay, PayU & Cashfree (UPI, cards, netbanking). Saudi Arabia: Mada, Tabby & Tamara (BNPL). US & Canada: Stripe, Apple Pay & major cards.",
    },
    {
      title: "Shipping, Logistics & Fulfillment",
      description:
        "Automated label generation, live shipping rates, COD verification and order tracking via Shiprocket, Delhivery, Aramex, SMSA, FedEx or UPS.",
    },
    {
      title: "Inventory, Accounting & ERP Sync",
      description:
        "Real-time stock and order syncing with ERPNext/Frappe, Zoho, Tally, SAP or custom inventory databases to prevent overselling.",
    },
    {
      title: "CRM, Retention & WhatsApp Automation",
      description:
        "Sync customer order events with Klaviyo, HubSpot and WhatsApp automation for instant order confirmations and abandoned cart recovery.",
    },
  ] as ConnectedSystemCard[],
};

// -----------------------------------------------------------------------------
// 10. Our Process
// -----------------------------------------------------------------------------
export const ecommerceProcessPreviewData = {
  eyebrow: "HOW WE WORK",
  h2: "How We Build Your Ecommerce Website",
  stages: [
    {
      stageNumber: "01",
      title: "Discovery",
      description:
        "Understand the business model, products, customers, current challenges and operational requirements.",
    },
    {
      stageNumber: "02",
      title: "Scope & Architecture",
      description:
        "Define the store structure, platform, integrations, functionality and project priorities.",
    },
    {
      stageNumber: "03",
      title: "Design",
      description:
        "Develop the key page layouts and buying journeys before committing to the full implementation.",
    },
    {
      stageNumber: "04",
      title: "Development",
      description:
        "Build the storefront, configure ecommerce functionality and implement the agreed integrations.",
    },
    {
      stageNumber: "05",
      title: "Testing",
      description:
        "Validate product flows, checkout, payments, mobile usability, data and integrations.",
    },
    {
      stageNumber: "06",
      title: "Launch",
      description:
        "Prepare the store for launch, verify critical journeys and establish the next steps for ongoing maintenance and improvement.",
    },
  ] as ProcessStage[],
};

// -----------------------------------------------------------------------------
// 11. Investment (Cost Factors)
// -----------------------------------------------------------------------------
export const ecommerceInvestmentPreviewData = {
  eyebrow: "PROJECT SCOPE & COST",
  h2: "Ecommerce Development Cost",
  intro:
    "Every build is scoped around your platform, catalogue size, payment gateways and integrations—with transparent deliverables before development starts.",
  cards: [
    {
      title: "Standard Launch Package (45 Days · Up to 50 Products)",
      description:
        "Includes responsive storefront UX, up to 50 products uploaded, regional payment gateway setup (Razorpay/Stripe/Mada), shipping rules and GA4 tracking.",
    },
    {
      title: "Platform & Customizations",
      description:
        "A focused Shopify or WooCommerce build differs in cost from a BigCommerce multi-storefront or headless Medusa & Next.js architecture.",
    },
    {
      title: "Catalogue Complexity & Arabic/RTL",
      description:
        "Large SKU counts, custom product configurators, B2B tiered pricing or bilingual Arabic + English RTL storefronts add dedicated engineering scope.",
    },
    {
      title: "ERP, Shipping & Platform Migration",
      description:
        "Syncing ERPNext/Zoho/SAP or migrating legacy Magento/WooCommerce data with 301 SEO redirects affects total project effort.",
    },
    {
      title: "Ongoing Support & Growth",
      description:
        "Post-launch maintenance, conversion optimization, new feature sprints and paid/organic acquisition can be scoped alongside the build.",
    },
  ] as InvestmentFactorCard[],
  closingCopy:
    "Standard stores launch in 45 days with up to 50 products and payment gateway setup included. Request a scoped quote tailored to your market.",
  buttonText: "Get a Scoped Ecommerce Quote",
  buttonHref: "#plan-project",
};

export const ecommerceTimelineAndMigrationData = {
  eyebrow: "TIMELINES, INCLUSIONS & MIGRATIONS",
  h2: "How Long a Store Takes and What It Includes",
  intro:
    "Whether you are launching a new D2C brand or moving from another platform, we work to clear milestones so your store goes live on schedule.",
  panels: [
    {
      title: "45-Day Standard Delivery Timeline",
      description:
        "Most Shopify, WooCommerce and BigCommerce stores move from discovery and UX design to full QA and launch within 45 days—covering storefront build, mobile checkout optimization and speed tuning.",
    },
    {
      title: "What Starting Builds Include",
      description:
        "Up to 50 products configured with variants and collections, regional payment gateway setup (Razorpay, PayU, Cashfree, Mada, Tabby, Tamara or Stripe), shipping/tax rules, GA4 ecommerce tracking and Arabic/RTL support where required.",
    },
    {
      title: "Moving From Another Platform",
      description:
        "Migrating from Magento, legacy WooCommerce or custom carts? We transfer products, customer records and order history, map 301 redirects to protect SEO rankings, and validate checkout before switching DNS.",
    },
  ],
  supportingLink: {
    text: "Plan Your 45-Day Store Launch",
    destination: "#plan-project",
  },
};

// -----------------------------------------------------------------------------
// 12. Related Services
// -----------------------------------------------------------------------------
export const ecommerceRelatedServicesPreviewData = {
  eyebrow: "EXPLORE OUR SERVICES",
  h2: "Ecommerce Development by Platform",
  intro:
    "Explore our platform-specific services: Shopify, WooCommerce, payment gateways, headless commerce and WhatsApp for ecommerce.",
  cards: [
    {
      title: "Shopify Development",
      description:
        "Custom Shopify & Shopify Plus store builds, theme engineering and app integrations.",
      linkText: "Explore Shopify Development",
      destination: "/services/ecommerce-development/shopify",
    },
    {
      title: "WooCommerce Development",
      description:
        "WordPress-based ecommerce stores, custom WooCommerce plugins and checkout optimization.",
      linkText: "Explore WooCommerce Development",
      destination: "/services/ecommerce-development/woocommerce",
    },
    {
      title: "Payment Gateway Integration",
      description:
        "Connect Razorpay, PayU, Cashfree, Mada, Tabby, Tamara or Stripe cleanly.",
      linkText: "Explore Payment Integration",
      destination: "/payment-gateway-integrations",
    },
    {
      title: "WhatsApp for Ecommerce",
      description:
        "Catalogue sharing, abandoned-cart reminders, order updates and customer broadcasts through WhatsApp.",
      linkText: "Explore WhatsApp Automation",
      destination: "/services/automation/whatsapp-marketing",
    },
    {
      title: "Headless Commerce With Strapi",
      description:
        "A fast custom storefront with content managed in Strapi and products in your commerce platform.",
      linkText: "Explore Strapi Development",
      destination: "/services/web-design/strapi",
    },
    {
      title: "Google Ads & Shopping",
      description:
        "Product feed optimization and high-intent Google Shopping campaigns to drive store sales.",
      linkText: "Explore Google Ads",
      destination: "/services/google-ads",
    },
    {
      title: "Meta Ads for Ecommerce",
      description:
        "Dynamic product catalogue ads and full-funnel retargeting across Instagram and Facebook.",
      linkText: "Explore Meta Ads",
      destination: "/services/meta-ads",
    },
    {
      title: "Ecommerce SEO Services",
      description:
        "Category architecture, product schema and technical SEO to grow non-paid store revenue.",
      linkText: "Explore SEO Services",
      destination: "/services/seo-services",
    },
  ] as RelatedServiceCard[],
};

// -----------------------------------------------------------------------------
// 13. FAQs
// -----------------------------------------------------------------------------
export const ecommerceFaqPreviewData = {
  eyebrow: "ECOMMERCE DEVELOPMENT FAQ",
  h2: "Ecommerce Development FAQs",
  faqs: [
    {
      question: "Should I choose Shopify or WooCommerce?",
      answer:
        "The decision depends on your operating model, technical requirements, content needs and preferred approach to store management. Shopify offers a managed ecommerce environment, while WooCommerce integrates closely with WordPress. We assess the requirements before recommending a platform.",
    },
    {
      question: "When should I consider custom ecommerce development?",
      answer:
        "Consider it when your business needs functionality, workflows or integrations that standard platform features cannot reasonably support. Custom development should solve a genuine requirement, not add complexity without a clear benefit.",
    },
    {
      question: "Can you redesign my existing store without migrating platforms?",
      answer:
        "Yes. If your existing platform remains suitable, the project can focus on design, structure, usability and functionality without a platform migration.",
    },
    {
      question: "Can you migrate products and content from my current store?",
      answer:
        "Migration can include products, categories, content, URLs and other relevant data. The exact scope depends on the existing platform, destination platform and data involved.",
    },
    {
      question: "Can you integrate the store with our existing systems?",
      answer:
        "Yes. Depending on technical compatibility and requirements, we can assess integrations with payment providers, inventory systems, CRM, ERP, shipping, marketing and analytics tools.",
    },
    {
      question: "Do you build ecommerce websites with SEO in mind?",
      answer:
        "Yes. We consider technical foundations, product and category structure, URLs, metadata and internal linking as part of the development process. Search performance also depends on factors beyond website development.",
    },
    {
      question: "Can you help if our store receives traffic but generates few sales?",
      answer:
        "We can review the store's structure, product pages, buying journey and available analytics to identify potential issues. Any recommendations should be based on the evidence available rather than assuming the website is the only problem.",
    },
    {
      question: "How long does an ecommerce project take?",
      answer:
        "The timeline depends on scope, platform, catalogue complexity, integrations, migration and content readiness. We establish the requirements and dependencies before setting a project timeline.",
    },
    {
      question: "Do you provide ongoing ecommerce support?",
      answer:
        "Support and future development can be scoped according to the platform, business requirements and the level of ongoing assistance needed.",
    },
    {
      question: "Can you also help with advertising and digital growth?",
      answer:
        "Yes. Bixeltek also provides services including Google Ads, SEO and Meta Ads, which can be considered alongside ecommerce development when they fit the business's goals.",
    },
    {
      question: "How much does an ecommerce website cost?",
      answer:
        "Cost depends on your platform (Shopify, WooCommerce, BigCommerce or headless Medusa/Next.js), product count, payment and shipping integrations, Arabic/RTL localization and any platform migration. Standard stores launch in around 45 days with up to 50 products and payment gateway setup included.",
    },
    {
      question: "Which payment gateways can you add?",
      answer:
        "We integrate Stripe, PayPal, Razorpay, PayU, Cashfree, UPI, mada, Tabby, Tamara, Apple Pay and other regional providers by country. See our Payment Gateway Integration page for details.",
    },
  ] as FAQItem[],
};

// -----------------------------------------------------------------------------
// 14. Final CTA
// -----------------------------------------------------------------------------
export const ecommerceFinalOfferPreviewData = {
  eyebrow: "START WITH THE RIGHT PLAN",
  h2: "Let's Work Out What Your Store Needs",
  intro:
    "Tell us what you sell, how your current store works and what you want to improve. We'll discuss the requirements, platform options and the work needed to move the project forward.",
  primaryButtonText: "Plan My Ecommerce Project",
  primaryButtonHref: "#plan-project",
  points: [
    {
      title: "Review Requirements",
      description: "Review your ecommerce requirements",
    },
    {
      title: "Platform & Integrations",
      description: "Discuss platform and integration options",
    },
    {
      title: "Scope Definition",
      description: "Identify the scope of design and development",
    },
    {
      title: "Next Steps",
      description: "Establish practical next steps",
    },
  ],
  form: {
    title: "Discuss Your Ecommerce Project",
    submitButton: "Plan My Ecommerce Project",
    microcopy:
      "No obligation. We will review your requirements and follow up with practical platform and scope options.",
    privacyText:
      "By submitting this form, you agree that Bixeltek may contact you regarding your enquiry. Review our Privacy Policy to understand how we handle your details.",
    privacyDestination: "/privacy-policy",
    successHeading: "Your Ecommerce Enquiry Has Been Received",
    successMessage:
      "Thank you for contacting Bixeltek. Our ecommerce technical specialists will review your store requirements and reach out to discuss platforms, scope, and timeline.",
    alternativeContact:
      "Prefer to speak directly? Call +91 9100032301 or email hello@bixeltek.com.",
    phoneLink: "tel:+919100032301",
    emailLink: "mailto:hello@bixeltek.com",
  },
};

// -----------------------------------------------------------------------------
// 11. Beyond the Launch
// -----------------------------------------------------------------------------

export const ecommercePostLaunchPreviewData = {
  eyebrow: "AFTER LAUNCH",

  h2: "After Launch: SEO, Google Shopping and Meta Ads",

  intro:
    "Launching the store is the starting point, not the end of the project. Once customers begin using it, real behaviour can reveal where they discover products, where they hesitate and where they leave.",

  description:
    "We can use that information to identify opportunities across the buying journey - from product and category pages to checkout, mobile experience, analytics and acquisition.",

  image: ecomPostLaunchImg,

  items: [
    {
      title: "Conversion Improvements",
      description:
        "Review customer journeys, product pages, cart and checkout to identify areas where unnecessary friction may be affecting completed purchases.",
    },

    {
      title: "Product & Category Experience",
      description:
        "Improve how products are organised, presented and discovered as you learn more about what customers need to make purchase decisions.",
    },

    {
      title: "Analytics & Measurement",
      description:
        "Use relevant analytics and conversion data to understand important customer actions and make improvement decisions based on evidence.",
    },

    {
      title: "SEO & Organic Growth",
      description:
        "Continue improving product and category structures, technical foundations and content as the store grows and the search opportunity becomes clearer.",
    },

    {
      title: "Paid Acquisition",
      description:
        "Connect the ecommerce experience with Google Ads and Meta Ads when paid acquisition is part of the business's growth strategy.",
    },

    {
      title: "New Features & Integrations",
      description:
        "Extend the store as business requirements change, whether that means new functionality, integrations, automation or improvements to existing workflows.",
    },
  ] as PostLaunchGrowthItem[],
};




export const ecommerceWhyChoosePreviewData: EcommerceWhyChooseData = {
  eyebrow: "WHY BIXELTEK",

  h2: "Why Choose Bixeltek for Ecommerce Development",

  intro:
    "We have been designing and developing ecommerce experiences for 5+ years, working with different products, business models, platforms and operational requirements. That experience helps us make practical decisions that balance customer experience, technology and business growth.",
  image: whychooseImg,
  points: [
    {
      title: "5+ Years of Ecommerce Development Experience",
    },
    {
      title: "Shopify, WooCommerce, Headless & Custom Ecommerce",
    },
    {
      title: "Built Around Your Products, Customers & Operations",
    },
    {
      title: "Conversion-Focused Customer Experiences",
    },
    {
      title: "SEO, Analytics & Performance Built Into the Foundation",
    },
    {
      title: "Designed to Support Growth Beyond Launch",
    },
  ],

  closingCopy:
    "We don't believe in building ecommerce stores just to get them live. We build systems that give your business a stronger foundation for selling and growing online.",

  ctaText: "See Our Ecommerce Work",
  ctaHref: "#selected-work",
};

// -----------------------------------------------------------------------------
// 17. Overview (What is Ecommerce Development)
// -----------------------------------------------------------------------------
export const ecommerceOverviewData = {
  eyebrow: "WHAT IS STRATEGIC ECOMMERCE DEVELOPMENT?",
  h2: "Building High-Converting Storefronts Engineered for Commercial Scale",
  intro:
    "Ecommerce development is far more than listing products online. It is the end-to-end engineering of product discovery, checkout psychology, inventory synchronization, payment gateways, and operational fulfillment into one cohesive sales system.",
  body: [
    "Most online stores underperform not due to lack of traffic, but due to friction within the purchase journey - cluttered category navigation, slow mobile page loads, unoptimized checkout funnels, and disconnected back-office inventory systems.",
    "At Bixeltek, we architect ecommerce systems tailored to your specific commercial requirements. Whether building on Shopify Plus, WooCommerce, Medusa.js, or custom headless architectures, we optimize every interaction from catalog discovery to one-click payment and automated order fulfillment."
  ],
  closingCopy:
    "Deliver frictionless shopping experiences, eliminate checkout drop-offs, and scale transaction volume with engineered reliability.",
};


export const ecommerceBusinessMarkets = {
  eyebrow: "BY SELLING MODEL",
  h2: "Ecommerce Development for Your Selling Model",
  intro:
    "A direct-to-consumer fashion brand requires completely different speed, catalog navigation, and merchandising architecture than a high-volume B2B portal or a multi-location retailer. We tailor every build to your commerce dynamics.",
  cards: [
    {
      title: "DTC & Consumer Lifestyle Brands",
      description:
        "Fast, visual storefronts engineered for impulse discovery, mobile conversion, subscription retention, and seamless social commerce checkout.",
      visitorQuestion: "Is this shopping experience fast, smooth, and trustworthy on my phone?",
      focus: [
        "Fast mobile pages & one-click checkout",
        "Rich product bundles, upsells & subscriptions",
        "Social proof, customer reviews & UGC gallery feeds",
      ],
      link: "/industries/retail",
      linkText: "Ecommerce for retail brands →",
      image: ecommerceImg,
      imageAlt: "Direct to consumer lifestyle brand ecommerce store",
    },
    {
      title: "Healthcare & Clinic Stores",
      description:
        "Specialized product and treatment package sales with prescription verification, practitioner-recommended collections, and privacy-focused checkout.",
      visitorQuestion: "Can I safely purchase practitioner-recommended products and treatments online?",
      focus: [
        "Prescription & consultation intake workflows",
        "Service package vouchers & gift cards",
        "Privacy-focused customer account profiles",
      ],
      link: "/industries/dental-marketing-agency",
      linkText: "Healthcare & clinic ecommerce →",
      image: dentalImg,
      imageAlt: "Healthcare clinic product and treatment ecommerce checkout",
    },
    {
      title: "B2B & Wholesale Portals",
      description:
        "Custom pricing tiers, bulk order matrices, net-payment terms, gated wholesale catalogs, and seamless integration with existing ERP and inventory software.",
      visitorQuestion: "Can we purchase on our corporate terms with tiered pricing and automated reordering?",
      focus: [
        "Custom tiered pricing by customer account",
        "Quick CSV order pads & request-a-quote modes",
        "ERP, CRM & inventory bidirectional sync",
      ],
      link: "/services/erp-crm-integrations",
      linkText: "ERP & CRM integrations →",
      image: b2bImg,
      imageAlt: "B2B wholesale portal with corporate accounts and tiered pricing",
    },
    {
      title: "Multi-Location & Omnichannel Retailers",
      description:
        "Connecting physical store inventory to online ordering with click-and-collect, local warehouse routing, and unified point-of-sale customer history.",
      visitorQuestion: "Is this item in stock at my nearest branch, and can I pick it up today?",
      focus: [
        "Click & collect (BOPIS) & store inventory lookup",
        "Location-based warehouse fulfillment routing",
        "Unified online & POS customer loyalty sync",
      ],
      link: "/industries/retail",
      linkText: "Omnichannel retail solutions →",
      image: localImg,
      imageAlt: "Omnichannel retail store with store locator and click and collect",
    },
  ],
};
