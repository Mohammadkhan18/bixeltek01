// data/dammam-ecommerce.ts
//
// FORMAT: same keys as data/hyderabad-ecommerce.ts (seo, hero, underperform, local, india, scope, process, measure,
// why, proof, faq, finalCta, personas, flags). No new key, so no component change. `local.areasIntro` and
// `local.areas` stay empty. NOTE: the key `india` is kept because the component reads it, but on this page it carries
// the SAUDI checkout / tax / delivery block (see F8).
//
// THIS IS A SAUDI PAGE, NOT AN INDIA PAGE WITH A NEW CITY. Everything India-specific is gone:
//   UPI, COD return-rate figures from ClickPost, GST/HSN, FSSAI, India's E-Commerce Rules amendment, DPDP, GI names.
//   Replaced with: mada, Apple Pay, STC Pay, Tamara / Tabby, 15% VAT and ZATCA e-invoicing, the Saudi E-Commerce Law
//   and the Ministry of Commerce's store checks, National Address, SFDA / SASO, PDPL, Arabic RTL, Sunday-Thursday week.
//
// WHAT MAKES THIS PAGE DAMMAM
//   - THE BUYER: Eastern Province shoppers (Dammam, Khobar, Dhahran, Qatif, Jubail) who compare you with Noon and
//     Amazon.sa, pay with Apple Pay or mada, and judge a store by its Arabic and by whether it shows VAT-inclusive prices.
//   - THE TRADE: Dammam's port and industrial areas mean a real B2B / contractor buyer, not only retail.
//   - THE CALENDAR: Ramadan, Eid Al-Fitr, Eid Al-Adha, Saudi National Day (23 Sep), White Friday, Founding Day (22 Feb).
//   - POSITIONING: Dammam is SERVED from Hyderabad. No Dammam office, team or client is claimed. Saudi time (UTC+3) is
//     2.5 hours behind IST, so the page says "overlapping working day", NOT "same time zone".
//
// RULES USED (same as every earlier page)
//   - "we / our" = Bixeltek, "you / your" = the reader. Problem -> fix -> next step in every block.
//   - No invented testimonials, ratings, client counts, prices, timelines or mock stats.
//   - Every outside number carries its source and what it measured. Regulation is flagged, never legal advice.
//   - No guarantees of sales, rankings or ROAS. Guerr and OMA are Bixeltek's own case studies, reused unchanged.
//
// KEYWORD PLAN (volumes NOT verified: check Keyword Planner / Semrush / Search Console, English AND Arabic)
//   Primary   ecommerce website development in Dammam
//             -> seo.title, seo.description, hero.h1, local.intro, why.intro, faq (first question), finalCta.body
//   Secondary ecommerce website development company in Dammam (why.intro, faq) · Shopify development company in Dammam ·
//             WooCommerce development company Dammam · custom ecommerce development Saudi Arabia · Arabic ecommerce website
//             development Saudi Arabia · B2B ecommerce website Dammam (local) · online store development Dammam (scope) ·
//             ecommerce website cost in Saudi Arabia (faq)
//   Arabic    تطوير متجر إلكتروني الدمام · تصميم متجر إلكتروني الدمام (supportingTerms; check volumes before adding to body)
//   SERP note: Clutch lists about 15 Shopify firms for all of Saudi Arabia, and local directories show only a handful of
//   Dammam ecommerce agencies, several of them India-headquartered. The Dammam query looks less crowded than Delhi or
//   Bangalore, so a specific, honest page has a real chance. Counts NOT printed.
//
// SOURCES CHECKED 24 Dec 2026 (header only unless stated)
//   - Ministry of Commerce, 18 Aug 2025: its store evaluation covered ten criteria, including documenting the store on the
//     Saudi Business Center platform, a return / exchange / refund policy on the homepage, and the CR number and licences
//     on the homepage. Ministry of Commerce, 29 Mar 2023: the Business platform (business.sa) replaces Maroof for
//     documenting stores. Several trade sites still say "Maroof", so the page says "documented with the Ministry".
//   - Tamimi (law firm): an e-commerce site must disclose the provider's name, address, contact details, CR number and
//     tax number if registered. PRINTED in general terms only.
//   - SAMA (2025): e-payments were 85% of total retail payments. PRINTED once, with what it measured (all retail, not only online).
//   - ZATCA, 24 Jul 2026 (and KPMG 29 Jul 2026): wave 25 of e-invoicing phase 2 covers taxpayers with VAT-subject revenue above
//     SAR 187,500 in 2022-2025, to integrate with Fatoora by 1 Feb 2027. PRINTED in the FAQ with a re-check note.
//   - MSC / MEDLOG (16 Feb 2026) and Mawani deals: new logistics zones at King Abdulaziz Port, Dammam. Used only as
//     "Dammam's port and logistics zones", no figures.
//   - Baymard: global cart abandonment figure, same as every other page (via shared/india-ecommerce-facts.ts).
// NOT USED because unverified, one-provider or inconsistent: payment-share percentages (Antom's estimate: wallets 40%, debit
// 19%, COD 8%) and a blog claim that 72% of shoppers pay COD (they conflict), market-size and growth figures, any COD
// return rate for Saudi Arabia, any carrier named as serving a Dammam address, any claim of Aramco or other named clients.

