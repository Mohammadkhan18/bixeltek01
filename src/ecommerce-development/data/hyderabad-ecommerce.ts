// data/hyderabad-ecommerce.ts
// Voice: "we" = Bixeltek, "you" = the business owner. Every section: problem, fix, next step.
// REMOVED: signals (merged into underperform), measure (merged into process), why (merged into proof),
// plus invented testimonials, rating, brand count and the "+38%" mock stat.
//
// KEYWORDS (volumes not checked; verify in Keyword Planner)
// Primary:   ecommerce website development in Hyderabad
// Secondary: ecommerce website development company in Hyderabad, Shopify development Hyderabad,
//            WooCommerce developers Hyderabad, online store for sarees / jewellery / food business,
//            B2B ecommerce website Hyderabad, ecommerce website cost in Hyderabad

import type { EcommerceCityPage } from "../types";

export const hyderabadEcommerce: EcommerceCityPage = {
  city: "Hyderabad",
  slug: "india/hyderabad/ecommerce-development",

  seo: {
    title: "Ecommerce Website Development in Hyderabad | Bixeltek",
    description:
      "Losing orders to chat replies, failed payments or COD returns? We build Shopify, WooCommerce and custom online stores for your Hyderabad business.",
    url: "https://bixeltek.com/india/hyderabad/ecommerce-development",
    breadcrumb: [
      { label: "Home", href: "/" },
      { label: "Hyderabad", href: "/hyderabad" },
      { label: "Ecommerce Development", href: "/india/hyderabad/ecommerce-development" },
    ],
    parentHref: "/services/ecommerce-development",
  },

  hero: {
    eyebrow: "Online stores for Hyderabad businesses",
    h1: "Ecommerce website development in Hyderabad",
    highlight: "Hyderabad",
    body: [
      "Are you still confirming prices, stock and addresses one chat at a time? We build you an online store that takes the order, collects the payment and tells your team what to pack.",
      "Whether you are launching your first store or replacing one that holds you back, we start with how your customers buy and how you deliver.",
    ],
    cta: { label: "Plan My Online Store", source: "hyd-ecom-hero" },
    supportingLine: ["Shopify", "WooCommerce", "Custom stores", "UPI & COD", "Shipping & GST", "Ecommerce SEO"],
    trustLine: "We work with businesses across India, North America and Saudi Arabia",
    floating: {
      placeholder: true, // sample UI values only
      product: { name: "Pochampally Ikat Saree", price: "₹4,299", tag: "New arrival" },
      checkout: { title: "Pay securely", methods: ["UPI", "Cards", "COD"], total: "₹4,299" },
      order: { label: "Order #1042", status: "Packed · Ships today" },
    },
  },

  // Renamed h1 -> h2 (one H1 per page). Update the type and component to match.
  underperform: {
    eyebrow: "Sound familiar?",
    h2: "Where is your store losing orders?",
    body: [
      "More ads will not fix a store that loses buyers at checkout. Find your problem below and see what we would do about it.",
    ],
    cta: { label: "Review My Current Store", source: "hyd-ecom-underperform" },
    stat: {
      value: 70, suffix: "%",
      label: "average documented cart abandonment rate",
      source: "Baymard Institute",
      sourceNote: "Analysis of 50 studies · page updated 28 Oct 2026",
    },
    globalReasons: [
      "Your buyer sees extra costs too late",
      "Your delivery feels too slow",
      "Your buyer doubts the payment is safe",
      "You force them to create an account",
      "Your checkout asks too much",
    ],
    indiaFrictions: [
      { title: "“My day goes in replying to orders.”", text: "We give your buyers a catalogue with prices, stock and payment, so you only step in when they need you." },
      { title: "“My COD parcels keep coming back.”", text: "One courier platform, ClickPost, reported 37.51% of COD orders returned on its network in FY2026, against 5.28% of prepaid. We add OTP checks, COD limits and prepaid rewards for you." },
      { title: "“Payments fail and buyers disappear.”", text: "We show a clear retry option and another way to pay, so your buyer can finish the order." },
      { title: "“Marketplaces own my customers.”", text: "We build your own store beside your listings, so you can bring buyers back directly." },
      { title: "“People cannot find my products.”", text: "We write and structure your category and product pages around what your buyers search for." },
      { title: "“My current store is slow and hard to update.”", text: "We review it first and tell you plainly whether to fix it or rebuild it." },
    ],
  },

  local: {
    eyebrow: "What you can build",
    h2: "Which online store does your Hyderabad business need?",
    intro: "Pick the one closest to what you sell.",
    categories: [
      { icon: "gem", title: "Jewellery, pearls and lac bangles store", text: "Your buyer cannot touch the piece. We build zoomable photos, size guides, material and certificate details, and clear return terms." },
      { icon: "shirt", title: "Saree, handloom and boutique store", text: "Tired of sending photos on request? We give you filters by fabric, colour and price, made-to-order options and room to tell your Pochampally ikat story." },
      { icon: "utensils", title: "Sweets, pickle, masala and snack store", text: "Freshness matters to your buyer. We set up delivery areas, dispatch days, weight-based shipping and repeat orders. Please confirm your FSSAI duties with an adviser." },
      { icon: "boxes", title: "Wholesale and B2B ordering portal", text: "Stop retyping rate lists. Your dealers log in, see their price, meet minimum quantities, request quotes and reorder." },
      { icon: "rocket", title: "D2C and wellness brand store", text: "Need repeat buyers? We build subscriptions, bundles and offers you can test without rebuilding your store." },
      { icon: "store", title: "Local retail store with pickup", text: "Let your nearby buyers order online and collect from your shop, or get delivery within the pincodes you choose." },
    ],
    areasIntro: "We are based in Hyderabad. Sell in one neighbourhood or ship across India: we set up delivery around you.",
    areas: ["Hitech City", "Gachibowli", "Banjara Hills", "Kukatpally", "Secunderabad"],
    confirm: "Use service-area wording only. Confirm features offered for each store type.",
  },

  platform: {
    eyebrow: "Choosing your platform",
    h2: "Shopify, WooCommerce or custom: which suits you?",
    intro: "You do not need the biggest platform. We match it to your products, your team and your budget.",
    platforms: [
      {
        id: "shopify", name: "Shopify",
        bestFor: "You want to launch quickly and not manage servers.",
        strengths: "Hosting and security are handled for you, with many ready apps.",
        watchOut: "You pay plan and app fees. Shopify Payments is not offered in India, so you use another gateway and may pay a Shopify transaction fee.",
        link: { id: "L1", label: "Shopify store development", href: "/services/ecommerce-development/shopify" },
      },
      {
        id: "woocommerce", name: "WooCommerce",
        bestFor: "You want WordPress content and more control.",
        strengths: "WooCommerce takes no platform fee on your orders, and you control your hosting and data.",
        watchOut: "Your store needs hosting, updates and security care.",
        link: { id: "L2", label: "WooCommerce development", href: "/services/ecommerce-development/woocommerce" },
      },
      {
        id: "custom", name: "Custom / headless",
        bestFor: "You have unusual pricing, B2B rules or deep system connections.",
        strengths: "We build around your rules, for your website and app.",
        watchOut: "You invest more to build and maintain it.",
      },
    ],
    guerrNote: "For Guerr, our own clothing brand, we used a custom Medusa backend for the apps, admin and affiliates. You may not need that much, and we will tell you.",
    confirm: "Check the Shopify India payment and fee statement before publishing.",
  },

  india: {
    eyebrow: "Checkout and delivery",
    h2: "Make it easy for your buyer to pay and receive",
    intro: "We plan this with you before we design anything.",
    items: [
      { icon: "wallet", title: "Your buyer wants to pay by UPI", text: "We connect UPI, cards and net banking through a gateway such as Razorpay, PayU or Cashfree." },
      { icon: "truck", title: "Your buyer asks “when will it arrive?”", text: "We show pincode availability, delivery estimates and charges before payment." },
      { icon: "receipt", title: "You need proper invoices", text: "We set up GST details and HSN codes. Please confirm your tax duties with your accountant." },
      { icon: "bell", title: "You keep getting “where is my order?” calls", text: "We send your buyers updates by email, SMS or WhatsApp." },
    ],
    confirm: "Keep only the gateways, courier and WhatsApp integrations you have delivered.",
  },

  scope: {
    eyebrow: "What you get",
    h2: "Everything your store needs to take and fulfil orders",
    intro: "Your scope may include:",
    items: [
      { icon: "database", title: "A catalogue you can manage", text: "Add products, variants and offers yourself." },
      { icon: "smartphone", title: "Mobile-first design", text: "Your buyers can browse and pay comfortably on a phone." },
      { icon: "package", title: "Stock and order dashboard", text: "See what to pack, ship and refund." },
      { icon: "plug", title: "Connections", text: "Link your accounting, ERP or CRM where those systems allow it." },
      { icon: "search", title: "SEO foundations", text: "Help search engines read your products.", link: { label: "SEO services in Hyderabad", href: "/seo-agency-hyderabad" } },
      { icon: "route", title: "Safe migration", text: "Move your products, customers and orders, with redirects to protect your rankings." },
    ],
    note: "We quote photography, bulk content and ads separately.",
    cta: { label: "Discuss My Store", source: "hyd-ecom-scope" },
  },

  process: {
    eyebrow: "How we work",
    h2: "Your store in five steps",
    intro: "You approve each step before we move on.",
    steps: [
      { n: "01", icon: "search", title: "Tell us the problem", text: "You show us how you sell today. We give you a scope and platform advice." },
      { n: "02", icon: "smartphone", title: "See the design", text: "You review your product, cart and checkout screens on a phone." },
      { n: "03", icon: "plug", title: "We build", text: "We load your catalogue and connect payments and shipping." },
      { n: "04", icon: "rocket", title: "Test and launch", text: "We test real orders, COD, taxes and messages with you." },
      { n: "05", icon: "gauge", title: "Improve", text: "We track where your buyers drop off and agree what to fix next." },
    ],
    cta: { label: "Share My Catalogue", source: "hyd-ecom-process" },
  },

  cost: {
    eyebrow: "Cost and timeline",
    h2: "What will your ecommerce website cost in Hyderabad?",
    intro: "It depends on what you need. You pay to build your store and then to run it.",
    buildTitle: "What changes your price",
    buildFactors: [
      { title: "Your platform", text: "A themed store costs less effort than a custom one." },
      { title: "Your catalogue", text: "More products and variants take longer to set up." },
      { title: "Your design", text: "Custom layouts add work." },
      { title: "Your connections", text: "Each system or migration needs building and testing." },
    ],
    runTitle: "What you pay after launch",
    runText: "Plan for these from the start.",
    runItems: ["Hosting or subscription", "Payment fees", "Shipping", "Paid apps", "Maintenance", "Marketing"],
    noPromise: "We give you a price and timeline after we understand your scope.",
    sendTitle: "Send us these for a useful estimate:",
    sendList: ["Number of products", "How you take orders now", "Payment and delivery needs", "Your existing store", "Target launch date"],
    cta: { label: "Get My Store Estimate", source: "hyd-ecom-cost" },
  },

  proof: {
    eyebrow: "Our work",
    h2: "See how we built commerce apps for Guerr",
    caseStudy: {
      client: "Guerr (Bixeltek’s own brand)",
      challenge: "We needed to sell direct, with secure checkout and one place to see sales.",
      delivered: "We built Android and iOS apps on a custom Medusa backend, with OTP checkout, Razorpay, abandoned-cart recovery, affiliate workflows and an admin panel.",
      chips: ["Medusa", "Android + iOS", "Razorpay", "OTP checkout", "Custom admin"],
      link: { label: "Read the Guerr case study", href: "/case-studies/guerr-clothing-case-study" },
    },
    testimonialsTitle: "What clients say",
    testimonials: [], // hide this block until you have approved client quotes
    toAdd: "A client Shopify or WooCommerce store with a verified result.",
  },

  faq: {
    eyebrow: "FAQ",
    h2: "Questions about your online store",
    items: [
      { q: "I sell on WhatsApp and Instagram. Do I need a website?", a: "If replying to orders eats your day or you miss messages, a store will help. You can keep both channels and send buyers to your store to pay." },
      { q: "Should I offer cash on delivery?", a: "Offer it if your buyers expect it. We can help you limit risk with OTP checks, order limits and prepaid rewards." },
      { q: "Do I need GST registration to sell online?", a: "It depends on your goods, turnover and where you sell. Please ask your accountant." },
      { q: "Can you move my store without losing my Google rankings?", a: "We map your old links to new ones and monitor your traffic. Some movement can still happen." },
      { q: "Should I build a mobile app too?", a: "Usually start with your store. Consider an app once your buyers return often.", link: { label: "mobile app development in Hyderabad", href: "/india/hyderabad/mobile-app-development" } },
      { q: "Who owns my store and customer data?", a: "You own your domain, store account and customer data. Code and design ownership terms are agreed in writing before work begins." },
      { q: "Can you guarantee my sales?", a: "No. Your products, prices and marketing all matter. We show you what is working and what to improve." },
    ],
  },

  finalCta: {
    eyebrow: "Start here",
    h2: "What is stopping you from selling online?",
    body: "Tell us what you sell and where orders get stuck. We will suggest your platform and first step.",
    cta: { label: "Plan My Online Store", source: "hyd-ecom-final" },
    contacts: [
      { label: "+91 91000 32301", href: "tel:+919100032301" },
      { label: "WhatsApp", href: "https://wa.me/919100032301" },
      { label: "hello@bixeltek.com", href: "mailto:hello@bixeltek.com" },
    ],
    footerLine: "Bixeltek · Hyderabad, India · Ecommerce website development",
  },

  flags: [
    { id: "F1", kind: "CONFIRM", where: "platform", note: "Shopify India payments and fees." },
    { id: "F2", kind: "CONFIRM", where: "india / local", note: "Integrations and features actually offered." },
    { id: "F3", kind: "CONFIRM", where: "underperform", note: "Re-check Baymard and ClickPost figures; keep attribution." },
    { id: "F4", kind: "TO ADD", where: "proof", note: "Client store, approved testimonials." },
  ],
};

export default hyderabadEcommerce;