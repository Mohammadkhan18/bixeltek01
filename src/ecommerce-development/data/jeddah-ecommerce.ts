// data/jeddah-ecommerce.ts
//
// FORMAT: identical key set to the current hyderabad-ecommerce.ts (EcommerceCityPage):
//   city, slug, seo, hero, underperform, local, india, scope, process, measure, why, proof, faq, finalCta, personas, flags
// The `india` key is kept because the type and component expect it. On this page it carries SAUDI checkout and delivery
// content (mada, Apple Pay, instalments, National Address, VAT). Rename the key only if you rename it in the type.
//
// RULES USED (same as the Meta Ads, Mobile App and Hyderabad ecommerce pages)
//   - "we / our" = Bixeltek, "you / your" = the reader. Problem -> fix -> next step in every block.
//   - POSITIONING: Hyderabad is Bixeltek's home, so this page says "serving Jeddah from Hyderabad". No Jeddah office is claimed.
//   - No invented testimonials, ratings, client counts, prices, timelines or mock stats.
//   - Every outside number carries its source and what it measured. Indian figures (ClickPost COD/RTO) are NOT used here,
//     because they describe Indian D2C parcels and would mislead a Saudi reader.
//   - Regulation is flagged, never given as legal advice: "confirm with your adviser".
//   - No guarantees of sales, rankings or ROAS. Guerr is Bixeltek's OWN brand, never an outside client.
//
// WHAT MAKES THIS A JEDDAH PAGE (not Hyderabad with names swapped)
//   Buyers      Arabic-first, right-to-left; mada / Apple Pay / STC Pay / instalments; COD as a managed option, not the default.
//   Products    Umrah and Hajj gifting, oud and bakhoor, abayas, coffee and dates, Al-Balad traders and port importers.
//   Delivery    National Address short code; Jeddah vs the rest of the Kingdom (Makkah region is ~22% of delivery orders).
//   Rules       E-Commerce Law (7-day return, 15-day delay), store verification, PDPL, VAT and ZATCA e-invoicing, SFDA for food.
//   Peaks       Ramadan, Eid al-Fitr, Dhul Hijjah and Eid al-Adha, Founding Day, National Day, White Friday.
//
// KEYWORD PLAN (volumes NOT verified: check Keyword Planner / Semrush / Search Console, in English AND Arabic)
//   Primary   ecommerce website development in Jeddah
//             -> seo.title, seo.description, hero.h1, local.intro, why.intro, faq (first question), finalCta.body
//   Secondary ecommerce website development company in Jeddah (why.intro, faq) · Shopify development company in Jeddah
//             · WooCommerce development company Jeddah · custom ecommerce development Saudi Arabia · B2B ecommerce website
//             Jeddah (local) · online store development Jeddah (scope) · ecommerce website cost in Saudi Arabia (faq)
//             · ecommerce SEO Jeddah (faq, measure)
//   Arabic    supportingTerms carry three Arabic queries. Verify spelling and volume with a native speaker and Search Console.
//
// SOURCES CHECKED 23–24 Dec 2026
//   Baymard (via shared facts) · SAMA (e-payments share of retail payments, 2025) · Arab News / Transport General Authority
//   (delivery orders Q1 2026) · Arab News (King Abdulaziz Airport 2025) · CMS Law (E-Commerce Law; PDPL) · Salla help centre
//   (merchant duties, secondary source) · KPMG (ZATCA Wave 25) · Saudi Gazette (Tawakkalna store verification, 13 Oct 2026)
//   · Shopify Help Centre (Shopify Payments country list) · Quiqup (National Address, a courier's blog: verify).
// NOT USED because unverified or old: mada transaction totals (Oct 2024 only), Checkout.com "COD down 64%" (wording unclear),
//   any Jeddah ecommerce market size, Umrah visitor totals (page failed to load), port TEU records (2023), Saudi COD return rates.

import type { EcommerceCityPage } from "../types";
import { FACTS } from "../shared/india-ecommerce-facts";