import type { EcommerceCityPage } from "../types";
import { FACTS } from "../shared/india-ecommerce-facts";

export const dammamEcommerce: EcommerceCityPage = {
  city: "Dammam",
  slug: "saudi-arabia/dammam/ecommerce-development",

  /* ───────────── SEO ───────────── */
  seo: {
    title: "Ecommerce Website Development in Dammam | Bixeltek",
    description:
      "Ecommerce website development in Dammam with Arabic RTL, mada, Apple Pay, Tamara and VAT-ready invoices. Shopify, WooCommerce and custom stores.",
    url: "https://bixeltek.com/saudi-arabia/dammam/ecommerce-development",
    breadcrumb: [
      { label: "Home", href: "/" },
      { label: "Dammam", href: "/saudi-arabia/dammam" },
      { label: "Ecommerce Development", href: "/saudi-arabia/dammam/ecommerce-development" },
    ],
    parentHref: "/services/ecommerce-development",
    primaryKeyword: "ecommerce website development in Dammam",
    secondaryKeywords: [
      "ecommerce website development company in Dammam",
      "Shopify development company in Dammam",
      "WooCommerce development company Dammam",
      "custom ecommerce development Saudi Arabia",
      "Arabic ecommerce website development Saudi Arabia",
      "B2B ecommerce website Dammam",
      "online store development Dammam",
      "ecommerce website cost in Saudi Arabia",
    ],
    supportingTerms: [
      "Arabic RTL online store",
      "mada and Apple Pay checkout",
      "Tamara and Tabby installments",
      "ZATCA e-invoice ecommerce",
      "National Address delivery",
      "Eastern Province online store",
      "تطوير متجر إلكتروني الدمام",
      "تصميم متجر إلكتروني الدمام",
    ],
    schema: { service: true, faq: true, breadcrumb: true, localBusiness: true },
  },

  /* ───────────── 1 · HERO ───────────── */
  hero: {
    eyebrow: "ECOMMERCE DEVELOPMENT · DAMMAM",
    h1: "Ecommerce Website Development in Dammam Built for How Saudi Customers Pay and Receive",
    highlight: "Dammam",
    body: [
      "Your customer in Dammam or Khobar is holding her phone, ready to pay with Apple Pay or mada, and expects the order at her door. She also notices things you may not: whether the Arabic reads like it was written for her, whether the price already includes VAT, and whether your page tells her when it will arrive. If she has to message you for a bank account number or an IBAN, she will often buy the same thing from Noon or Amazon.sa.",
      "We serve Dammam businesses from our base in Hyderabad, and Saudi time is only two and a half hours behind ours, so your working day and ours overlap. We build Arabic-first online stores with mada, Apple Pay, STC Pay and Tamara or Tabby installments, National Address delivery fields, VAT-ready invoices and a design that holds up in Ramadan, at Eid and on White Friday. Whether you’re opening your first online store, selling to contractors across the Eastern Province or replacing a site that is costing you orders, we start with how you sell, then choose the platform.",
    ],
    cta: { label: "Get In Touch", source: "dmm-ecom-hero" },
    secondaryCta: { label: "See What We Build", source: "dmm-ecom-hero-secondary" },
    supportingLine: ["Shopify", "WooCommerce", "Custom Ecommerce", "Arabic RTL", "mada & Apple Pay", "Ecommerce SEO"],
    trustLine: "We work with businesses across India, North America and Saudi Arabia",
  },

  /* ───────────── 2 · WHERE YOU LOSE ORDERS ───────────── */
  underperform: {
    eyebrow: "WHICH ONE IS YOURS?",
    h2: "What is costing your Dammam store its orders?",
    body: [
      "Spending more on ads won’t help a store that makes a ready buyer hesitate at the last step. Find the problem below that sounds like yours, then see what we would change.",
    ],
    cta: { label: "Review My Current Store", source: "dmm-ecom-underperform" },
    stat: {
      value: 70,
      suffix: "%",
      label: "average documented cart abandonment rate (about 7 in 10 carts)",
      source: "Baymard Institute",
      sourceNote: "Average of 50 studies, 2006–2025 · page updated 28 Oct 2026. Optional: hide if the stat block is not rendered.",
    },
    globalReasons: FACTS.baymard.reasons.map((r) => `${r.label} (${r.value})`),
    globalNote:
      "Baymard’s reasons come from US shoppers who abandoned a cart, not from people who were only browsing. Use them as a checklist for your own checkout, not as a forecast for Saudi Arabia.",
    indiaFrictions: [
      {
        title: "“My Arabic pages look translated, and the layout breaks when I mix English product names.”",
        text: "A shopper reads a stiff translation as a store that doesn’t know her. We write product and checkout copy in natural Arabic, build the layout right to left from the start, and test mixed lines (Arabic text with Latin brand names, numbers and phone numbers) on real phones before you launch.",
      },
      {
        title: "“Customers reach checkout and can’t find mada, Apple Pay or Tamara.”",
        text: "A buyer who can’t pay the way she usually pays leaves. We connect mada, Apple Pay, STC Pay and cards through a Saudi-licensed gateway, and add Tamara or Tabby installments on the product page where the amount justifies it. Whether you can use each depends on your merchant approval and the provider’s terms.",
      },
      {
        title: "“I take orders by bank transfer and chase screenshots.”",
        text: "Matching transfer screenshots to orders eats your evening, and the buyer waits for you to confirm. We replace the screenshot with an instant online payment, and an order that moves to “paid” by itself, so your team packs the order instead of checking a banking app.",
      },
      {
        title: "“COD orders get refused, and cash collection is a headache.”",
        text: "If your buyers expect cash on delivery, we keep it, but we add a confirmation message, a limit for first-time buyers and a small incentive to pay online. Where your carrier supports pay-on-arrival by card or QR, we offer that too. We don’t quote a Saudi return rate, because we haven’t found a reliable one.",
      },
      {
        title: "“The courier can’t find the address, so the parcel goes back.”",
        text: "Eastern Province districts, compounds and new developments are easy to mis-type. We add a National Address short-address field, a map pin and a notes field for gate or villa details, so the driver has something better than “near the mosque”.",
      },
      {
        title: "“Noon and Amazon.sa take my customers, and Ramadan week breaks my site.”",
        text: "Marketplaces will always bring discovery, but they own the buyer and set the price race. We build your own store beside your listings, with bundles, gift options and reorder links, and set stock limits, last-order dates and a load check before Ramadan, Eid and White Friday, so your best weeks don’t become your worst.",
      },
    ],
  },

  /* ───────────── 3 · WHAT YOU SELL ───────────── */
  local: {
    eyebrow: "BUILT AROUND WHAT YOU SELL",
    h2: "The Eastern Province buys a lot of different things online",
    intro:
      "From abayas and oud to industrial parts and car accessories, Dammam’s sellers face different buyers and different rules. Good ecommerce website development in Dammam starts with your product and your customer, not a template translated into Arabic.",
    categories: [
      {
        icon: "gem",
        title: "Oud, perfume, bukhoor and gifting",
        text: "Your buyer can’t smell the product, so doubt decides. We build rich Arabic and English descriptions with scent notes, sample or travel sizes, gift wrapping, a gift message and an Eid delivery cut-off. Perfumes are regulated as cosmetics in many markets, so please confirm with an adviser what applies to you before you list them.",
      },
      {
        icon: "shirt",
        title: "Abayas, thobes and modest fashion",
        text: "A buyer wants to know the length, fabric and fit before she pays. We add size charts with real measurements, fabric and care details, made-to-measure forms and a clear return policy, and we plan the order cut-off that still delivers before Eid.",
      },
      {
        icon: "utensils",
        title: "Dates, Saudi coffee, sweets and hampers",
        text: "Freshness and gifting decide this category, and summer heat in the Eastern Province makes shipping harder. We set up weight and box variants, hamper builders, bulk and corporate orders, and delivery-date promises that suit your packing and your carrier. Food sellers have SFDA duties, so please confirm your licence and labelling with an adviser.",
      },
      {
        icon: "boxes",
        title: "Industrial, safety and contractor supply",
        text: "Dammam’s port and industrial areas mean many of your buyers are companies, not shoppers. We build a B2B ecommerce website for Dammam suppliers with product specifications, request-for-quote forms, purchase-order upload, account pricing, VAT invoices and repeat order lists, so a buyer doesn’t phone for a quote that you answer by email two days later.",
      },
      {
        icon: "rocket",
        title: "Car parts, accessories and electronics",
        text: "A buyer needs to know it fits. We build make, model and year finders for parts, warranty and installation-booking fields, and Tamara or Tabby installments for bigger tickets. Electronics sold in the Kingdom need to meet Saudi standards, so please confirm certification with your adviser.",
      },
      {
        icon: "store",
        title: "Home, kids and showrooms with a shop",
        text: "If you have a showroom in Dammam or Khobar, let buyers order online and collect in store, or get delivery to the districts you serve. Bulky items need volume-based shipping and delivery appointments, and we keep your shop and online stock visible together, as far as your systems allow.",
      },
    ],
    areasIntro: "",
    areas: [],
    confirm:
      "No GI, size or ranking claim is made for any Saudi product or market. SFDA (food, cosmetics, supplements), SASO / conformity rules for electronics and toys, and any licence for perfume or herbal products were NOT researched in depth, so the page only tells sellers to confirm theirs with an adviser.",
  },

  /* ───────────── 4 · CHECKOUT AND DELIVERY ───────────── */
  india: {
    eyebrow: "SAUDI-READY COMMERCE",
    h2: "Payment, VAT and delivery that work the Saudi way",
    intro:
      "Saudi buyers already pay digitally: SAMA reported that e-payments were 85% of total retail payments in 2025 (all retail, not only online). If your store doesn’t match how they pay, receive and expect to be invoiced, they will go elsewhere. We settle these details with you before we design anything.",
    items: [
      {
        icon: "wallet",
        title: "Your buyer wants mada, Apple Pay or STC Pay, and maybe installments",
        text: "We integrate mada, Apple Pay, STC Pay and cards through a Saudi-licensed gateway such as Moyasar, HyperPay, Tap or PayTabs, and Tamara or Tabby where you qualify. Approval, fees and settlement terms are set by your provider. We test declined, pending and 3-D Secure flows as well as successful payments.",
      },
      {
        icon: "shield",
        title: "You offer cash on delivery and want fewer refusals",
        text: "We switch COD on only where your carrier collects cash, and add order confirmation, a cap for new buyers and a prepaid incentive. Where the carrier supports pay-on-arrival by card or QR, we make that an option, so the driver isn’t carrying cash.",
      },
      {
        icon: "truck",
        title: "Your buyer wants to know when it will arrive in Dammam, Khobar or Dhahran",
        text: "We capture the National Address short address and a map pin, show delivery areas, fees and estimated dates before payment, and connect the carriers you agree with us. Same-day or next-day options appear only where your carrier actually offers them.",
      },
      {
        icon: "receipt",
        title: "You need VAT-ready invoices and, soon, e-invoicing",
        text: "We show prices as your adviser confirms, issue invoices with the fields and QR code your setup requires, and plan the link to ZATCA’s Fatoora platform if you fall into an e-invoicing wave. Please confirm VAT and e-invoicing duties with your accountant.",
      },
      {
        icon: "bell",
        title: "You keep fielding “where is my order?” messages",
        text: "We send order, dispatch and delivery updates by WhatsApp, SMS or email in Arabic or English, with the buyer’s consent. Provider rules apply, and you can see exactly what each message says.",
      },
      {
        icon: "route",
        title: "A return or refund turns into a complaint",
        text: "The Ministry of Commerce looks for a visible return, exchange and refund policy on the store’s homepage. We publish yours in Arabic and English and configure the workflow your platform supports, so buyers know what happens next and your team doesn’t have to explain it again.",
      },
    ],
    confirm:
      "Only list gateways, carriers and messaging integrations Bixeltek currently supports and has agreed to deliver. Never imply a provider’s approval is guaranteed. VAT presentation, e-invoicing scope and the exact consumer return rights under the E-Commerce Law were NOT printed as rules, because they depend on the client. Do not name a carrier as serving a Dammam address.",
  },

  /* ───────────── 5 · WHAT YOU GET ───────────── */
  scope: {
    eyebrow: "WHAT YOU GET",
    h2: "An Arabic-first store, and the order desk behind it",
    intro:
      "Online store development in Dammam covers more than the pages your customer sees. We plan the storefront and the systems your team uses once the order arrives.",
    items: [
      {
        icon: "store",
        title: "A right-to-left storefront that feels native",
        text: "Problem: a left-to-right theme flipped to Arabic leaves icons, sliders and prices in the wrong place. We design Arabic first, with RTL layouts, Arabic typography and an English version that mirrors it, so neither language feels like a copy.",
      },
      {
        icon: "layers",
        title: "A bilingual catalogue with Arabic-aware search",
        text: "Problem: a shopper types a word with a different alef or ta marbuta than your catalogue uses, and the search finds nothing. We structure your categories and attributes in both languages and add Arabic normalisation and synonyms, so people find the product however they spell it.",
      },
      {
        icon: "wallet",
        title: "A checkout built around Saudi payment habits",
        text: "Problem: a buyer who wants Apple Pay faces a card form, and a buyer who wants installments can’t see them. We put wallets and Tamara or Tabby where the buyer decides, keep guest checkout, and test payment, retry and COD paths.",
      },
      {
        icon: "package",
        title: "Orders, stock and carrier labels in one place",
        text: "Problem: orders land in WhatsApp, a spreadsheet and a courier portal, and stock is wrong by Friday. We set up an order desk for review, packing, labels and refunds, with stock that updates automatically. Links to your accounting or ERP system depend on the APIs available.",
      },
      {
        icon: "boxes",
        title: "A B2B portal for contractors and procurement teams",
        text: "Problem: every quote starts with an email and ends in a PDF. We add buyer accounts, price tiers, minimum quantities, request-for-quote, purchase-order upload, credit terms you control and reorder lists.",
      },
      {
        icon: "plug",
        title: "Integrations and migration from your current platform",
        text: "Problem: the same order is keyed into three systems, and moving to a new store could wipe the search traffic you’ve built. We connect supported payment, shipping, accounting and CRM tools, and migrate products, customers and orders with redirects from your old URLs.",
      },
    ],
    note: "Photography, bulk Arabic copywriting, paid ads and ongoing SEO are quoted separately, so you know what your launch price covers.",
    cta: { label: "Discuss My Store Requirements", source: "dmm-ecom-scope" },
  },

  /* ───────────── 6 · HOW WE WORK ───────────── */
  process: {
    eyebrow: "HOW A PROJECT RUNS",
    h2: "From the way you sell today to a store ready before your season",
    intro:
      "You’ll know what we’re building, what we need from you and what you’re approving. We work with you remotely from Hyderabad, around your Sunday-to-Thursday week, and plan backwards from Ramadan, Eid, National Day or White Friday.",
    steps: [
      {
        title: "We learn how you sell and what to show",
        text: "You walk us through how orders arrive now and who buys. We also note your commercial registration and tax status, because they decide what the store has to display.",
        get: "A summary of your order flow, buyers and store disclosure needs.",
      },
      {
        title: "We agree the platform and scope",
        text: "You get a written scope, our platform recommendation with the reasons, a timeline counted back from your peak and an estimate. Optional extras are priced separately.",
        get: "A written scope, platform choice and peak-aligned timeline.",
      },
      {
        title: "We design Arabic first",
        text: "You approve the Arabic product, cart and checkout screens on a phone before we build. The English version follows from them.",
        get: "Approved Arabic-first mobile screens and English layouts.",
      },
      {
        title: "We build, connect and test real orders",
        text: "We load your catalogue, connect the agreed gateway, carrier, accounting and messaging tools, and test mada, Apple Pay, failed payments, installments, COD and VAT invoices in Arabic and English.",
        get: "A tested bilingual staging store with verified payment and VAT flows.",
      },
      {
        title: "We launch, train your team and review",
        text: "After launch we train your staff, agree support and use real store data to decide what to fix first.",
        get: "Staff training, live handover and post-launch review.",
      },
    ],
    cta: { label: "Talk Through My Ecommerce Project", source: "dmm-ecom-process" },
  },

  /* ───────────── 7 · FROM FIRST CLICK TO ORDER ───────────── */
  measure: {
    eyebrow: "FROM FIRST VISIT TO DELIVERY",
    h2: "Six moments when a Saudi shopper decides to stay or go",
    intro:
      "Buyers rarely leave because of one big failure. They leave because one step is a little harder than it should be. We plan each moment, then measure it.",
    items: [
      { title: "1. Arrive", text: "The page loads quickly on mobile data and opens in Arabic or English, whether the click came from Snapchat, Instagram, Google or a link on WhatsApp." },
      { title: "2. Read", text: "Natural Arabic, clear specifications, photos and a visible price, with VAT shown the way you’ve confirmed with your adviser." },
      { title: "3. Verify", text: "Your business details, return policy and contact channels are easy to find, which also matters under Saudi e-commerce rules." },
      { title: "4. Pay", text: "Apple Pay, mada, STC Pay or installments are one tap away, with the total clear before the buyer commits." },
      { title: "5. Receive", text: "Updates in Arabic or English tell the buyer when to expect the parcel, and a clean address helps the driver find the door." },
      { title: "6. Return", text: "Easy reorders, saved addresses and consent-based reminders bring buyers back for the next occasion." },
    ],
    note: "We set up analytics for product views, add-to-cart, checkout steps and completed orders, subject to your consent set-up and platform access. You see where buyers leave, and we agree the first fixes together. We don’t promise a conversion rate.",
  },

  /* ───────────── WHY BIXELTEK ───────────── */
  why: {
    eyebrow: "WHY BIXELTEK",
    h2: "Why Dammam businesses choose Bixeltek for their online store",
    intro:
      "Many agencies can translate a template into Arabic. Fewer start by asking how your customers pay, what your store has to show under Saudi rules and how an order reaches a compound in Khobar. If you’re shortlisting an ecommerce website development company in Dammam, ask exactly that. It is how we approach ecommerce website development in Dammam, and we do it remotely from Hyderabad.",
    pillars: [
      {
        icon: "route",
        title: "We start with your customer, not a template",
        text: "We look at how your buyers find you, how they pay and what makes them hesitate, then design the store around those moments.",
      },
      {
        icon: "layers",
        title: "Arabic-first, not Arabic-added",
        text: "We design in Arabic and RTL from the first screen, and write and test the English version to match, so neither language feels bolted on.",
      },
      {
        icon: "wallet",
        title: "Saudi payments tested the way buyers use them",
        text: "mada, Apple Pay, STC Pay, installments and COD are all run as test orders, including the declined and pending cases.",
      },
      {
        icon: "shield",
        title: "We raise the rules before you launch",
        text: "E-Commerce Law disclosures, VAT and e-invoicing, SFDA, product standards and data protection all shape what your pages say. We flag them early, and you confirm the final requirements with your adviser.",
      },
      {
        icon: "package",
        title: "The order desk is planned with the storefront",
        text: "Stock, carriers, labels and accounting links are part of the plan from the first call, so launch day isn’t when you find out they’re missing.",
      },
      {
        icon: "rocket",
        title: "Remote, with hours that overlap yours, and a full stack behind it",
        text: "We’re 2½ hours ahead of Saudi time, with shared designs, test builds and written updates in between. The same team has built a custom Medusa commerce backend with mobile apps and a 2,000-product WooCommerce catalogue.",
      },
    ],
    askTitle: "Six questions to ask any developer on your shortlist",
    askList: [
      "Can you show me an Arabic checkout you’ve built, tested on a phone?",
      "Which payment methods and installment providers will you connect, and what do I need to apply for?",
      "What does my store have to display under Saudi e-commerce rules, and who confirms that?",
      "How will VAT invoices and ZATCA e-invoicing be handled if they apply to me?",
      "Who owns the domain, the store account, the code and my customer data?",
      "What does support cost after launch, and what does it cover?",
    ],
    closingNote:
      "We don’t promise sales, rankings or ad returns. What we commit to is a written scope, straight advice and a store built so you can see what is working and fix what isn’t.",
    cta: { label: "Plan My Ecommerce Website", source: "dmm-ecom-why" },
  },

  /* ───────────── PROOF ───────────── */
  proof: {
    eyebrow: "OUR WORK",
    h2: "See how we build a connected commerce experience",
    caseStudy: {
      client: "Guerr Clothing",
      imageKey: "guerr",
      challenge:
        "Guerr Clothing needed to sell direct to customers, with secure checkout and one place to see sales and orders.",
      delivered:
        "We built Android and iOS apps on a custom Medusa commerce backend, with OTP checkout, Razorpay payments, abandoned-cart recovery, affiliate workflows and a custom admin panel.",
      chips: ["Custom commerce backend", "Android + iOS", "Razorpay", "OTP checkout", "Affiliate workflows", "Custom admin"],
      link: { label: "Read the Guerr Case Study", href: "/case-studies/guerr-clothing-case-study" },
    },
    additionalCaseStudies: [
      {
        client: "OMA Computer Systems",
        imageKey: "oma",
        challenge:
          "OMA Computer Systems needed to bring a 2,000+ product IT and computer hardware catalogue online with structured categories and product discovery.",
        delivered:
          "We built a scalable WordPress and WooCommerce store launching with 2,000+ products, structured categories, product filters, comparison, wishlist and cart functionality.",
        chips: ["WordPress", "WooCommerce", "2,000+ Products", "Product Filters", "Comparison & Wishlist"],
        link: { label: "Read the OMA Computers Case Study", href: "/case-studies/oma-computers-ecommerce-website-case-study" },
      },
    ],
    testimonialsTitle: "",
    testimonials: [],
    toAdd: "Add approved client testimonials when available.",
  },

  /* ───────────── FAQ ───────────── */
  faq: {
    eyebrow: "BEFORE YOU DECIDE",
    h2: "Still Got Any Questions?",
    items: [
      {
        q: "How do I choose a company for ecommerce website development in Dammam?",
        a: "Look past the portfolio screenshots. Ask whether the Arabic is designed right to left from the start, which Saudi payment methods and installment providers they connect, what your store must show under Saudi rules, how invoices and VAT are handled and how they protect your search traffic if you’re moving platforms. We start with those questions, then recommend a platform.",
      },
      {
        q: "Do you have an office in Dammam?",
        a: "No. We’re a Hyderabad team and we work with Saudi businesses remotely. Saudi time is 2½ hours behind ours, so our working days overlap, and we send shared designs, test builds and written updates throughout the project.",
      },
      {
        q: "How much does an ecommerce website cost in Saudi Arabia?",
        a: "There isn’t one price. Platform, catalogue size, Arabic and English content, design, payment and carrier integrations, B2B features and migration all change the figure. Send us what you sell and how orders reach you, and we’ll give you a written scope and estimate.",
      },
      {
        q: "How long does it take to build an online store?",
        a: "A focused Shopify store with a small catalogue can go live much sooner than a custom build with account pricing and system links. We give you dates after we’ve agreed the scope, counted back from your next peak, such as Ramadan or White Friday.",
      },
      {
        q: "Shopify, WooCommerce or a custom build?",
        a: "Shopify suits most first stores that want managed hosting. WooCommerce suits content-led sites and teams that want control. Custom suits unusual pricing, B2B ordering or deep system links. If a Saudi-built platform such as Salla or Zid suits you better, we’ll tell you honestly. We compare the options against your needs and tell you which we’d choose.",
      },
      {
        q: "Do I need a commercial registration and to document my store before I sell online?",
        a: "Generally yes, for a business selling online. The Ministry of Commerce has said online stores should be documented through the Saudi Business Center’s Business platform (which replaced Maroof for this purpose), and that has been a check in its store evaluations. Requirements depend on who you are and what you sell, so please confirm yours with an adviser or the Ministry.",
      },
      {
        q: "What does my store have to show customers?",
        a: "The E-Commerce Law expects a store to disclose who is selling: the seller’s name, address, contact details, commercial registration number and tax number if registered. The Ministry’s August 2025 evaluation also looked for a return, exchange and refund policy and the registration number on the homepage. We build those fields and pages, and you confirm the wording with your adviser.",
      },
      {
        q: "Does ZATCA e-invoicing apply to my store?",
        a: "It depends on your VAT-subject revenue. ZATCA announced on 24 July 2026 that wave 25 of the integration phase covers taxpayers whose VAT-subject revenue exceeded SAR 187,500 in 2022, 2023, 2024 or 2025, with integration with Fatoora due by 1 February 2027, and ZATCA notifies each wave in advance. Please confirm your position with your accountant. We plan the invoice fields and the link with you.",
      },
      {
        q: "Which payment methods should I offer?",
        a: "Most Saudi stores start with mada, Apple Pay and cards, and add STC Pay and Tamara or Tabby installments where the basket size suits. Cash on delivery stays useful for some audiences. We connect the methods your gateway approves and advise which ones are worth the fees for your products.",
      },
      {
        q: "Should I offer cash on delivery?",
        a: "If your buyers expect it, yes, but it has a cost: refused parcels, cash handling and slower settlement. We add confirmation, order limits and an incentive to pay online, and offer pay-on-arrival by card or QR where your carrier supports it.",
      },
      {
        q: "Will my store work properly in Arabic?",
        a: "Yes. We design Arabic and right-to-left first, write natural product and checkout copy, and test mixed Arabic and English lines, numbers and phone numbers on real phones. Each language adds content, so agree early who writes and approves it.",
      },
      {
        q: "How do I stop deliveries failing on addresses?",
        a: "We add a National Address short-address field, a map pin and a notes field for gate, villa or compound details, and validate the delivery area before payment. Better data going in means fewer failed first attempts.",
      },
      {
        q: "I sell food, supplements or cosmetics. What should I know?",
        a: "These categories are regulated, usually by the Saudi Food and Drug Authority, and product pages must carry the right declarations. We add the licence, batch, expiry and ingredient fields your adviser confirms. We haven’t researched the current rules for each category, so please confirm them before listing.",
      },
      {
        q: "I sell electronics, toys or other regulated goods. Is there anything special?",
        a: "Products sold in the Kingdom may have to meet Saudi standards and conformity requirements. We add certification and warranty fields to the product page, and you confirm with your adviser what applies to your goods.",
      },
      {
        q: "How do you handle customer data and privacy?",
        a: "We collect only what the store needs, ask for consent where you message buyers, and plan data handling with your adviser against the Personal Data Protection Law. Where a provider stores data outside the Kingdom, we flag it to you so you can take advice.",
      },
      {
        q: "Can I sell to Bahrain or the rest of the GCC?",
        a: "Yes, in principle. Shipping zones, customs, VAT and currency differ by country, so we plan each market with you and your carrier. Please confirm customs and tax treatment with your adviser before you open a new market.",
      },
      {
        q: "Should I sell on Noon or Amazon.sa, or build my own store?",
        a: "You don’t have to choose. Marketplaces bring discovery, but they own the customer and set the fee and price pressure. Your own store gives you control over your brand, bundles and repeat buyers, and we build it to sit beside your listings.",
      },
      {
        q: "Can you move my store without losing Google traffic?",
        a: "We map every old URL to its new page, set up redirects and watch your traffic after launch. That cuts avoidable losses, but nobody can promise rankings stay the same.",
      },
      {
        q: "Do I need a mobile app as well?",
        a: "Get the mobile website right first. An app makes sense once buyers return often enough to justify one. See our mobile app development in Dammam.",
        link: { label: "Mobile App Development in Dammam", href: "/saudi-arabia/dammam/mobile-app-development" },
      },
      {
        q: "Who owns the store and my customer data?",
        a: "You should hold your domain, store account and customer data. Before work begins, we agree in writing who owns the code and design and which third-party licences apply.",
      },
      {
        q: "Can you promise me sales?",
        a: "No, and be wary of anyone who does. Products, prices, photography, delivery and marketing all matter. We build the store, show you where buyers drop off and help you decide what to fix.",
      },
    ],
  },

  /* ───────────── FINAL CTA ───────────── */
  finalCta: {
    eyebrow: "LET’S PLAN YOUR STORE",
    h2: "Ready to sell to the Eastern Province online?",
    body: "Tell us what you sell, who buys it and how orders reach you today. For ecommerce website development in Dammam, we’ll come back with a platform recommendation, the first features worth building and a route to launch before your next peak.",
    cta: { label: "Plan My Ecommerce Website", source: "dmm-ecom-final" },
    contacts: [
      { label: "Call: +91 91000 32301", href: "tel:+919100032301" },
      { label: "WhatsApp", href: "https://wa.me/919100032301" },
      { label: "Email: hello@bixeltek.com", href: "mailto:hello@bixeltek.com" },
    ],
    footerLine: "Bixeltek · Ecommerce Website Development · Serving Dammam from Hyderabad, India",
  },

  /* ───────────── RELATED, SOURCES, LAYOUT, FLAGS ───────────── */
  personas: {
    eyebrow: "Who we build for",
    h2: "Online stores for the way the Eastern Province sells.",
    intro:
      "From Dammam showrooms and fashion labels to industrial suppliers and gifting brands, we shape the store around your products and the people who buy them.",
    items: [
      {
        icon: "store",
        who: "Showrooms and retailers in Dammam and Khobar",
        start: "Bring your catalogue online with clear VAT-inclusive pricing, click-and-collect and delivery to the districts you serve.",
      },
      {
        icon: "shopping-bag",
        who: "Abaya, modest fashion and fragrance brands",
        start: "Launch Arabic-first product pages with size charts, made-to-measure forms, gift options and Eid cut-offs.",
      },
      {
        icon: "factory",
        who: "Industrial, safety and contractor suppliers",
        start: "Set up buyer accounts, request-for-quote, purchase-order upload, price tiers and VAT invoices.",
      },
      {
        icon: "utensils",
        who: "Dates, coffee, sweets and catering businesses",
        start: "Configure box and weight variants, hamper builders, delivery windows and corporate orders.",
      },
      {
        icon: "stethoscope",
        who: "Clinics, pharmacies and wellness brands",
        start: "Present clear specifications, the right declarations and an easy repeat-order flow on mobile.",
      },
      {
        icon: "building-2",
        who: "Furniture, home and building-material sellers",
        start: "Handle volume-based shipping, delivery appointments and clear terms for large items.",
      },
      {
        icon: "rocket",
        who: "Startups and direct-to-consumer brands",
        start: "Test new launches with fast Arabic storefronts, installments and analytics you can act on.",
      },
      {
        icon: "briefcase-business",
        who: "Corporate gifting and procurement portals",
        start: "Manage role-based ordering, VAT invoicing workflows and links to your ERP or CRM.",
      },
    ],
  },

  flags: [
    { id: "F1", kind: "CONFIRM", where: "hero, why, faq", note: "Dammam is SERVED from Hyderabad. No Dammam office, team or client is claimed. Saudi time is UTC+3 and India is UTC+5:30, so the page says the working days overlap, not that the time zone is the same. Also confirm Bixeltek can work around a Sunday-to-Thursday week (process intro)." },
    { id: "F2", kind: "CONFIRM", where: "underperform", note: "Baymard (70.22%, 50 studies, updated 28 Oct 2026) is a global US-shopper figure from shared/india-ecommerce-facts.ts. Re-check before publishing. No India-specific figure (ClickPost) is used on this page, and no Saudi COD return rate is quoted because none was found." },
    { id: "F3", kind: "CONFIRM", where: "faq", note: "Store documentation: the Ministry of Commerce (29 Mar 2023) named the Business platform (Saudi Business Center) as the approved route, replacing Maroof, while many trade sites still say Maroof. Re-check the Ministry’s current wording. The August 2025 store evaluation criteria were taken from the Ministry’s news page." },
    { id: "F4", kind: "CONFIRM", where: "india, faq", note: "ZATCA wave 25 (announced 24 Jul 2026): VAT-subject revenue above SAR 187,500 in 2022-2025, integrate by 1 Feb 2027. Waves change, so re-check zatca.gov.sa before publishing. VAT presentation and consumer return rights are deliberately not stated as rules." },
    { id: "F5", kind: "CONFIRM", where: "india, scope", note: "Confirm which Saudi gateways (Moyasar, HyperPay, Tap, PayTabs), mada, Apple Pay, STC Pay, Tamara and Tabby integrations, and which carriers Bixeltek can deliver. Never imply provider approval is guaranteed." },
    { id: "F6", kind: "CONFIRM", where: "scope, faq", note: "Confirm Arabic RTL design, Arabic search normalisation, and WhatsApp and SMS messaging capability. The FAQ mentions Salla and Zid only as platforms Bixeltek will point you to if they suit better. Confirm that is acceptable." },
    { id: "F7", kind: "CONFIRM", where: "local, faq", note: "SFDA, SASO or conformity rules, perfume and cosmetic licensing and PDPL details were NOT researched in depth. The page only tells sellers to confirm theirs. Have an adviser state any rule before stronger wording is added." },
    { id: "F8", kind: "CONFIRM", where: "india", note: "The data key `india` is reused for the Saudi checkout, tax and delivery block because the component reads that key. Consider renaming it to `market` across all city files." },
    { id: "F9", kind: "CONFIRM", where: "seo, faq", note: "Slug and internal URLs (/saudi-arabia/dammam, /saudi-arabia/dammam/mobile-app-development, /services/ecommerce-development, the Guerr and OMA case studies) are assumed from the earlier Saudi pages and were NOT checked in src/app. Keyword volumes, including the two Arabic terms, also remain to be checked." },
    { id: "F11", kind: "TO ADD", where: "proof", note: "Guerr Clothing and OMA Computer Systems case studies are linked. A Saudi client story would be stronger. Add approved client testimonials when available." },
  ],
};

export default dammamEcommerce;