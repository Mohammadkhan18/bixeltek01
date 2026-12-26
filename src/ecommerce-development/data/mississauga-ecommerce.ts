// data/mississauga-ecommerce.ts
//
// MISSISSAUGA — ONTARIO, CANADA
//
// Content positioning:
// Self-serve B2B ordering for manufacturers, distributors and suppliers,
// connected to warehouse stock and back-office systems.
// Manufacturing, logistics, life sciences, food and beverage.
//
// SEO primary keyword:
// ecommerce website development in Mississauga
//
// Search volume and keyword difficulty require validation through
// Google Keyword Planner, Semrush or Search Console.
//
// Bixeltek is based in Hyderabad, India. Do not imply a Mississauga office,
// local team or Canadian client portfolio.

import type { EcommerceCityPage } from "../types";

export const mississaugaEcommerce: EcommerceCityPage = {
  city: "Mississauga",
  slug: "canada/mississauga/ecommerce-development",

  /* ───────────── SEO ───────────── */
  seo: {
    title: "Ecommerce Website Development in Mississauga | Bixeltek",
    description:
      "Ecommerce website development in Mississauga for manufacturers and distributors. Offer B2B self-ordering, account pricing and ERP-connected stock.",
    url: "https://bixeltek.com/canada/mississauga/ecommerce-development",
    breadcrumb: [
      { label: "Home", href: "/" },
      { label: "Mississauga", href: "/canada/mississauga" },
      {
        label: "Ecommerce Development",
        href: "/canada/mississauga/ecommerce-development",
      },
    ],
    parentHref: "/services/ecommerce-development",
    primaryKeyword: "ecommerce website development in Mississauga",
    secondaryKeywords: [
      "B2B ecommerce development Mississauga",
      "Mississauga ecommerce development company",
      "B2B portal development Mississauga",
      "distributor ecommerce website Mississauga",
      "manufacturer ecommerce website Mississauga",
      "Shopify B2B Mississauga",
      "WooCommerce development Mississauga",
      "ERP ecommerce integration Mississauga",
      "custom order portal development Mississauga",
      "ecommerce web design Mississauga",
      "Peel Region ecommerce development",
    ],
    supportingTerms: [
      "self-serve reordering",
      "customer-specific price lists",
      "quick order by SKU",
      "CSV order upload",
      "request for quotation online",
      "purchase order checkout",
      "payment terms for business accounts",
      "pre-authorized debit",
      "warehouse stock visibility",
      "LTL freight quotes",
      "will-call pickup",
      "part number search",
      "technical data sheet downloads",
      "lot and expiry information",
      "HST-ready invoicing",
      "Pearson airport area suppliers",
    ],
    schema: {
      service: true,
      faq: true,
      breadcrumb: true,
      localBusiness: false,
    },
  },

  /* ───────────── 1 · HERO ───────────── */
  hero: {
    eyebrow: "B2B & B2C COMMERCE · MISSISSAUGA",
    h1: "Let Your Buyers Order Stock Without Waiting on Your Sales Desk",
    highlight: "Without Waiting on Your Sales Desk",
    body: [
      "A purchasing coordinator needs forty units of a part they bought in March. They email your rep, the rep checks the warehouse, someone looks up their price, and a quote goes back tomorrow. Nothing about that order was complicated, yet several people touched it.",
      "We build ecommerce websites and ordering portals for Mississauga manufacturers, distributors and suppliers. Approved customers can sign in, see their own pricing, check availability and reorder at any hour, while unusual requests still reach a person. If you sell to consumers too, a retail storefront can sit beside the trade side. The aim is fewer routine calls and more time for your team to sell.",
    ],
    cta: {
      label: "Discuss Your Ordering Portal",
      source: "mississauga-ecom-hero",
    },
    secondaryCta: {
      label: "View the Build Scope",
      source: "mississauga-ecom-hero-secondary",
    },
    supportingLine: [
      "Account-Based Ordering",
      "Quote-to-Order",
      "Shopify & WooCommerce",
      "Custom Portals",
      "ERP & Stock Connections",
      "Retail Storefronts",
    ],
    trustLine:
      "Remote delivery from Hyderabad, India, for Mississauga companies",
  },

  /* ───────────── 2 · WHERE YOU LOSE ORDERS ───────────── */
  underperform: {
    eyebrow: "IS YOUR ORDER DESK THE BOTTLENECK?",
    h2: "Routine orders should not need a chain of emails",
    body: [
      "Many supply businesses have a website that describes the company and an ordering process that lives in inboxes. It works until volume grows, a key person takes leave or a buyer wants an answer after five. Then small delays add up, and a competitor with online ordering starts to look easier to deal with.",
    ],
    cta: {
      label: "Examine My Order Process",
      source: "mississauga-ecom-underperform",
    },
    indiaFrictions: [
      {
        title: "“Every customer has a different price, so we can't go online.”",
        text: "Contract rates, volume breaks and account discounts can stay private behind a login. We check how your platform or a custom layer can apply the right list to each approved buyer.",
      },
      {
        title: "“Our ERP knows the stock. The website doesn't.”",
        text: "Published availability that is days old creates backorders and apologies. We study what your system can share, how often, and what the buyer should see when the figure is uncertain.",
      },
      {
        title: "“Buyers send spreadsheets with hundreds of lines.”",
        text: "Clicking through product pages is no way to place a large order. We can scope quick-order forms, file uploads and saved lists that match items by SKU and flag the ones that fail.",
      },
      {
        title: "“Sales reps spend half the day quoting.”",
        text: "Standard items can be priced automatically while special ones go to review. We can design a quote request that arrives complete and converts to an order once the customer accepts.",
      },
      {
        title: "“The branch buyer can order anything, and finance objects later.”",
        text: "Business accounts often need several users with different limits. We can plan roles, approval steps, delivery addresses and purchase order fields to mirror how your customer buys.",
      },
      {
        title: "“Nobody can find the right part.”",
        text: "A catalogue organised around your internal codes may baffle a new buyer. We can add search by manufacturer number, application and specification, with substitutes where you supply the data.",
      },
    ],
  },

  /* ───────────── 3 · LOCAL MARKET ───────────── */
  local: {
    eyebrow: "MISSISSAUGA'S SUPPLY ECONOMY",
    h2: "From the airport lands to Meadowvale, orders look different",
    intro:
      "The City identifies advanced manufacturing, life sciences and smart logistics among its key sectors, with much of the activity in areas such as the Northeast employment lands, Meadowvale, Gateway and around Toronto Pearson. A parts maker, a medical supplier and a food distributor each need something different from an ordering system.",
    categories: [
      {
        icon: "factory",
        title: "Aerospace, automotive and machinery parts",
        text: "Buyers order by part number and revision. We can structure specifications, drawings you choose to release, compatibility notes and quote routes for made-to-print work.",
      },
      {
        icon: "boxes",
        title: "Distributors and logistics-linked sellers",
        text: "High line counts call for speed. We can set up quick ordering, pack and pallet quantities, backorder rules and shipment status drawn from the systems you already run.",
      },
      {
        icon: "briefcase-business",
        title: "Life science, lab and medical suppliers",
        text: "Some items should only be sold to verified accounts. We can plan gated catalogues, document downloads and lot or expiry fields, following rules your regulatory team defines.",
      },
      {
        icon: "utensils",
        title: "Food and beverage manufacturers",
        text: "Grocers and food service buyers order on a rhythm. We can create standing-order templates, case pricing, delivery windows and allergen information for each product line.",
      },
      {
        icon: "shirt",
        title: "Uniform, workwear and safety suppliers",
        text: "Company orders mix sizes, logos and departments. We can build size-grid entry, approved product sets for each client and reorder access for site managers.",
      },
      {
        icon: "shopping-bag",
        title: "Consumer brands with their own warehouse",
        text: "Selling direct alongside retail accounts takes care. We can plan a public store that draws on shared stock while keeping wholesale terms out of view.",
      },
    ],
    areasIntro:
      "Your customers may be down the road in Brampton or across the country. Delivery options should follow your warehouse and carriers, not a city line.",
    areas: [],
    confirm:
      "Sector and district references are market context only. Bixeltek claims no Mississauga office or client, and no business should be assumed to need every B2B feature.",
  },

  /* ───────────── 4 · ONTARIO AND CANADIAN ORDERING ───────────── */
  // The "india" key is retained for the shared interface.
  // Its visible content is for Ontario and Canada.
  india: {
    eyebrow: "BUSINESS BUYING IN CANADA",
    h2: "Build the paperwork into the order",
    intro:
      "A business order carries more than a card payment: tax details, a purchase order, agreed terms and delivery instructions. We capture these once, using requirements your finance, logistics and legal people confirm.",
    items: [
      {
        icon: "receipt",
        title: "Tax details on invoices",
        text: "Ontario supplies generally carry 13% HST, and GST/HST-registered customers need specific invoice information to support their claims. We map those fields to your accounting setup and test destination rates.",
      },
      {
        icon: "wallet",
        title: "Terms, debits and cards",
        text: "Not every account pays at checkout. We assess invoicing on terms, pre-authorized debit, electronic transfer and cards against your provider, credit policy and platform.",
      },
      {
        icon: "truck",
        title: "Parcel, freight and pickup",
        text: "A carton and a skid need different handling. We set up parcel rates, freight quote requests, dock or liftgate questions and warehouse pickup, as your carriers support them.",
      },
      {
        icon: "shield",
        title: "Regulated health products",
        text: "Health Canada licensing can apply to natural health products and medical devices, including to sellers and distributors of devices. Your regulatory adviser decides what may be listed and who may order it.",
      },
      {
        icon: "map-pin",
        title: "Importing and selling to the US",
        text: "Country of origin and customs codes matter when goods cross the border. We can hold these product fields for your broker, who confirms current duty and tariff treatment.",
      },
      {
        icon: "users",
        title: "Access, privacy and language",
        text: "We plan user permissions and data handling around PIPEDA and CASL, accessibility where the AODA applies, and French content if your Quebec sales call for it.",
      },
    ],
    confirm:
      "Qualified advisers and providers must confirm tax, invoicing, health product, customs, privacy, accessibility and language obligations, plus payment and carrier capability, for each merchant.",
  },

  /* ───────────── 5 · SCOPE ───────────── */
  scope: {
    eyebrow: "WHAT THE PROJECT COVERS",
    h2: "A buying portal on the front, fewer handoffs behind it",
    intro:
      "Planning ecommerce website development in Mississauga for a supply business starts with accounts, pricing and stock. Page design follows from how those three behave.",
    items: [
      {
        icon: "users",
        title: "Customer accounts and permissions",
        text: "Company profiles, multiple buyers, approval limits, saved addresses and order history, set up to reflect your relationships.",
      },
      {
        icon: "search",
        title: "Technical catalogue and lookup",
        text: "Attributes, filters, SKU and part-number search, data sheets and related items, built from product data you provide or we agree to prepare.",
      },
      {
        icon: "store",
        title: "Portal and storefront design",
        text: "Clear screens for people ordering at a desk or on a phone on the floor, plus a public retail store if your plan includes one.",
      },
      {
        icon: "wallet",
        title: "Pricing, quoting and checkout",
        text: "Price lists, quantity breaks, quote approval, purchase order entry and the payment routes agreed for each account type.",
      },
      {
        icon: "plug",
        title: "ERP, accounting and CRM links",
        text: "Data flows for products, stock, customers, orders and invoices where your systems offer a usable API, connector or file exchange.",
      },
      {
        icon: "truck",
        title: "Order status and dispatch",
        text: "Picking information for your team and progress updates for buyers, covering partial shipments and backorders where in scope.",
      },
    ],
    note:
      "Cleaning product data, writing descriptions, translation, photography, ERP vendor fees and marketing services are separate unless your proposal lists them.",
    cta: {
      label: "Review My Requirements",
      source: "mississauga-ecom-scope",
    },
  },

  /* ───────────── 6 · PROCESS ───────────── */
  process: {
    eyebrow: "FROM INBOX TO PORTAL",
    h2: "We begin with last month's orders",
    intro:
      "A sample of real orders tells us more than a wish list. It shows which steps repeat, which exceptions matter and which data is missing.",
    steps: [
      {
        title: "Study how orders arrive",
        text: "We look at channels, typical and awkward orders, pricing rules and who handles each step, with sensitive details removed where you prefer.",
        get: "An order-flow map showing what can be self-serve.",
      },
      {
        title: "Audit data and systems",
        text: "We check product records, stock accuracy and what your ERP or accounting software can exchange.",
        get: "A list of integration options, gaps and risks.",
      },
      {
        title: "Define the first release",
        text: "We agree which accounts, products and functions launch first, and choose a platform to suit them.",
        get: "A written phase-one scope with an estimate.",
      },
      {
        title: "Build with test accounts",
        text: "We develop the portal and check pricing, permissions, stock updates and failed transfers using sample customers.",
        get: "A staging portal your sales and warehouse staff can trial.",
      },
      {
        title: "Pilot, then open up",
        text: "A small group of willing customers orders first. We fix what they find before you invite the rest.",
        get: "Pilot feedback, handover notes and a rollout plan.",
      },
    ],
    cta: {
      label: "Start With an Order Review",
      source: "mississauga-ecom-process",
    },
  },

  /* ───────────── 7 · CUSTOMER JOURNEY ───────────── */
  measure: {
    eyebrow: "THE BUSINESS BUYER'S ROUTE",
    h2: "Make reordering the easy part of their job",
    intro:
      "A trade buyer wants to finish and get back to work. We shape each stage around that and track where they still need to call you.",
    items: [
      {
        title: "1. Get an account",
        text: "A short application collects what your team needs to verify the business and assign terms.",
      },
      {
        title: "2. Locate items",
        text: "Search, saved lists and past orders bring familiar products up fast.",
      },
      {
        title: "3. Confirm price and supply",
        text: "The signed-in buyer sees their rate and the availability you are able to publish.",
      },
      {
        title: "4. Submit or seek approval",
        text: "Orders within limits go through, and larger ones are routed to the right manager.",
      },
      {
        title: "5. Follow the shipment",
        text: "Status, tracking and documents are available without phoning the desk.",
      },
      {
        title: "6. Repeat on schedule",
        text: "Templates and reminders help regular buyers restock before they run short.",
      },
    ],
    note:
      "With appropriate consent, we can track searches with no result, abandoned carts, quote requests and repeat use. These point to friction; they are not a promise of higher sales.",
  },

  /* ───────────── WHY BIXELTEK ───────────── */
  why: {
    eyebrow: "HOW WE HELP",
    h2: "A portal project is an operations project",
    intro:
      "The screens are the visible part. The harder work is agreeing whose price applies, which stock figure to trust and what happens when an order breaks the rules. We work through those decisions with you from Hyderabad, over scheduled remote sessions.",
    pillars: [
      {
        icon: "route",
        title: "Process before platform",
        text: "Your order rules narrow the choice of technology, so we document them first.",
      },
      {
        icon: "layers",
        title: "Phased delivery",
        text: "A useful first release with a few account types is easier to test and adopt than everything at once.",
      },
      {
        icon: "code",
        title: "Room for custom logic",
        text: "Where standard B2B features stop, we can assess bespoke pricing, approval or ordering functions.",
      },
      {
        icon: "package",
        title: "Honest about data",
        text: "A portal exposes messy product records. We tell you what needs cleaning and who will do it.",
      },
      {
        icon: "users",
        title: "Staff and buyers both count",
        text: "Sales, warehouse and customer contacts should try the system before it becomes the normal route.",
      },
      {
        icon: "shield-check",
        title: "Dependencies stated early",
        text: "ERP licences, vendor access, carrier services and compliance reviews can affect dates, and we say so up front.",
      },
    ],
    askTitle: "Questions worth putting to any portal developer",
    askList: [
      "How will each customer see only their own prices?",
      "What happens if the ERP connection fails mid-order?",
      "Can my reps place or edit orders for a client?",
      "How do buyers upload a large order?",
      "Which platform plan or extensions do the B2B features need?",
      "How will existing customer accounts be moved and invited?",
      "Can we launch with a pilot group first?",
      "Who holds the code, data and integration credentials?",
    ],
    closingNote:
      "Adoption depends on your buyers and your team as much as the software, so we do not forecast it. We define the work, its limits and what you receive.",
    cta: {
      label: "Put Us to the Test",
      source: "mississauga-ecom-why",
    },
  },

  /* ───────────── PROOF ───────────── */
  proof: {
    eyebrow: "RELATED BUILDS",
    h2: "Experience with deep catalogues and custom back ends",
    caseStudy: {
      client: "OMA Computer Systems",
      imageKey: "oma",
      challenge:
        "OMA's range of computer hardware and IT products, more than 2,000 of them, called for clear structure online.",
      delivered:
        "The finished WordPress site runs WooCommerce, with sorted categories, filters for narrowing results, side-by-side comparison, saved wishlists and a shopping cart.",
      chips: [
        "Hardware Catalogue",
        "2,000+ Items",
        "WooCommerce on WordPress",
        "Filtered Browsing",
        "Comparison Tool",
        "Wishlist and Cart",
      ],
      link: {
        label: "Read the OMA Computers Case Study",
        href: "/case-studies/oma-computers-ecommerce-website-case-study",
      },
    },
    additionalCaseStudies: [
      {
        client: "Guerr Clothing",
        imageKey: "guerr",
        challenge:
          "Guerr, a clothing label Bixeltek owns, required mobile shopping apps and a single system behind them for its catalogue, buyers and orders.",
        delivered:
          "Behind the Android and iOS apps sits a Medusa commerce engine we customised, alongside payment and checkout flows, recovery for abandoned carts, affiliate handling and a tailored admin.",
        chips: [
          "Bixeltek's Brand",
          "Custom Medusa Engine",
          "Android and iOS",
          "Payments and Checkout",
          "Affiliate Management",
          "Tailored Admin",
        ],
        link: {
          label: "Read the Guerr Case Study",
          href: "/case-studies/guerr-clothing-case-study",
        },
      },
    ],
    testimonialsTitle: "",
    testimonials: [],
    toAdd:
      "These are not B2B portal, Mississauga or Canadian client references. Present them as catalogue and commerce backend examples, and add local proof only once verified.",
  },

  /* ───────────── FAQ ───────────── */
  faq: {
    eyebrow: "PORTAL QUESTIONS",
    h2: "Still Got Any Questions?",
    items: [
      {
        q: "What is a B2B ordering portal?",
        a: "It is a signed-in area where your business customers see their products and prices, place orders and check status. It can stand alone or sit inside an ecommerce site.",
      },
      {
        q: "Can prices stay hidden from the public?",
        a: "Yes. Public visitors can browse the catalogue, or nothing at all, while pricing appears only after sign-in by an approved account.",
      },
      {
        q: "Will this replace our sales representatives?",
        a: "It is meant to take routine reorders off their plate. Reps still handle new accounts, negotiations and unusual requests, and can order for clients if that is scoped.",
      },
      {
        q: "Which ERP systems can you connect?",
        a: "Tell us yours and its version. Feasibility depends on its API or export options, your licence and vendor access, which we check before committing.",
      },
      {
        q: "Can stock update in real time?",
        a: "Sometimes. Some systems can push changes as they happen; others sync on a schedule. We will show you the realistic delay and how to label availability.",
      },
      {
        q: "Should we use Shopify, WooCommerce or custom development?",
        a: "Hosted B2B features suit straightforward price lists, though they vary by plan. WooCommerce relies on extensions. Unusual rules may justify custom work. We compare total effort and fees.",
      },
      {
        q: "Can customers pay on account?",
        a: "Orders can be recorded against agreed terms where your setup allows it. Credit approval and limits remain your decision, and we reflect them in the rules.",
      },
      {
        q: "Can one system handle retail and trade?",
        a: "In many cases, yes. Where catalogues or checkout rules diverge sharply, two front ends sharing data may be the cleaner answer.",
      },
      {
        q: "How long does a portal take?",
        a: "Data quality, integrations and pricing complexity drive the schedule. We give dates for a defined first phase once we have reviewed them.",
      },
      {
        q: "What will it cost?",
        a: "We quote against an agreed scope. Platform subscriptions, extensions, ERP vendor charges and payment fees are separate from development.",
      },
      {
        q: "Our product data is a mess. Can we still start?",
        a: "Yes, but plan time for it. A smaller first catalogue with reliable records is usually better than publishing everything with errors.",
      },
      {
        q: "How do existing customers get on to the portal?",
        a: "We can plan account import, invitations and first-login steps. Your team should confirm contact permissions before any messages are sent.",
      },
      {
        q: "Can the portal serve customers in Quebec or the US?",
        a: "It can be scoped for French content, US currency or other destinations. Legal, tax and customs questions for those markets need qualified advice.",
      },
      {
        q: "Does Bixeltek have staff in Mississauga?",
        a: "No, we have no Mississauga staff or office. Our team works from Hyderabad in India, and project calls are held online.",
      },
      {
        q: "Who owns the portal and its data?",
        a: "Customer, product and order records should remain yours. Put code rights, third-party licences and exit arrangements into the contract.",
      },
      {
        q: "What happens after go-live?",
        a: "We can scope a support arrangement for fixes and changes. Confirm coverage, response expectations and fees before launch.",
      },
      {
        q: "Can you guarantee customers will order online?",
        a: "No. Some will prefer to call. A pilot, clear onboarding and a portal that saves them time give adoption a fair chance.",
      },
    ],
  },

  /* ───────────── FINAL CTA ───────────── */
  finalCta: {
    eyebrow: "CLEAR THE ORDER QUEUE",
    h2: "Which orders should never have needed a phone call?",
    body:
      "Describe what you supply, who buys it and how an order reaches your warehouse today. We will outline a practical first phase for ecommerce website development in Mississauga, built around your accounts, prices and systems.",
    cta: {
      label: "Plan My First Phase",
      source: "mississauga-ecom-final",
    },
    contacts: [
      {
        label: "Call: +91 91000 32301",
        href: "tel:+919100032301",
      },
      {
        label: "WhatsApp",
        href: "https://wa.me/919100032301",
      },
      {
        label: "Email: hello@bixeltek.com",
        href: "mailto:hello@bixeltek.com",
      },
    ],
    footerLine:
      "Bixeltek · B2B and Retail Ecommerce Development · Mississauga, Ontario, Served Remotely",
  },

  /* ───────────── INDUSTRIES WE SERVE ───────────── */
  personas: {
    eyebrow: "WHOSE DAY GETS EASIER",
    h2: "Plan around the person placing the order",
    intro:
      "Behind each account is someone with a task to finish. These are common starting points.",
    items: [
      {
        icon: "briefcase-business",
        who: "Purchasing coordinators",
        start: "Reorder from history and attach a purchase order number.",
      },
      {
        icon: "factory",
        who: "Maintenance and plant teams",
        start: "Find a replacement part by number, machine or specification.",
      },
      {
        icon: "boxes",
        who: "Dealers and resellers",
        start: "Upload a long list and see which lines are available.",
      },
      {
        icon: "utensils",
        who: "Grocery and food service buyers",
        start: "Adjust a standing order before the delivery cut-off.",
      },
      {
        icon: "store",
        who: "Clinic and laboratory buyers",
        start: "Order permitted items and retrieve product documents.",
      },
      {
        icon: "shirt",
        who: "Site and department managers",
        start: "Choose sizes from an approved company range.",
      },
      {
        icon: "rocket",
        who: "Your sales representatives",
        start: "Check account activity and prepare quotes for clients.",
      },
      {
        icon: "shopping-bag",
        who: "Retail shoppers",
        start: "Buy from your public store without seeing trade terms.",
      },
    ],
  },

  /* ───────────── IMPLEMENTATION FLAGS ───────────── */
  flags: [
    {
      id: "MI1",
      kind: "CONFIRM",
      where: "seo",
      note:
        "Validate keyword volume and difficulty with a keyword tool. Phrases reflect intent and competing page wording only.",
    },
    {
      id: "MI2",
      kind: "CONFIRM",
      where: "seo",
      note:
        "Confirm /canada/mississauga exists and the ecommerce route is live before publishing the canonical URL.",
    },
    {
      id: "MI3",
      kind: "CONFIRM",
      where: "local",
      note:
        "Sector and employment area references are context, not Bixeltek clients or locations. Check they remain current.",
    },
    {
      id: "MI4",
      kind: "CONFIRM",
      where: "hero, underperform, scope, faq",
      note:
        "Confirm Bixeltek can deliver account pricing, approvals, bulk upload, rep ordering, ERP links and pilot support.",
    },
    {
      id: "MI5",
      kind: "CONFIRM",
      where: "india",
      note:
        "Check payment methods, freight services and invoice fields with providers and the merchant's accountant.",
    },
    {
      id: "MI6",
      kind: "CONFIRM",
      where: "india, local",
      note:
        "Health product licensing and listing rules need review by a regulatory adviser. This page is not legal advice.",
    },
    {
      id: "MI7",
      kind: "CONFIRM",
      where: "proof",
      note:
        "Neither case study is a confirmed B2B portal. Verify URLs and approve the reworded descriptions and chips.",
    },
    {
      id: "MI8",
      kind: "CONFIRM",
      where: "personas",
      note:
        "Approve these buyer roles as the personas; earlier pages use business types instead.",
    },
    {
      id: "MI9",
      kind: "CONFIRM",
      where: "finalCta, why, faq",
      note:
        "Confirm contact numbers, meeting hours, billing currency and support terms.",
    },
    {
      id: "MI10",
      kind: "CONFIRM",
      where: "all",
      note:
        "Compile against the live EcommerceCityPage interface and preview the page before release.",
    },
  ],
};

export default mississaugaEcommerce;