export const jeddahEcommerce: EcommerceCityPage = {
  city: "Jeddah",
  slug: "saudi-arabia/jeddah/ecommerce-development",

  /* ───────────── SEO ───────────── */
  seo: {
    // 50 chars
    title: "Ecommerce Website Development in Jeddah | Bixeltek",
    // ≈ 153 chars
    description:
      "Ecommerce website development in Jeddah for fashion, oud, food and B2B. Arabic RTL stores with mada, Apple Pay, instalments and VAT-ready invoices.",
    url: "https://bixeltek.com/saudi-arabia/jeddah/ecommerce-development",
    breadcrumb: [
      { label: "Home", href: "/" },
      { label: "Jeddah", href: "/jeddah" },
      { label: "Ecommerce Development", href: "/saudi-arabia/jeddah/ecommerce-development" },
    ],
    parentHref: "/services/ecommerce-development",
    primaryKeyword: "ecommerce website development in Jeddah",
    secondaryKeywords: [
      "ecommerce website development company in Jeddah",
      "Shopify development company in Jeddah",
      "WooCommerce development company Jeddah",
      "custom ecommerce development Saudi Arabia",
      "B2B ecommerce website Jeddah",
      "online store development Jeddah",
      "ecommerce website cost in Saudi Arabia",
      "ecommerce SEO Jeddah",
    ],
    supportingTerms: [
      "تصميم متجر إلكتروني في جدة",
      "تطوير متاجر إلكترونية جدة",
      "Arabic RTL ecommerce website",
      "mada and Apple Pay checkout",
      "Tabby and Tamara instalments",
      "oud and bakhoor online store",
      "abaya online store",
      "VAT invoice ecommerce Saudi Arabia",
    ],
    schema: { service: true, faq: true, breadcrumb: true, localBusiness: true },
  },

  /* ───────────── 1 · HERO ───────────── */
  hero: {
    eyebrow: "ECOMMERCE DEVELOPMENT · JEDDAH",
    h1: "Ecommerce Website Development in Jeddah Built for Arabic-First Buyers",
    highlight: "Jeddah",
    body: [
      "Your best customers are already looking for you: the family in Al-Rawdah choosing an abaya before Eid, the visitor who wants oud to carry home, the importer near the port reordering stock by voice note. If each of them has to ask for the price, wait for a reply and send a bank transfer, some will buy from the store that lets them tap Apple Pay.",
      "We serve Jeddah from Hyderabad, and we build around how your buyers pay and receive here: Arabic right-to-left pages with English alongside, mada and Apple Pay at checkout, instalments where your provider approves them, delivery to a National Address, and stock that holds when Ramadan, Eid or White Friday brings the rush. Whether you’re moving a shop online, launching a brand or replacing a store that holds you back, we start with how you sell, then choose the platform.",
    ],
    cta: { label: "Get In Touch", source: "jed-ecom-hero" },
    secondaryCta: { label: "Explore What We Build", source: "jed-ecom-hero-secondary" },
    supportingLine: ["Shopify", "WooCommerce", "Custom Ecommerce", "B2B Ordering", "mada & Apple Pay", "Arabic RTL"],
    trustLine: "We work with businesses across India, North America and Saudi Arabia",
  },

  /* ───────────── 2 · WHERE YOU LOSE ORDERS ───────────── */
  underperform: {
    eyebrow: "SOUND FAMILIAR?",
    h2: "Where is your Jeddah store losing buyers before checkout?",
    body: [
      "More ads and more traffic won’t fix a store that makes a ready buyer work too hard. Find the problem that sounds like yours, and see what we would do about it.",
    ],
    cta: { label: "Review My Current Store", source: "jed-ecom-underperform" },
    stat: {
      value: 70,
      suffix: "%",
      label: "average documented cart abandonment rate (about 7 in 10 carts)",
      source: "Baymard Institute",
      sourceNote: "Average of 50 studies, 2006–2025 · page updated 28 Oct 2026. Optional: hide if the stat block is not rendered.",
    },
    globalReasons: FACTS.baymard.reasons.map((r) => `${r.label} (${r.value})`),
    globalNote:
      "Baymard’s reasons come from US shoppers who abandoned a cart, excluding people who were only browsing. Treat them as a checklist for your own checkout, not a forecast for Jeddah.",
    indiaFrictions: [
      {
        title: "“Customers ask ‘السعر؟’ on WhatsApp, then go quiet.”",
        text: "Every sale starts as a chat, and the buyer who asks at midnight has often bought elsewhere by morning. We put price, size, stock and delivery on the page in Arabic and English, so WhatsApp is for real questions.",
      },
      {
        title: "“Buyers want mada or Apple Pay, and I don’t offer it.”",
        text: "SAMA reports that electronic payments were 85% of Saudi retail payments in 2025. We connect mada, Apple Pay and cards through a gateway that serves Saudi merchants, and test failed payments, not only successful ones.",
      },
      {
        title: "“My cash-on-delivery orders come back refused.”",
        text: "COD still suits some buyers, but a refused parcel can cost you the delivery both ways. We add order confirmation, COD limits by city and value, and a small prepaid incentive. These cut avoidable refusals, not every one.",
      },
      {
        title: "“Couriers fail on addresses like ‘behind the old market’.”",
        text: "Landmark directions are a common reason parcels bounce, and couriers increasingly expect a National Address. We add a short-address field with a format check at checkout and show delivery estimates by city before payment.",
      },
      {
        title: "“My Arabic pages look broken, and I’m invisible in Arabic.”",
        text: "A mirrored English theme leaves buttons, prices and numerals misaligned, and thin pages never reach Arabic searches. We build right-to-left layouts and Arabic product copy, then test them on real phones before launch.",
      },
      {
        title: "“My store slows down in Ramadan and on White Friday.”",
        text: "Orders come in waves: Ramadan evenings, Eid, White Friday. Stock oversells and pages slow as buyers arrive. We set stock limits, courier cut-off dates and a speed check before each peak, using your own sales calendar.",
      },
    ],
  },

  /* ───────────── 3 · WHAT YOU SELL ───────────── */
  local: {
    eyebrow: "BUILT AROUND WHAT YOU SELL",
    h2: "Jeddah sells gifts, fashion, scent and trade, and each needs its own store",
    intro:
      "Jeddah is the Red Sea gateway for Umrah visitors, with King Abdulaziz International Airport handling about 50 million passengers in 2025 (Arab News), and it’s also a city of family shops, Al-Balad traders and port importers. That mix is why ecommerce website development in Jeddah starts with your product and your buyer, not a template.",
    categories: [
      {
        icon: "package",
        title: "Umrah, Hajj and souvenir gifts",
        text: "Your buyer is often a visitor, or a family sending a gift to someone else. We build gift sets, gift messages, multiple delivery addresses and clear dispatch dates, and plan shipping outside the Kingdom with you. Customs rules depend on what you send, so please confirm them with your adviser.",
      },
      {
        icon: "gem",
        title: "Oud, bakhoor, perfume and jewellery",
        text: "A buyer can’t smell or hold the piece, so doubt stops the sale. We build close photography, volume and weight variants, scent notes, gift boxing and clear return terms. Gold and gemstone jewellery has purity-marking rules, so please confirm what yours must show.",
      },
      {
        icon: "shirt",
        title: "Abayas, thobes and modest fashion",
        text: "Fit and length decide returns. We give you size and length guides, made-to-measure fields, colour accuracy checks and filters by fabric and occasion. You set the return rules for worn or altered items, and we show them before payment.",
      },
      {
        icon: "utensils",
        title: "Coffee, dates, sweets and Hijazi food",
        text: "Freshness drives the reorder. We set pack sizes, shelf-life notes, dispatch days and Ramadan gift boxes around how you prepare and pack. Online food sellers need the right SFDA and municipal licences, so please confirm yours with an adviser.",
      },
      {
        icon: "boxes",
        title: "Al-Balad traders, importers and wholesalers",
        text: "Many Jeddah traders import through the port and sell by phone. We build a B2B ecommerce website for Jeddah dealers, with account prices, minimum quantities, quote requests, SAR invoices with VAT and one-tap reorders, in Arabic and English.",
      },
      {
        icon: "store",
        title: "Boutiques, cafés and home businesses",
        text: "Let buyers in Al-Rawdah, Al-Hamra or Obhur order online and collect from you, or get delivery within the zones you choose. If you sell from home on Instagram, we shape the store around your licence and your capacity.",
      },
    ],
    areasIntro: "",
    areas: [],
    confirm:
      "No GI claims are made on this page. SFDA, municipal, customs and jewellery-marking duties are general pointers only: confirm with the relevant authority or adviser. Airport figure: Arab News, 15 Dec 2025 (about 50 million passengers, up 1.83% on 2024).",
  },

  /* ───────────── 4 · CHECKOUT AND DELIVERY ───────────── */
  india: {
    eyebrow: "SAUDI-READY COMMERCE",
    h2: "Make it easy for your Jeddah buyer to pay and receive",
    intro:
      "A buyer can love your product and still leave over one unfamiliar payment screen or a missing delivery date. We settle these details with you before we design anything.",
    items: [
      {
        icon: "wallet",
        title: "Your buyer expects mada and Apple Pay",
        text: "We connect mada, Apple Pay, cards and STC Pay through a gateway that serves Saudi merchants, subject to your merchant account and the provider’s approval. Shopify Payments isn’t offered in Saudi Arabia, so we plan a third-party gateway from day one.",
      },
      {
        icon: "layers",
        title: "Your buyer wants to split a big order",
        text: "For gifts, furniture and Eid wardrobes, instalments can lift the basket. We add a buy-now-pay-later option such as Tabby or Tamara where the provider approves your store, and we show what the buyer pays and when.",
      },
      {
        icon: "shield",
        title: "You still get asked for cash on delivery",
        text: "We configure COD where your courier supports it, with order confirmation, limits by city and value and a prepaid incentive. The aim is a choice buyers trust, with fewer refused parcels.",
      },
      {
        icon: "truck",
        title: "Your buyer asks “when will it arrive?”",
        text: "We collect a National Address short code, show delivery estimates and charges by city before payment, and plan same-city and Kingdom-wide zones using the courier integrations you agree with us.",
      },
      {
        icon: "receipt",
        title: "You need VAT-ready invoices in Arabic",
        text: "We set up Arabic and English invoice fields, tax numbers and VAT lines for your agreed setup, and we plan the link to your e-invoicing tool. Please confirm your registration and ZATCA duties with your accountant.",
      },
      {
        icon: "route",
        title: "A return or a late parcel goes wrong",
        text: "Saudi law gives buyers a 7-day return window after receipt, with exceptions, and a right to cancel if delivery is over 15 days late. We put your terms on the page and configure the workflow, and you confirm them with your adviser.",
      },
    ],
    confirm:
      "Only list gateways, instalment providers, couriers and messaging tools Bixeltek currently supports and has agreed to deliver. Never imply a third-party approval is guaranteed. E-Commerce Law summary (7 days / 15 days) is from CMS Law and Salla’s merchant guide: verify against the Ministry of Commerce text.",
  },

  /* ───────────── 5 · WHAT YOU GET ───────────── */
  scope: {
    eyebrow: "YOUR STORE, YOUR OPERATIONS",
    h2: "Everything your Jeddah store needs to take and fulfil an order",
    intro:
      "Online store development in Jeddah covers more than a storefront. We plan the part your buyer sees and the systems your team uses when the order lands.",
    items: [
      {
        icon: "store",
        title: "Arabic-first storefront design",
        text: "Problem: a theme built in English that misaligns once it’s flipped to Arabic. We design home, collection, product, cart and checkout pages right-to-left first, for phones, in your brand, with English alongside.",
      },
      {
        icon: "layers",
        title: "Catalogue, variants and bilingual content",
        text: "Problem: a catalogue buyers can’t filter, so they message you. We structure categories, sizes, volumes in ml, weights, colours and bundles, with Arabic and English fields and clean Arabic-friendly URLs.",
      },
      {
        icon: "wallet",
        title: "Cart and checkout",
        text: "Problem: a checkout that adds charges late or fails on Apple Pay. We build a short route from product to confirmation, with guest checkout, tax-inclusive totals and tested mada, instalment, retry and COD paths.",
      },
      {
        icon: "package",
        title: "Inventory and order management",
        text: "Problem: stock updated in three places and orders lost in chats. We set up the dashboard your team uses to review, pack, ship and refund. Deeper links to your shop or warehouse software depend on the APIs available.",
      },
      {
        icon: "boxes",
        title: "B2B and wholesale functions",
        text: "Problem: dealers waiting for a price list on WhatsApp. We add dealer accounts, customer-specific pricing, bulk quantities, minimum orders, quotes and repeat orders when your model needs them.",
      },
      {
        icon: "plug",
        title: "Integrations and migration",
        text: "Problem: double entry between your store, accounts and courier, and a rebuild that erases your search rankings. We connect supported payment, shipping, accounting and CRM tools, and migrate products and orders with redirects.",
      },
    ],
    note: "We quote photography, bulk Arabic copywriting, ads and ongoing SEO separately, so you know what your launch price covers.",
    cta: { label: "Discuss My Store Requirements", source: "jed-ecom-scope" },
  },

  /* ───────────── 6 · HOW WE WORK ───────────── */
  process: {
    eyebrow: "OUR DEVELOPMENT PROCESS",
    h2: "From the way you sell today to a store that takes the order",
    intro:
      "You’ll know what we’re building, what we need from you and what you’ll review before anything goes live, and with Saudi Arabia only about two and a half hours behind India, we can talk on a normal working day.",
    steps: [
      {
        title: "We learn how you sell",
        text: "You show us how orders reach you now, your catalogue and where sales stall. We ask about Arabic and English content, delivery cities and your Ramadan, Eid and White Friday peaks.",
        get: "A clear brief covering your catalogue, languages and seasonal peaks.",
      },
      {
        title: "We agree the scope and platform",
        text: "You receive a written scope, platform advice, a timeline and an estimate before development begins, with optional extras listed apart.",
        get: "A written scope, platform recommendation and timeline.",
      },
      {
        title: "We design the buying journey",
        text: "You review your product, cart and checkout screens in Arabic on a phone, and approve them before we build.",
        get: "Approved Arabic-first mobile product and checkout screens.",
      },
      {
        title: "We build, connect and test real orders",
        text: "We load your catalogue, connect the approved gateway, courier, accounting and messaging tools, and test mada, Apple Pay, failed and COD orders, Arabic invoices and short-address checks.",
        get: "A tested staging store with mada, Apple Pay and invoice flows.",
      },
      {
        title: "We launch, hand over and improve",
        text: "We go live, train your team, agree any support and use real store data to decide what to fix next.",
        get: "Team training, live handover and post-launch priorities.",
      },
    ],
    cta: { label: "Talk Through My Ecommerce Project", source: "jed-ecom-process" },
  },

  /* ───────────── 7 · FROM FIRST CLICK TO ORDER ───────────── */
  measure: {
    eyebrow: "FROM FIRST CLICK TO ORDER CONFIRMATION",
    h2: "Make it easy for your buyer to find, compare and buy",
    intro:
      "A buyer shouldn’t have to work out how your store works. We plan each step so the next one is obvious, and then we measure where people stop.",
    items: [
      { title: "1. Discover", text: "Clear categories, search and filters, plus Arabic page titles and URLs, help buyers reach the right product in the language they search in." },
      { title: "2. Evaluate", text: "Photos, specifications, variants, delivery details and genuine reviews let a buyer decide without messaging you." },
      { title: "3. Choose", text: "Live stock, size, volume or weight options and clear tax-inclusive prices remove the last doubts." },
      { title: "4. Pay", text: "A mobile checkout with early charges, mada and Apple Pay in a tap, an instalment option and a COD choice your team can handle." },
      { title: "5. Track", text: "Confirmation, dispatch and delivery updates in Arabic, by SMS or WhatsApp with consent, answer “where is my order?” before it’s asked." },
      { title: "6. Return", text: "Reorder links, accounts and consent-based messages bring buyers back for Ramadan, Eid and White Friday." },
    ],
    note: "We set up analytics for product views, add-to-cart, checkout steps and completed orders, subject to your consent set-up and platform access. We show you where buyers drop off and agree what to fix first. We don’t promise a conversion-rate increase.",
  },

  /* ───────────── WHY BIXELTEK ───────────── */
  why: {
    eyebrow: "WHY BIXELTEK",
    h2: "Why Jeddah businesses choose Bixeltek for their online store",
    intro:
      "Plenty of agencies can switch a theme to Arabic. Fewer ask how you take orders today and where they stall. As an ecommerce website development company in Jeddah’s market, though based in Hyderabad, we build the store around your buyers and the order side your team lives with daily.",
    pillars: [
      {
        icon: "route",
        title: "We start with how you sell, not with a theme",
        text: "We look at your chats, price lists and order notes first, so the store solves the work your team really does.",
      },
      {
        icon: "layers",
        title: "We pick the platform for you, not for us",
        text: "If Shopify or WooCommerce will do, we’ll say so, and if a Saudi-built platform you already use fits, we’ll say that too. We recommend custom only when you truly need it.",
      },
      {
        icon: "package",
        title: "We plan the order side from the first call",
        text: "Stock, order handling, couriers and accounting links are in the plan early, so launch day isn’t when you learn they’re missing.",
      },
      {
        icon: "wallet",
        title: "Saudi checkout is built in, not bolted on",
        text: "mada, Apple Pay, instalments, COD controls, short-address checks and Arabic invoices are tested with real scenarios before launch.",
      },
      {
        icon: "shield",
        title: "We raise the rules early",
        text: "The E-Commerce Law, store verification, VAT and e-invoicing, SFDA and data consent shape what your store must show. We flag them before launch, and you confirm final duties with your adviser.",
      },
      {
        icon: "rocket",
        title: "Full-stack commerce, web to mobile",
        text: "From custom Medusa backends and mobile apps to large WooCommerce catalogues, we’ve built and tested checkout, payments and order workflows end to end.",
      },
    ],
    askTitle: "Six questions to ask any ecommerce developer, including us",
    askList: [
      "How will you learn how my orders work today, before you quote?",
      "How will you build and test Arabic right-to-left pages on real phones?",
      "Which gateway will you use for mada and Apple Pay, and who applies for it?",
      "Who owns the domain, store account, code and customer data?",
      "How will you test failed payments, COD and Ramadan-week stock?",
      "What does support cost after launch, and what does it cover?",
    ],
    closingNote:
      "We don’t guarantee sales, rankings or return on ad spend. What we commit to is a clear scope, honest advice and a store built to be measured and improved.",
    cta: { label: "Plan My Ecommerce Website", source: "jed-ecom-why" },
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
    toAdd: "Add approved client testimonials when available. Guerr is Bixeltek’s own brand and neither case study is a Saudi client: do not imply it is.",
  },

  /* ───────────── FAQ ───────────── */
  faq: {
    eyebrow: "BUYER QUESTIONS",
    h2: "Still Got Any Questions?",
    items: [
      {
        q: "How do I choose a company for ecommerce website development in Jeddah?",
        a: "Look past the design portfolio. Ask how the team will build Arabic right-to-left pages, set up mada and Apple Pay, handle National Address checks and VAT invoices, and protect your search rankings if you’re migrating. We start with those questions, then recommend a platform.",
      },
      {
        q: "How much does an ecommerce website cost in Saudi Arabia?",
        a: "There isn’t one price for every store. Platform, catalogue size, Arabic and English content, design, integrations, B2B rules and migration all change the figure. Send us what you sell and how you take orders, and we’ll scope it and give you a written estimate.",
      },
      {
        q: "How long does it take to build an online store?",
        a: "It depends on the platform, the number of products and the integrations. A focused Shopify store with a small catalogue can launch much faster than a custom build with dealer pricing and system links. We give a timeline once the scope is agreed.",
      },
      {
        q: "Shopify, WooCommerce, custom, or a Saudi platform like Salla or Zid?",
        a: "Shopify suits most first stores that want managed hosting, though Shopify Payments isn’t offered in Saudi Arabia, so you’ll connect a local gateway. WooCommerce suits content-led sites. Custom suits unusual pricing or system links. If a Saudi-built platform you already use fits, we’ll say so.",
      },
      {
        q: "I sell on Instagram, Snapchat and WhatsApp. Do I still need a website?",
        a: "If replying to orders eats your day, or you miss messages at night, yes. Keep those channels and send buyers to a store where they can see the price, check stock and pay.",
      },
      {
        q: "Which payment methods can my store accept?",
        a: "Typically mada, Apple Pay, cards, STC Pay, instalments through providers such as Tabby or Tamara, and COD. Each one depends on your gateway, your merchant account and the provider’s approval, so we confirm what’s available to you before we promise it.",
      },
      {
        q: "Should I offer cash on delivery?",
        a: "Offer it if your buyers expect it, but treat it as a managed option. We add order confirmation, limits by city and value and a prepaid incentive to reduce refused parcels. They can’t remove refusals entirely.",
      },
      {
        q: "Can you build the store in Arabic, with right-to-left layouts?",
        a: "Yes. We plan Arabic and English from the start, build the layout right-to-left, and test numbers, buttons and checkout on real phones. Each language adds content, so we agree early who writes and approves the Arabic copy.",
      },
      {
        q: "What must an online store in Saudi Arabia show?",
        a: "The E-Commerce Law asks stores to show who they are, their tax and registration details, their terms, privacy and return policies, and a total price with taxes and delivery. Stores are also verified through the Saudi Business Center. We build these fields and pages, and you confirm the current duties with your adviser.",
      },
      {
        q: "Do I need VAT invoices, and what is e-invoicing?",
        a: "That depends on your registration and turnover. ZATCA is bringing VAT-registered taxpayers into its Phase 2 e-invoicing in waves, and Wave 25 covers taxpayers with VAT-subject revenue above SAR 187,500 in 2022–2025 who are notified, with integration due by 1 February 2027 (KPMG). Please ask your accountant whether you’re in a wave.",
      },
      {
        q: "How does Saudi data law affect my store?",
        a: "The Personal Data Protection Law has been enforceable since 14 September 2024 and SDAIA is the regulator. It expects clear privacy notices and opt-in consent for direct marketing. We build the notices and consent steps, and you confirm obligations such as data hosting with your adviser.",
      },
      {
        q: "Should I sell only in Jeddah?",
        a: "Probably not. The Transport General Authority reported that the Makkah region made up 22.21% of Saudi delivery orders in Q1 2026, second to Riyadh at 44% (Arab News). We set delivery by city and zone, so you can reach Riyadh, Dammam and beyond.",
      },
      {
        q: "Can I sell to Umrah visitors or ship abroad?",
        a: "Yes. We plan gift options, multiple addresses and, if you want to ship outside the Kingdom, international shipping and payments with you. Customs and export rules depend on what you sell, so please confirm them with your adviser.",
      },
      {
        q: "I sell food, coffee or dates. What should I know?",
        a: "Online food sellers need the right SFDA and municipal licences and clear labelling. We add licence fields, shelf-life details and pack declarations to each product, and you confirm what applies with your adviser.",
      },
      {
        q: "Should I sell on Noon or Amazon instead, or build my own store?",
        a: "You don’t have to choose. Marketplaces bring discovery, and your own store gives you control over presentation, pricing and repeat buyers. We build a store that works beside your marketplace listings.",
      },
      {
        q: "Can you migrate my store without losing Google rankings?",
        a: "We map your old URLs to the new ones, set up redirects and monitor traffic after launch. That cuts avoidable losses, but nobody can promise rankings stay exactly the same.",
      },
      {
        q: "Do I need a mobile app as well?",
        a: "Usually, start with a store that works well on a phone. Consider an app once your buyers return often. See our mobile app development in Jeddah.",
        link: { label: "Mobile App Development in Jeddah", href: "/saudi-arabia/jeddah/mobile-app-development" },
      },
      {
        q: "You’re in Hyderabad. How will we work together?",
        a: "Saudi Arabia is about two and a half hours behind India, so we share working hours. We work by video call, WhatsApp and shared boards, agree a written scope first and don’t claim a Jeddah office. If you’d like to meet in person, we’ll plan that with you.",
      },
      {
        q: "Who owns my store and customer data?",
        a: "You should own your domain, store account and customer data. We agree code, design and third-party licence terms in writing before work begins.",
      },
      {
        q: "Can you promise me sales?",
        a: "No, and be careful with anyone who does. Your products, prices, photography, delivery and marketing all matter. We build the store, show you where buyers drop off and help you decide what to fix.",
      },
    ],
  },

  /* ───────────── FINAL CTA ───────────── */
  finalCta: {
    eyebrow: "LET’S PLAN YOUR STORE",
    h2: "What is stopping you from selling online in Jeddah?",
    body: "Tell us what you sell, how orders reach you today and where they stall. For ecommerce website development in Jeddah, we’ll suggest the platform, the first features worth building and what it takes to get you selling.",
    cta: { label: "Plan My Ecommerce Website", source: "jed-ecom-final" },
    contacts: [
      { label: "Call: +91 91000 32301", href: "tel:+919100032301" },
      { label: "WhatsApp", href: "https://wa.me/919100032301" },
      { label: "Email: hello@bixeltek.com", href: "mailto:hello@bixeltek.com" },
    ],
    footerLine: "Bixeltek · Ecommerce Website Development · Serving Jeddah from Hyderabad, India",
  },

  /* ───────────── PERSONAS ───────────── */
  personas: {
    eyebrow: "Industries we serve",
    h2: "Online stores built around the way your industry sells.",
    intro:
      "From Jeddah boutiques and fragrance houses to importers, cafés and corporate gifting suppliers, we shape the store around your products and buyers.",
    items: [
      {
        icon: "store",
        who: "Boutiques, showrooms and concept stores",
        start: "Bring your in-store range online with Arabic product pages, local pickup and direct checkout.",
      },
      {
        icon: "shopping-bag",
        who: "Abaya, fashion and modest-wear brands",
        start: "Launch size and length guides, made-to-measure options, bundles and Eid collections.",
      },
      {
        icon: "factory",
        who: "Importers, wholesalers and B2B distributors",
        start: "Set up dealer accounts, bulk quantities, tiered SAR pricing and quote workflows.",
      },
      {
        icon: "utensils",
        who: "Coffee, dates, sweets and specialty food producers",
        start: "Configure pack sizes, shelf-life notes, delivery zones and Ramadan gift boxes.",
      },
      {
        icon: "stethoscope",
        who: "Pharmacies, beauty and wellness brands",
        start: "Present clear product details, careful claims and easy mobile reorders.",
      },
      {
        icon: "building-2",
        who: "Home, hardware and building-material suppliers",
        start: "Organise large catalogues with attribute filters, bulk units and enquiry-led quotes.",
      },
      {
        icon: "rocket",
        who: "Emerging consumer and subscription brands",
        start: "Test launches with fast Arabic storefronts, clean analytics and repeat-order flows.",
      },
      {
        icon: "briefcase-business",
        who: "Corporate gifting and supply portals",
        start: "Manage role-based ordering, VAT invoices and links to your accounting or ERP tools.",
      },
    ],
  },

  flags: [
    { id: "J1", kind: "CONFIRM", where: "underperform", note: "Baymard (70.22%, 50 studies, updated 28 Oct 2026): re-check before publishing. SAMA: 'electronic payments 85% of total retail payments in 2025, up from 79% in 2024'; the page timestamp reads 4/12/2026 and is ambiguous (4 Dec or 12 Apr), so re-check the date." },
    { id: "J2", kind: "CONFIRM", where: "india, faq", note: "E-Commerce Law points (7-day return after receipt, cancel if delivery is over 15 days late, fines up to SAR 1m, effective 9 Oct 2019) come from CMS Law and Salla's merchant guide (a secondary source). Verify against the Ministry of Commerce text. Confirm the current store-verification route (Saudi Business Center) and get a legal read." },
    { id: "J3", kind: "CONFIRM", where: "faq", note: "ZATCA Wave 25: VAT-subject revenue above SAR 187,500 in 2022–2025, integration by 1 Feb 2027 (KPMG, selection criteria published 24 Jul 2026). Re-check on zatca.gov.sa. PDPL: enforceable 14 Sep 2024, SDAIA (CMS Law). Both need an adviser's read." },
    { id: "J4", kind: "CONFIRM", where: "underperform, india", note: "National Address expectation is sourced to Quiqup (a courier's marketing blog), which says deliveries without a valid address are rejected from 1 Jan 2026. Verify with Saudi Post / Transport General Authority. The copy says 'increasingly expect' for this reason." },
    { id: "J5", kind: "CONFIRM", where: "india, faq", note: "Mada, Apple Pay, STC Pay, Tabby and Tamara: list only what your chosen Saudi gateway and these providers will approve for each client. Name the gateways you actually integrate. Shopify Payments is not offered in Saudi Arabia (Shopify Help Centre, checked 24 Dec 2026)." },
    { id: "J6", kind: "CONFIRM", where: "faq", note: "Delivery shares: Transport General Authority via Arab News (21 Apr 2026): over 118m orders in Q1 2026, +49%; Makkah region 22.21%, Riyadh 44%. 'Makkah region' includes Jeddah but is not Jeddah alone. Airport: about 50m passengers in 2025 (Arab News, 15 Dec 2025)." },
    { id: "J7", kind: "CONFIRM", where: "local, faq", note: "SFDA licensing, jewellery purity-marking and customs/export wording is general. Check each against the current authority text before publishing." },
    { id: "J8", kind: "CONFIRM", where: "scope, faq, why", note: "Arabic RTL delivery, Meta and WhatsApp links, courier, gateway and instalment integrations, and any statement about Salla or Zid: cut anything Bixeltek cannot deliver. Confirm that Bixeltek works with Saudi-built platforms before leaving the 'we'll say so' line." },
    { id: "J9", kind: "CONFIRM", where: "seo", note: "Check English and Arabic keyword volumes in Keyword Planner / Semrush / Search Console. Have a native Arabic speaker review the three Arabic terms. Confirm /jeddah, /saudi-arabia/jeddah/... and /saudi-arabia/jeddah/mobile-app-development exist in src/app." },
    { id: "J10", kind: "TO ADD", where: "proof", note: "Guerr Clothing and OMA Computer Systems are linked and neither is a Saudi client. Add a Saudi client store with permission and a verified result when available." },
  ],
};

export default jeddahEcommerce;