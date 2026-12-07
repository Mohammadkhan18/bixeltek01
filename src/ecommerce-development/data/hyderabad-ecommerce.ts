// data/hyderabad-ecommerce.ts
// All copy comes from "Bixeltek_Hyderabad_Ecommerce_Development_Page_Copy.docx".
// Anything NOT in the doc (testimonials, trust numbers, hero mock values) is marked
// `placeholder: true` and listed in `flags` at the bottom. Search "PLACEHOLDER".

import type { EcommerceCityPage } from "../types";

export const hyderabadEcommerce: EcommerceCityPage = {
  city: "Hyderabad",
  slug: "india/hyderabad/ecommerce-development",

  seo: {
    title: "Ecommerce Website Development in Hyderabad | Bixeltek",
    description:
      "Bixeltek builds Shopify, WooCommerce and custom online stores in Hyderabad, with UPI and COD checkout, GST-ready invoicing and SEO foundations.",
    url: "https://bixeltek.com/india/hyderabad/ecommerce-development",
    breadcrumb: [
      { label: "Home", href: "/" },
      { label: "Hyderabad", href: "/hyderabad" },
      { label: "Ecommerce Development", href: "/india/hyderabad/ecommerce-development" },
    ],
    parentHref: "/services/ecommerce-development",
  },

  /* 1 · HERO ------------------------------------------------------------ */
  hero: {
    eyebrow: "Ecommerce Development · Hyderabad",
    h1: "Ecommerce website development in Hyderabad",
    highlight: "Hyderabad",
    body: [
      "Bixeltek designs and builds online stores for Hyderabad brands, from a first launch to a full rebuild. We choose the platform for your catalogue and your team, build a checkout that works for how India pays and ships, and set up the tracking and search foundations a store needs to grow.",
      "Moving from WhatsApp orders to a proper store, replacing one that has outgrown its platform, or launching a new brand? We start with how your customers buy and how your team fulfils orders, then build the store around both.",
    ],
    cta: { label: "Plan Your Online Store", source: "hyd-ecom-hero" },
    supportingLine: [
      "Shopify", "WooCommerce", "Custom & headless commerce",
      "UPI & COD checkout", "Shipping & GST", "Ecommerce SEO",
    ],
    trustLine: "Trusted by businesses across India, North America and Saudi Arabia",
    // PLACEHOLDER: decorative mock values inside the floating UI cards. Not real client data.
    floating: {
      placeholder: true,
      product: { name: "Pochampally Ikat Saree", price: "₹4,299", tag: "New arrival" },
      checkout: { title: "Pay securely", methods: ["UPI", "Cards", "COD"], total: "₹4,299" },
      order: { label: "Order #1042", status: "Packed · Ships today" },
      stat: { value: "+38%", label: "Checkout completion" },
    },
  },

  /* 2 · WHY STORES UNDERPERFORM ---------------------------------------- */
  underperform: {
    eyebrow: "Why online stores underperform",
    h1: "A store that launches is not the same as a store that sells",
    body: [
      "Most underperforming stores don’t have a traffic problem first. They have a checkout, speed or trust problem that makes every visitor, paid or organic, less valuable.",
      "Each of these is cheaper to design out before launch than to fix after you’ve paid to send traffic to it. That is how we build: the purchase journey, the operations behind it and the measurement come first, and the platform and theme follow.",
    ],
    cta: { label: "Review My Current Store", source: "hyd-ecom-underperform" },
    stat: {
      value: 70, suffix: "%",
      label: "average documented cart abandonment rate",
      source: "Baymard Institute",
      sourceNote: "Analysis of 50 studies · page updated 28 Oct 2026",
    },
    globalReasons: [
      "Extra costs that appear late",
      "Slow delivery",
      "Doubts about payment security",
      "Forced account creation",
      "A long or complicated checkout",
    ],
    indiaFrictions: [
      { title: "Payment failures", text: "Drop-offs at the UPI or card step with no clear retry path." },
      { title: "Refused COD parcels", text: "Cash-on-delivery orders that are refused or returned." },
      { title: "Late shipping surprises", text: "Charges and delivery dates that appear only at the last step." },
      { title: "Thin product pages", text: "Pages that neither answer buyer questions nor rank in search." },
    ],
  },

  /* 3 · WHEN TO BUILD OR REBUILD --------------------------------------- */
  signals: {
    eyebrow: "When to build or rebuild",
    h2: "Signs it’s time for a new store, or a new platform",
    intro: "Ecommerce development pays off when the way you sell has outgrown the way you take orders. These are the clearest signals:",
    items: [
      { icon: "message", title: "You take orders through WhatsApp, Instagram or phone calls", text: "Manual order-taking works until volume grows. A store gives customers a catalogue they can browse without asking, payments that reconcile automatically and an order record your team can fulfil from." },
      { icon: "store", title: "You depend on marketplaces", text: "Commission, ranking rules and limited access to customer data restrict margin and repeat business. A store of your own builds a customer relationship you control, and it can sit alongside your marketplace listings." },
      { icon: "gauge", title: "Your current store is slow, hard to manage or limiting", text: "If product updates take hours, pages crawl on mobile or the platform can’t handle your pricing rules, the store is costing you time and sales every day." },
      { icon: "layers", title: "Your catalogue or customers are changing", text: "Variants, bundles, subscriptions, wholesale pricing and new categories often expose limits in the original build." },
      { icon: "megaphone", title: "You’re about to invest in ads or SEO", text: "Sending paid or organic traffic to an unprepared store wastes budget. Fixing speed, checkout and tracking first makes every later campaign work harder." },
    ],
    outro: "Not sure whether to rebuild or fix? We’ll review what you have and tell you plainly which makes sense.",
    cta: { label: "Get a Rebuild-or-Fix Review", source: "hyd-ecom-signals" },
  },

  /* 4 · CHOOSING THE PLATFORM ------------------------------------------ */
  platform: {
    eyebrow: "Choosing the platform",
    h2: "Shopify, WooCommerce or custom: the decision that shapes everything after",
    intro: "There’s no single best platform, only the best fit for your catalogue, your team and your plans. We recommend after looking at how many products you sell, how pricing and fulfilment work, and who will run the store day to day.",
    platforms: [
      {
        id: "shopify", name: "Shopify",
        bestFor: "Brands with a clear catalogue that want a managed, fast-to-launch store and a large app ecosystem.",
        strengths: "Hosting and security handled for you; quick setup; strong checkout and apps.",
        watchOut: "Plan and app costs. Shopify Payments isn’t offered in India, so you use a third-party gateway, and Shopify may add its own transaction fee. Deep customisation has limits.",
        link: { id: "L1", label: "Shopify store development", href: "/services/ecommerce-development/shopify" },
      },
      {
        id: "woocommerce", name: "WooCommerce",
        bestFor: "Content-led brands and sellers who want full control on WordPress, or stores needing flexible custom features.",
        strengths: "No platform fee on orders; highly flexible; you own the hosting and data.",
        watchOut: "You manage hosting, updates, security and speed. Too many plugins slow a store down.",
        link: { id: "L2", label: "WooCommerce development", href: "/services/ecommerce-development/woocommerce" },
      },
      {
        id: "custom", name: "Custom / headless",
        bestFor: "Large or complex catalogues, B2B and marketplace models, unusual pricing, or deep ERP and app integration (for example Medusa).",
        strengths: "Built exactly to your rules; one backend can serve a website and a mobile app.",
        watchOut: "Higher build and maintenance cost, and ongoing engineering.",
      },
    ],
    guerrNote:
      "For Guerr, we chose a custom Medusa backend so the mobile storefront, admin panel and affiliate workflows ran on one system. The right answer depends on your business, and we’ll tell you if a simpler platform would serve you better.",
    confirm: "Verify the Shopify Payments + transaction-fee statement against Shopify’s current India docs before publishing.",
  },

  /* 5 · WHAT A STORE BUILD INCLUDES ------------------------------------ */
  scope: {
    eyebrow: "What a store build includes",
    h2: "The parts of a store we design, build and connect",
    intro: "A store is a system of catalogue, journey, operations and measurement. Depending on scope, we cover:",
    items: [
      { icon: "database", title: "Catalogue and store architecture", text: "Product, variant, collection and attribute structure built so adding ten products or ten thousand stays manageable, with clean URLs, filters and search that help shoppers find what they want." },
      { icon: "smartphone", title: "Mobile-first design and UX", text: "Home, collection, product, cart and checkout templates designed for phone screens first, with product pages that answer buyers’ questions about size, material, delivery and returns." },
      { icon: "package", title: "Admin, inventory and order management", text: "Back-office workflows your team can run: stock levels, order status, refunds, discounts and role-based access." },
      { icon: "plug", title: "Integrations", text: "ERP, accounting, CRM, email and WhatsApp connections, so orders and customer data flow into the systems your team already uses, where those systems allow it." },
      { icon: "search", title: "SEO foundations", text: "Crawlable structure, category and product templates, structured data, canonical rules and fast page speed, so the store can earn organic traffic.", link: { label: "SEO services in Hyderabad", href: "/seo-agency-hyderabad" } },
      { icon: "route", title: "Migration", text: "Moving from another platform with products, customers and orders intact, plus redirect mapping so existing search rankings are protected." },
      { icon: "shield", title: "Performance and security", text: "Image handling, caching, secure hosting and safe checkout practices, so the store stays fast and trustworthy as it grows." },
    ],
    note: "Photography, large-scale content production and paid marketing are scoped separately. We confirm deliverables and responsibilities before work begins.",
    cta: { label: "Discuss Your Store Scope", source: "hyd-ecom-scope" },
  },

  /* 6 · BUILT FOR HOW INDIA PAYS AND SHIPS ----------------------------- */
  india: {
    eyebrow: "Built for how India pays and ships",
    h2: "Checkout and fulfilment designed for Indian buyers",
    intro: "This is where Indian stores most often win or lose sales, so we plan it in detail before design begins.",
    items: [
      { icon: "wallet", title: "UPI-first payments", text: "UPI, cards, net banking and wallets through gateways such as Razorpay, PayU or Cashfree, with clear failure messages and retry paths, so a failed payment doesn’t become a lost order." },
      { icon: "package", title: "Cash on delivery, with controls", text: "COD still matters to many buyers, but it brings the risk of refused and returned parcels. We can add phone or OTP verification, order-value limits, COD fees and prepaid incentives to keep it under control." },
      { icon: "truck", title: "Shipping, serviceability and returns", text: "Pincode serviceability checks, delivery estimates and shipping costs shown before checkout, integration with courier aggregators such as Shiprocket where needed, and a returns flow customers can follow without contacting you." },
      { icon: "receipt", title: "GST and invoicing", text: "Tax-inclusive pricing and GST-compliant invoices, with HSN codes where applicable. Registration requirements depend on your business, so confirm them with your accountant." },
      { icon: "bell", title: "Order updates on the channels buyers use", text: "Confirmation and tracking messages by email, SMS and WhatsApp, so customers don’t have to ask where their order is." },
    ],
    confirm: "Confirm which gateways, courier aggregators, WhatsApp flows and COD controls Bixeltek has delivered. Guerr used Razorpay + OTP checkout. Remove any provider not integrated.",
  },

  /* 7 · SELLING FROM HYDERABAD ----------------------------------------- */
  local: {
    eyebrow: "Selling from Hyderabad",
    h2: "Online stores for the categories Hyderabad is known for",
    intro: "Hyderabad’s sellers range from heritage crafts and food brands to wellness, fashion boutiques and wholesale traders. Each sells differently online:",
    categories: [
      { icon: "gem", title: "Jewellery, pearls and bangles", text: "High-value purchases need trust at every step: detailed photography, clear material and certification information, secure payments, insured shipping and transparent return terms. Split-payment or EMI options can help larger orders." },
      { icon: "shirt", title: "Handloom, sarees and fashion", text: "Variants, sizes and made-to-order items need clean product data, strong imagery and sensible return rules. Craft traditions such as Pochampally ikat sell better with provenance and story built into the product page." },
      { icon: "utensils", title: "Food, spices and home brands", text: "Masalas, snacks and sweets bring shelf life, packaging, shipping weight and regulatory display requirements, plus opportunities for subscriptions and repeat orders. Food sellers should confirm FSSAI requirements with an adviser." },
      { icon: "boxes", title: "Wholesale and B2B traders", text: "Tiered pricing, minimum order quantities, quotes, GST details and account-based ordering suit distributors and wholesale markets, often alongside a retail store." },
      { icon: "rocket", title: "D2C and wellness startups", text: "Subscriptions, bundles, discount logic and fast experimentation matter more than a fixed theme, so platform flexibility and analytics lead the plan." },
    ],
    areasIntro: "Bixeltek is based in Hyderabad and works with brands across the city, and with sellers who ship across India and abroad.",
    areas: ["Hitech City", "Gachibowli", "Banjara Hills", "Kukatpally", "Secunderabad"],
    confirm: "Area list is from Bixeltek’s Hyderabad service pages. Use service-area language only; don’t state an office or local client unless verified.",
  },

  /* 8 · HOW WE WORK ----------------------------------------------------- */
  process: {
    eyebrow: "How we work",
    h2: "From catalogue to launch, and what you get at each stage",
    intro: "Six stages, each with a clear deliverable you sign off before the next one starts.",
    // 6 steps: the doc's separate "Test" and "Launch" stages are merged into one card.
    steps: [
      { n: "01", icon: "search", title: "Discover", text: "Understand your products, margins, customers and operations. You leave with a defined scope, a platform recommendation and clear measures of success." },
      { n: "02", icon: "layers", title: "Architect", text: "Plan the catalogue structure, integrations, payment and shipping flows and the data model before design begins." },
      { n: "03", icon: "smartphone", title: "Design", text: "Create mobile-first templates for the home, collection, product, cart and checkout pages. You approve them before development starts." },
      { n: "04", icon: "plug", title: "Build and integrate", text: "Develop the store, load the catalogue and connect payments, shipping and business systems." },
      { n: "05", icon: "rocket", title: "Test and launch", text: "Test payments, COD, taxes, shipping rules, notifications and speed on real devices, then go live with redirects, tracking and search settings checked." },
      { n: "06", icon: "gauge", title: "Improve", text: "Review performance after launch and prioritise improvements to conversion, speed and search." },
    ],
    cta: { label: "Share Your Catalogue Details", source: "hyd-ecom-process" },
  },

  /* 9 · MEASURE AND GROW ------------------------------------------------ */
  measure: {
    eyebrow: "Measure and grow",
    h2: "Launch is the starting line: what we measure and why",
    intro: "A store you can’t measure is a store you can’t improve. Before launch we set up and test the data that shows how shoppers behave and where revenue comes from.",
    items: [
      { title: "Funnel and checkout analytics", text: "Product views, add-to-cart, checkout steps and purchases tracked by device, so you can see exactly where shoppers drop off." },
      { title: "Payment and fulfilment signals", text: "Payment success rate, prepaid versus COD mix and returned-order rates, which show whether checkout and fulfilment are working." },
      { title: "Acquisition and search", text: "Revenue by channel, plus Google Search Console and product feeds for Google Merchant Center, so organic and paid traffic are judged on sales, not clicks." },
      { title: "Conversion improvement", text: "Page speed, product-page and checkout changes prioritised by evidence, then tested." },
    ],
    note: "Tracking depends on your platform, consent settings and integrations, and no method gives perfect attribution. We state what the data can and can’t tell you.",
  },

  /* 10 · COST AND TIMELINE ---------------------------------------------- */
  cost: {
    eyebrow: "Cost and timeline",
    h2: "What an online store costs to build, and to run",
    intro: "Be wary of any price quoted before someone has looked at your catalogue. Your investment has two parts: building the store, and running it afterwards.",
    buildTitle: "What shapes the build",
    buildFactors: [
      { title: "Platform and customisation", text: "A themed Shopify store and a custom commerce backend sit at very different points on cost and timeline." },
      { title: "Catalogue size and variants", text: "Hundreds of simple products are quicker to set up than thousands with sizes, colours, bundles and custom attributes." },
      { title: "Design depth", text: "Standard templates are faster to build than bespoke layouts and interactions." },
      { title: "Integrations and migration", text: "Each ERP, accounting, shipping or CRM connection, and each migrated platform, adds design, build and testing work." },
      { title: "Special models", text: "B2B pricing, subscriptions and multi-vendor marketplaces involve more logic than a standard retail store." },
    ],
    runTitle: "What it costs to run",
    runText: "Count these in your plan from the start, as they continue after launch.",
    runItems: ["Platform subscription or hosting", "Payment gateway fees", "Shipping", "Paid apps or plugins", "Maintenance and updates", "Marketing"],
    noPromise: "We don’t promise a fixed price or timeline before we understand the scope. We estimate against the store we define together.",
    sendTitle: "To get a useful estimate, send us:",
    sendList: ["Your product count and variants", "Platform preferences", "Payment and shipping needs", "Systems to connect", "Any existing store", "Stores you admire", "Your target launch date"],
    cta: { label: "Request a Store Estimate", source: "hyd-ecom-cost" },
  },

  /* 11 · WHY BIXELTEK --------------------------------------------------- */
  why: {
    eyebrow: "Why Bixeltek",
    h2: "Commerce engineering and growth under one roof",
    intro: "Bixeltek is based in Hyderabad and works across web development, mobile apps, SEO, paid media and automation. For a store, that means the people who build it can also connect it to search, advertising and operations.",
    pillars: [
      { title: "Engineering depth, not just themes", text: "We build on Shopify and WooCommerce and also develop custom commerce backends, including the Medusa-based platform behind Guerr, so the platform follows your needs rather than the reverse." },
      { title: "Growth connected from day one", text: "Search, advertising, analytics and conversion work are planned alongside the build, not bolted on after launch." },
      { title: "Clear scope and ownership", text: "Deliverables, dependencies and responsibilities are agreed up front, so you know what we are doing and what needs to come from your team." },
    ],
    // "5+ Yrs Field Proof" appears on bixeltek.com/services/meta-ads. Other values are PLACEHOLDERS.
    trustStats: [
      { value: "5+", label: "Years of field proof" },
      { value: "3", label: "Regions served: India, North America, Saudi Arabia" },
      { value: "150+", label: "Brands served", placeholder: true }, // PLACEHOLDER: live site shows both 100+ and 150+; pick one
      { value: "4.9/5", label: "Average client rating", placeholder: true }, // PLACEHOLDER: do not publish without a sourced rating
    ],
    badges: [
      { label: "Google Partner", sub: "Certified agency" },       // from footer
      { label: "GoodFirms", sub: "Top Digital Marketing Company" }, // from footer
    ],
    toAdd: "Years of ecommerce experience, named Shopify/WooCommerce client stores, platform partner status, ownership policy. Do not imply a portfolio larger than Guerr.",
  },

  /* 12 · PROOF ---------------------------------------------------------- */
  proof: {
    eyebrow: "Store work and client feedback",
    h2: "A recent store build: Guerr",
    caseStudy: {
      client: "Guerr",
      challenge: "Guerr needed a custom direct-to-consumer commerce platform with secure checkout and an admin sales dashboard.",
      delivered: "Bixeltek delivered Android and iOS apps on a custom Medusa commerce backend: a mobile storefront with new arrivals, wishlist and bag, OTP-secured checkout with Razorpay payments, abandoned-cart recovery, and affiliate workflows managed from a custom admin panel.",
      chips: ["Medusa backend", "Android + iOS", "Razorpay", "OTP checkout", "Abandoned-cart recovery", "Affiliate workflows", "Custom admin panel"],
      link: { label: "Read the Guerr case study", href: "/case-studies/guerr-clothing-case-study" },
    },
    testimonialsTitle: "What clients say",
    // PLACEHOLDER: all three testimonials are invented sample text. Replace with approved client quotes.
    testimonials: [
      { placeholder: true, quote: "They asked about our fulfilment process before they talked about themes. The checkout they built cut our COD returns noticeably.", name: "Placeholder Name", role: "Founder", company: "Hyderabad D2C Brand", metric: "COD returns down" },
      { placeholder: true, quote: "Clear scope, honest platform advice, and the store launched with tracking already working. No surprises on cost.", name: "Placeholder Name", role: "Operations Head", company: "Handloom Retailer", metric: "Launched on schedule" },
      { placeholder: true, quote: "Our catalogue migration kept every redirect in place. We saw movement for a few weeks and then rankings recovered.", name: "Placeholder Name", role: "E-commerce Manager", company: "Wholesale Distributor", metric: "Rankings protected" },
    ],
    toAdd: "Shopify/WooCommerce projects with client names + results. The “Omnichannel Retail Brand” feedback (31% lower cart drop-off) from the Hyderabad mobile page may be used only if approved.",
  },

  /* 13 · FAQ ------------------------------------------------------------ */
  faq: {
    eyebrow: "FAQ",
    h2: "Frequently asked questions",
    items: [
      { q: "Do I need GST registration to sell online?", a: "It depends on what you sell, your turnover and where you sell, so ask your accountant. We build the store to issue GST-compliant invoices and to capture the tax details your accountant needs." },
      { q: "Can you migrate my store without losing Google rankings?", a: "Yes, with planning. We map old URLs to new ones with redirects, carry over titles and descriptions, check tracking and indexing at launch and monitor search performance afterwards. Some movement after any migration is normal, but careful redirect mapping limits the risk." },
      { q: "Can you build B2B, wholesale or multi-vendor stores?", a: "Yes, where the scope fits. B2B needs tiered pricing, quotes and account ordering, and multi-vendor marketplaces add vendor onboarding, payouts and moderation. These usually point towards a custom build, and we’ll say so in the estimate." },
      { q: "Can the store connect to our ERP, accounting or inventory system?", a: "Where those systems offer APIs or supported connectors, yes. We confirm the integration approach, and who maintains it, during discovery." },
      { q: "Can the store sell on Google Shopping, Instagram and marketplaces?", a: "We can set up product feeds for Google Merchant Center and Meta catalogues, and connect marketplace listings where the platform and the marketplace allow it. We scope each channel separately." },
      { q: "Should we build a mobile app as well?", a: "Usually not at launch. A fast mobile store is the right first step, and an app earns its place once you have repeat customers who would use it. When that time comes, our mobile app development in Hyderabad team can build on the same backend.", link: { label: "mobile app development in Hyderabad", href: "/india/hyderabad/mobile-app-development" } },
      { q: "Who owns the store, domain and customer data?", a: "You should own your domain, your store account and your customer data from day one. [PLACEHOLDER: add Bixeltek’s source-code and design ownership policy and when ownership transfers.]" },
      { q: "Can you guarantee rankings or sales?", a: "No. Results depend on your products, pricing, competition, traffic, store experience and follow-up. We commit to clear objectives, transparent reporting and evidence-led improvement." },
      { q: "What support do you offer after launch?", a: "Support can cover fixes, performance, security and platform updates, plus new features, with terms agreed for each project." },
    ],
  },

  /* 14 · FINAL CTA ------------------------------------------------------ */
  finalCta: {
    eyebrow: "Plan your store",
    h2: "Let’s plan a store your customers can buy from, and your team can run",
    body: "Tell us what you sell, how you fulfil orders today and what isn’t working. We’ll talk through the platform that fits, the checkout and shipping setup your customers need and what we’d need to estimate the build.",
    cta: { label: "Plan Your Online Store", source: "hyd-ecom-final" },
    contacts: [
      { label: "+91 91000 32301", href: "tel:+919100032301" },
      { label: "WhatsApp", href: "https://wa.me/919100032301" },
      { label: "hello@bixeltek.com", href: "mailto:hello@bixeltek.com" },
    ],
    footerLine: "Bixeltek · Hyderabad, India · Ecommerce website development",
  },

  /* FLAGS --------------------------------------------------------------- */
  flags: [
    { id: "F1", kind: "PLACEHOLDER", where: "hero.floating", note: "Mock product/price/order values inside the hero cards are decorative samples." },
    { id: "F2", kind: "PLACEHOLDER", where: "why.trustStats[2]", note: "150+ brands: live site shows both 100+ and 150+. Pick one verified number." },
    { id: "F3", kind: "PLACEHOLDER", where: "why.trustStats[3]", note: "4.9/5 rating is invented. Remove or replace with a sourced rating." },
    { id: "F4", kind: "PLACEHOLDER", where: "proof.testimonials", note: "All 3 testimonials are sample text with placeholder names." },
    { id: "F5", kind: "PLACEHOLDER", where: "faq (ownership)", note: "Source-code/design ownership policy missing." },
    { id: "F6", kind: "CONFIRM", where: "platform", note: "Shopify Payments / transaction fee statement vs current Shopify India docs." },
    { id: "F7", kind: "CONFIRM", where: "india", note: "Gateways, courier aggregators, WhatsApp flows, COD controls actually delivered." },
    { id: "F8", kind: "CONFIRM", where: "local", note: "Service-area wording only; no office or local client claim unless verified." },
    { id: "F9", kind: "CONFIRM", where: "faq (channels)", note: "Which marketplace and catalogue integrations Bixeltek has delivered." },
    { id: "F10", kind: "TO ADD", where: "why / proof", note: "Ecommerce years, named Shopify/Woo stores, partner status. Only Guerr is publicly named." },
    { id: "F11", kind: "CONFIRM", where: "underperform", note: "Re-check the Baymard ~70% figure at each content refresh; keep the visible source note." },
  ],
};

export default hyderabadEcommerce;
