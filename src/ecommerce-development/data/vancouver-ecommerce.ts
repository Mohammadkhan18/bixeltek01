// data/vancouver-ecommerce.ts
//
// VANCOUVER — BRITISH COLUMBIA, CANADA
//
// Content positioning:
// Product brands growing beyond the Lower Mainland: across B.C.,
// across Canada and into the United States.
// Outdoor and technical apparel, food and seafood, wellness, makers
// and import-led businesses.
//
// SEO primary keyword:
// ecommerce website development in Vancouver
//
// Search volume and keyword difficulty require validation through
// Google Keyword Planner, Semrush or Search Console.
//
// Bixeltek is based in Hyderabad, India. Do not imply a Vancouver office,
// local team or Canadian client portfolio.

import type { EcommerceCityPage } from "../types";

export const vancouverEcommerce: EcommerceCityPage = {
  city: "Vancouver",
  slug: "canada/vancouver/ecommerce-development",

  /* ───────────── SEO ───────────── */
  seo: {
    title: "Ecommerce Website Development in Vancouver | Bixeltek",
    description:
      "Ecommerce website development in Vancouver for apparel, outdoor, food and wellness brands. Plan stores for B.C. taxes, Canada-wide shipping and US buyers.",
    url: "https://bixeltek.com/canada/vancouver/ecommerce-development",
    breadcrumb: [
      { label: "Home", href: "/" },
      { label: "Vancouver", href: "/canada/vancouver" },
      {
        label: "Ecommerce Development",
        href: "/canada/vancouver/ecommerce-development",
      },
    ],
    parentHref: "/services/ecommerce-development",
    primaryKeyword: "ecommerce website development in Vancouver",
    secondaryKeywords: [
      "Vancouver ecommerce web design",
      "Vancouver ecommerce development company",
      "Shopify developer Vancouver",
      "WooCommerce developer Vancouver",
      "custom online store Vancouver",
      "DTC ecommerce agency Vancouver",
      "apparel ecommerce development Vancouver",
      "subscription ecommerce website Vancouver",
      "cross-border ecommerce development Canada",
      "online store design Metro Vancouver",
      "ecommerce platform migration Vancouver",
    ],
    supportingTerms: [
      "Lower Mainland online stores",
      "outdoor gear ecommerce",
      "technical apparel online store",
      "seafood and specialty food ecommerce",
      "natural wellness products online",
      "preorder and product drop setup",
      "subscription billing",
      "size and fit guides",
      "B.C. PST and GST checkout",
      "US duties at checkout",
      "Vancouver Island and remote B.C. delivery",
      "multi-currency CAD and USD store",
      "wholesale stockist ordering",
      "warehouse and 3PL integration",
      "B.C. consumer protection disclosures",
      "product traceability information",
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
    eyebrow: "ONLINE STORES FOR VANCOUVER BRANDS",
    h1: "Give Your Product Room to Travel Beyond the Lower Mainland",
    highlight: "Beyond the Lower Mainland",
    body: [
      "A jacket tested on the North Shore or smoked salmon packed in Richmond can find buyers a long way from home. Reaching them raises harder questions than a local market stall does: what shipping will cost, which taxes apply, whether the size will fit and what happens at the US border.",
      "We build online stores for Vancouver companies with a physical product and somewhere new to take it. The work covers how your range is presented, how orders reach your packing bench or warehouse, and how buyers in Victoria, Halifax or Seattle learn the real cost before they pay. Launching and replatforming are both welcome.",
    ],
    cta: {
      label: "Talk Through Your Store",
      source: "vancouver-ecom-hero",
    },
    secondaryCta: {
      label: "See What Goes Into a Build",
      source: "vancouver-ecom-hero-secondary",
    },
    supportingLine: [
      "Direct-to-Consumer Stores",
      "Cross-Border Selling",
      "Shopify Builds",
      "WooCommerce Builds",
      "Custom Commerce",
      "Fulfilment Connections",
    ],
    trustLine:
      "A Hyderabad-based team, building for Vancouver businesses remotely",
  },

  /* ───────────── 2 · WHERE YOU LOSE ORDERS ───────────── */
  underperform: {
    eyebrow: "WHERE GROWTH GETS STUCK",
    h2: "People like the product. The store makes them hesitate.",
    body: [
      "Demand built at markets, pop-ups and stockists does not automatically carry over online. A buyer who cannot touch the fabric, check the best-before window or see a delivered price has to take your word for it. Each unanswered question is a reason to close the tab and think about it later.",
    ],
    cta: {
      label: "Get My Store Looked At",
      source: "vancouver-ecom-underperform",
    },
    indiaFrictions: [
      {
        title: "“Sizing returns are eating our margin.”",
        text: "Technical and outdoor clothing is hard to judge from a photo. We can build garment measurements, fit notes, layering guidance and exchange routes into the product page, so shoppers choose with more to go on.",
      },
      {
        title: "“Our American customers get surprised by charges.”",
        text: "A parcel that draws duty on arrival can turn a sale into a complaint. We assess how your platform and carrier can show or collect import costs at checkout, and where they cannot, we make the terms plain before payment.",
      },
      {
        title: "“Product launches knock our process over.”",
        text: "A new colourway or seasonal run can bring a rush that a patched-together store handles badly. We plan preorders, purchase limits, stock holds and load testing around the way you release products.",
      },
      {
        title: "“We pack orders from a list someone types by hand.”",
        text: "Manual handoffs invite wrong items and missed addresses. We look at connecting your store to your inventory tool, shipping software or third-party warehouse so order details move across once.",
      },
      {
        title: "“Fresh and frozen orders are a headache to schedule.”",
        text: "Perishable goods cannot sit in transit over a weekend. We can set ship days, cut-offs, postal code limits and pickup options that reflect what your cold chain can actually cover.",
      },
      {
        title: "“Repeat buyers have to start from zero.”",
        text: "Coffee, supplements and skincare run out on a cycle. We can scope subscriptions, reorder buttons and account history, with renewal and cancellation steps that customers can follow.",
      },
    ],
  },

  /* ───────────── 3 · LOCAL MARKET ───────────── */
  local: {
    eyebrow: "VANCOUVER'S PRODUCT ECONOMY",
    h2: "Rain shells, sockeye and studio furniture do not sell the same way",
    intro:
      "Making happens in pockets across the city, from Mount Pleasant and Strathcona to Grandview-Boundary and South Vancouver, with more producers and warehouses in Richmond, Burnaby and beyond. Metro Vancouver is also known for its apparel companies. We plan around the thing you sell and the distance it has to travel.",
    categories: [
      {
        icon: "shirt",
        title: "Outdoor, activewear and technical apparel",
        text: "Buyers want to know how a garment performs before they trust it. We can structure fabric and care details, activity filters, fit guidance, colour variants and preorder windows, plus a stockist login if you also sell wholesale.",
      },
      {
        icon: "utensils",
        title: "Seafood, baking and specialty food",
        text: "Origin, ingredients, storage and ship dates carry as much weight as price. We can set up product information, gift boxes, delivery-day selection and area restrictions for items that must arrive cold.",
      },
      {
        icon: "shopping-bag",
        title: "Wellness, beauty and lifestyle goods",
        text: "Routine products reward easy reordering. We can plan bundles, subscriptions, ingredient pages and review collection, with product claims supplied and approved by you.",
      },
      {
        icon: "boxes",
        title: "Importers and Pacific trade distributors",
        text: "If stock arrives by container and leaves by the case, buyers need lead times and availability. We can scope trade catalogues, incoming-stock notes, account pricing and order requests for your team to confirm.",
      },
      {
        icon: "factory",
        title: "Furniture, equipment and small-batch makers",
        text: "Made-to-order work needs more than an add-to-cart button. We can build option selectors, deposit or quote routes, lead-time messaging and freight enquiries for bulky pieces.",
      },
      {
        icon: "briefcase-business",
        title: "Suppliers to film, events and hospitality",
        text: "Production and event buyers often work to tight dates. We can create searchable catalogues with availability requests, purchase order fields and a fast route to a quotation.",
      },
    ],
    areasIntro:
      "City boundaries matter less to your buyer than delivery time. We map your service area around what you can fulfil, whether that is same-city courier, Vancouver Island or national shipping.",
    areas: [],
    confirm:
      "Districts and industries here describe the market. They do not indicate Bixeltek offices, clients or operations, and they do not mean every business needs every feature listed.",
  },

  /* ───────────── 4 · B.C. CHECKOUT AND DELIVERY ───────────── */
  // The "india" key is retained for the shared interface.
  // Its visible content is for British Columbia and Canada.
  india: {
    eyebrow: "FROM B.C. TO THE BORDER",
    h2: "Settle the rules your checkout has to follow",
    intro:
      "Selling from British Columbia involves provincial and federal requirements, and more again once a parcel leaves the country. We turn the answers from your accountant, customs broker and legal adviser into store settings and test them before launch.",
    items: [
      {
        icon: "receipt",
        title: "GST and B.C. PST",
        text: "Many goods sold in B.C. attract 5% GST and 7% PST, but basic groceries and children's-sized clothing are among the PST exemptions. We set tax classes by product and check totals for each destination.",
      },
      {
        icon: "shield",
        title: "B.C. online sales disclosures",
        text: "Amendments to the province's consumer protection law took effect on August 1, 2026, affecting contract terms and subscription renewals. We can place disclosures, consent and cancellation steps where your adviser says they belong.",
      },
      {
        icon: "map-pin",
        title: "US orders and import costs",
        text: "Low-value parcels to the United States no longer enter duty-free, and tariff treatment has shifted during 2026. We plan product origin data and checkout messaging, with rates confirmed by your broker or carrier.",
      },
      {
        icon: "truck",
        title: "Island, interior and remote delivery",
        text: "A courier rate that works in Kitsilano may not work for a northern or island address. We configure zones, surcharges, delivery estimates and pickup points around your chosen carriers.",
      },
      {
        icon: "wallet",
        title: "Paying in CAD or USD",
        text: "We assess cards, digital wallets, Interac options and currency display against your platform and processor. Each method and currency is confirmed against your merchant account before it enters the scope.",
      },
      {
        icon: "users",
        title: "Customer data and marketing consent",
        text: "B.C.'s Personal Information Protection Act and Canada's anti-spam law shape what you collect and send. We can build consent records, unsubscribe handling and sensible access controls into your setup.",
      },
    ],
    confirm:
      "Tax treatment, consumer protection duties, customs and tariff rates, privacy obligations and payment eligibility must be confirmed by qualified advisers and providers for each merchant.",
  },

  /* ───────────── 5 · SCOPE ───────────── */
  scope: {
    eyebrow: "INSIDE THE BUILD",
    h2: "Everything between the first click and the packed box",
    intro:
      "Our ecommerce website development in Vancouver projects are scoped around your product, so you pay for the parts your business will use and can see what is left out.",
    items: [
      {
        icon: "store",
        title: "Brand-led store design",
        text: "We design mobile-first pages that give your photography, materials and story space, while keeping price, options and the buy button easy to reach.",
      },
      {
        icon: "search",
        title: "Range structure and product finding",
        text: "We shape collections, filters and search around how your buyers shop, such as by activity, season, ingredient, size or use.",
      },
      {
        icon: "wallet",
        title: "Cart, checkout and billing",
        text: "We set up totals, taxes, payment methods, discount rules and, where needed, recurring billing. We then test failures and refunds as well as successful orders.",
      },
      {
        icon: "truck",
        title: "Fulfilment and shipping setup",
        text: "We configure shipping rules, labels or carrier apps, packing information and tracking messages to suit in-house packing or an outside warehouse.",
      },
      {
        icon: "plug",
        title: "Connected tools",
        text: "We review your POS, accounting, email, inventory and support software, then link what has a workable connector or API.",
      },
      {
        icon: "users",
        title: "Stockist and trade access",
        text: "For brands that also supply retailers, we can add approved logins, wholesale price lists, order minimums and seasonal prebooking.",
      },
    ],
    note:
      "Photography, product copy, translation, catalogue data entry, advertising and ongoing SEO are quoted separately unless your proposal says they are included.",
    cta: {
      label: "Scope My Store",
      source: "vancouver-ecom-scope",
    },
  },

  /* ───────────── 6 · PROCESS ───────────── */
  process: {
    eyebrow: "THE ROUTE TO LAUNCH",
    h2: "Start with one real order and trace it end to end",
    intro:
      "Following a typical purchase from discovery to delivery shows what your store must do. It also exposes the workarounds your team has stopped noticing.",
    steps: [
      {
        title: "Walk through your product and orders",
        text: "We go over your range, buyers, destinations, release calendar and packing routine, including the orders that usually go wrong.",
        get: "A written picture of your order journey and its weak points.",
      },
      {
        title: "Choose the platform and boundaries",
        text: "We weigh Shopify, WooCommerce and a custom build against your needs, monthly costs and who will run the store afterwards.",
        get: "A platform recommendation, written scope and estimate.",
      },
      {
        title: "Design pages and product data",
        text: "We define collections, product fields, size or ingredient content and mobile layouts before development starts.",
        get: "Approved layouts and a product data template to fill.",
      },
      {
        title: "Build and rehearse",
        text: "We develop the store, connect the agreed services and place test orders across provinces, currencies and delivery options in scope.",
        get: "A staging store you and your packing team can try.",
      },
      {
        title: "Release and refine",
        text: "Once you sign off, we launch away from your busiest dates where possible, hand over access and review early customer behaviour.",
        get: "A live store, handover notes and a ranked list of next steps.",
      },
    ],
    cta: {
      label: "Map My Launch",
      source: "vancouver-ecom-process",
    },
  },

  /* ───────────── 7 · CUSTOMER JOURNEY ───────────── */
  measure: {
    eyebrow: "THE BUYER'S PATH",
    h2: "Answer the next question before it is asked",
    intro:
      "Someone meeting your brand for the first time is deciding whether to trust it. We plan each stage to settle one doubt, then measure where people still drop away.",
    items: [
      {
        title: "1. What is this brand?",
        text: "Landing and collection pages explain what you make, who it is for and why it is different, without making visitors dig.",
      },
      {
        title: "2. Will it suit me?",
        text: "Fit, materials, ingredients, dimensions and real photography help the buyer picture the product in use.",
      },
      {
        title: "3. Can you send it to me?",
        text: "Destination, delivery timing and shipping cost appear early enough to prevent disappointment.",
      },
      {
        title: "4. What will I pay in total?",
        text: "Currency, taxes and any import terms are presented clearly before the card details go in.",
      },
      {
        title: "5. Where is my order?",
        text: "Confirmation and tracking messages keep the buyer informed and lighten your support inbox.",
      },
      {
        title: "6. Why come back?",
        text: "Restock alerts, reorder tools and consent-based emails give satisfied customers an easy reason to return.",
      },
    ],
    note:
      "Tracking can cover collection views, size-guide use, add-to-cart, checkout steps and repeat orders where your platform and visitor consent allow. It informs decisions but cannot promise revenue.",
  },

  /* ───────────── WHY BIXELTEK ───────────── */
  why: {
    eyebrow: "THE BIXELTEK APPROACH",
    h2: "Why choose a remote team for a Vancouver brand?",
    intro:
      "If you want weekly meetings across a table, a local studio will suit you better. If you care most about a carefully scoped build, including the awkward parts behind the storefront, we are worth a conversation. We work from Hyderabad and agree meeting hours and communication channels at the start.",
    pillars: [
      {
        icon: "package",
        title: "The product sets the plan",
        text: "Perishable, sized, bulky and subscription goods each create their own problems. We design around yours instead of starting from a generic demo.",
      },
      {
        icon: "route",
        title: "Delivery is part of design",
        text: "Where you ship and how you pack affect what the page should promise, so we ask early.",
      },
      {
        icon: "layers",
        title: "Platform advice with trade-offs",
        text: "We set out what a hosted store, a WordPress store and a custom build each give you, cost you and ask of your team.",
      },
      {
        icon: "code",
        title: "Custom work where it earns its place",
        text: "A standard feature is often the right answer. When it is not, we can assess bespoke workflows and apps.",
      },
      {
        icon: "shield-check",
        title: "Open about outside limits",
        text: "Carriers, processors, warehouses and laws set boundaries we do not control. We flag them before they become surprises.",
      },
      {
        icon: "users",
        title: "A store your team can run",
        text: "We plan the admin side for the people who add products and fulfil orders, and hand over how to use it.",
      },
    ],
    askTitle: "Ask any developer these before you sign",
    askList: [
      "How will the store handle a launch-day rush?",
      "Which of my products need different tax settings?",
      "What will a US buyer see before paying?",
      "Can my warehouse or packing team receive orders without retyping?",
      "What monthly app and platform fees should I expect?",
      "Can I edit products and pages without a developer?",
      "How do you protect current URLs during a move?",
      "What do I own if we stop working together?",
    ],
    closingNote:
      "Sales and search positions depend on far more than a website, so we promise neither. We promise a written scope and a clear account of what it covers.",
    cta: {
      label: "Ask Us These Questions",
      source: "vancouver-ecom-why",
    },
  },

  /* ───────────── PROOF ───────────── */
  proof: {
    eyebrow: "SELECTED WORK",
    h2: "Two builds that show how we organise products and orders",
    caseStudy: {
      client: "OMA Computer Systems",
      imageKey: "oma",
      challenge:
        "With over 2,000 computer and IT hardware items, OMA Computer Systems needed a catalogue that shoppers could move through in an orderly way.",
      delivered:
        "Our WooCommerce build on WordPress organised the range into categories and added filtering, product comparison, a wishlist and a cart.",
      chips: [
        "WooCommerce Store",
        "WordPress CMS",
        "Large Catalogue",
        "Category Filters",
        "Compare Products",
        "Cart & Wishlist",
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
          "Our own clothing brand, Guerr, needed to sell directly to shoppers through mobile apps, with one backend for products, customers and orders.",
        delivered:
          "We created apps for Android and iOS on a custom Medusa backend, with checkout, payment integration, abandoned-cart recovery, affiliate tools and our own admin panel.",
        chips: [
          "Own Brand",
          "Medusa Backend",
          "Mobile Apps",
          "Cart Recovery",
          "Affiliate Tools",
          "Admin Panel",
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
      "Neither project is a Vancouver or Canadian client reference. Guerr is Bixeltek's own brand. Publish regional proof only after it is verified and approved.",
  },

  /* ───────────── FAQ ───────────── */
  faq: {
    eyebrow: "BEFORE YOU GET IN TOUCH",
    h2: "Still Got Any Questions?",
    items: [
      {
        q: "What should I prepare before asking for a quote?",
        a: "A rough product count, where you ship, how you take and pack orders now, the software you use and any date you are working towards. Gaps are fine; we can work through them together.",
      },
      {
        q: "What affects the price of a Vancouver ecommerce build?",
        a: "Platform, design depth, range size, subscriptions, trade access, integrations and data migration are the main factors. We estimate after agreeing the scope, and list third-party fees separately from our work.",
      },
      {
        q: "Can you have my store ready before the holiday season?",
        a: "It depends on the scope and how early you start. Send us the date first. We will say whether it is realistic and what could wait for a later phase.",
      },
      {
        q: "Is Shopify or WooCommerce better for a DTC brand?",
        a: "Shopify takes care of hosting and suits teams that want less maintenance. WooCommerce offers more control and needs more looking after. The answer follows your products, budget and staff.",
      },
      {
        q: "When does a custom build make sense?",
        a: "Usually when an essential workflow, such as complex made-to-order pricing or an unusual fulfilment rule, cannot be handled sensibly with platform features or extensions.",
      },
      {
        q: "Can my store sell to customers in the United States?",
        a: "Yes, we can configure US shipping zones and currency options your platform supports. Duties, origin rules and product restrictions change, so check your goods with a customs broker before launch.",
      },
      {
        q: "How do you handle PST and GST?",
        a: "We set up tax classes and destination rules from your accountant's instructions, then test sample orders. Your accountant remains responsible for confirming what you must collect and remit.",
      },
      {
        q: "Can you set up subscriptions?",
        a: "Yes, where your platform and payment provider support recurring billing. Renewal notices, consent and cancellation need to match the rules that apply to your customers, so have your terms reviewed.",
      },
      {
        q: "Can you handle preorders and limited releases?",
        a: "We can plan preorder labels, expected dates, purchase limits and stock behaviour. The method varies by platform, and payment timing should be clear to the buyer.",
      },
      {
        q: "Can the store work with my third-party warehouse?",
        a: "Often it can, through a connector or API. We confirm what your warehouse supports, which fields must pass across and how errors will be caught.",
      },
      {
        q: "Can one store serve retail shoppers and stockists?",
        a: "Sometimes. Separate price lists and terms may fit within one platform, or may be cleaner as a second storefront. We compare both against your plan and budget.",
      },
      {
        q: "Will I lose search traffic if I change platforms?",
        a: "Any move carries some risk. We plan redirects, carry over page content and titles where possible and check for broken links after launch.",
      },
      {
        q: "Do I need a French version of my store?",
        a: "Possibly, if you sell into Quebec. Ask a legal adviser what applies to you. We can structure a second language and you supply or approve the translation.",
      },
      {
        q: "Are you a Vancouver company?",
        a: "No. Bixeltek is in Hyderabad, India, and we do not have a Vancouver office. Projects are run remotely, so agree on meeting times with us early.",
      },
      {
        q: "Who controls the store after handover?",
        a: "Your business should hold the domain, platform account, payment account and customer records. We recommend that code ownership, licences and support terms are set out in the agreement.",
      },
      {
        q: "Do you help after launch?",
        a: "Ongoing support can be scoped for fixes, updates and improvements. Ask us to state what is covered, how to report a problem and what is billed separately.",
      },
      {
        q: "Will a new store increase my sales?",
        a: "Nobody can promise that. A better store can remove obstacles, but demand, price, product and marketing still decide much of the outcome.",
      },
    ],
  },

  /* ───────────── FINAL CTA ───────────── */
  finalCta: {
    eyebrow: "WHERE SHOULD IT GO NEXT?",
    h2: "Tell us what you make and who you want to reach",
    body:
      "Send us your current store, or just a description of your product and plans. We will talk through what ecommerce website development in Vancouver should include for your business, and what it can leave out.",
    cta: {
      label: "Start the Conversation",
      source: "vancouver-ecom-final",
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
      "Bixeltek · Online Store Development for Vancouver and Metro Vancouver Brands",
  },

  /* ───────────── INDUSTRIES WE SERVE ───────────── */
  personas: {
    eyebrow: "IS THIS YOU?",
    h2: "Starting points for different kinds of seller",
    intro:
      "Find the description closest to your business. Your actual plan may borrow from more than one.",
    items: [
      {
        icon: "rocket",
        who: "A new brand leaving the market stall",
        start:
          "Launch a focused store with a small range, clear shipping terms and room to add products.",
      },
      {
        icon: "shirt",
        who: "An outdoor or activewear label",
        start:
          "Improve fit information, variant selection and release planning.",
      },
      {
        icon: "utensils",
        who: "A food or seafood seller",
        start:
          "Set ship days, delivery areas and product details around freshness.",
      },
      {
        icon: "shopping-bag",
        who: "A wellness or beauty brand",
        start:
          "Make reordering, bundles and subscriptions simple to manage.",
      },
      {
        icon: "store",
        who: "A neighbourhood retailer going online",
        start:
          "Share suitable stock with a web store and offer pickup or local delivery.",
      },
      {
        icon: "factory",
        who: "A small-batch or made-to-order maker",
        start:
          "Collect options, explain lead times and take deposits or quote requests.",
      },
      {
        icon: "boxes",
        who: "An importer or distributor",
        start:
          "Publish a trade catalogue with account access and order requests.",
      },
      {
        icon: "briefcase-business",
        who: "A supplier to productions and venues",
        start:
          "Let buyers check the range and request quotes against their dates.",
      },
    ],
  },

  /* ───────────── IMPLEMENTATION FLAGS ───────────── */
  flags: [
    {
      id: "VA1",
      kind: "CONFIRM",
      where: "seo",
      note:
        "Validate search volume and difficulty for the primary and secondary phrases. They are based on the wording of competing pages, not keyword tool data.",
    },
    {
      id: "VA2",
      kind: "CONFIRM",
      where: "seo",
      note:
        "Check that /canada/vancouver exists and the ecommerce route is live before publishing its canonical URL.",
    },
    {
      id: "VA3",
      kind: "CONFIRM",
      where: "hero, local",
      note:
        "Product and district examples are illustrative market context, not Bixeltek clients or locations.",
    },
    {
      id: "VA4",
      kind: "CONFIRM",
      where: "local, personas",
      note:
        "Approve the target segments before launch, especially film and event suppliers and importers.",
    },
    {
      id: "VA5",
      kind: "CONFIRM",
      where: "scope, faq",
      note:
        "Confirm delivery capability for subscriptions, preorders, load testing, warehouse connections and post-launch support.",
    },
    {
      id: "VA6",
      kind: "CONFIRM",
      where: "india, faq",
      note:
        "Have GST, PST, B.C. consumer protection, PIPA, CASL and French language wording reviewed. This page is not legal or tax advice.",
    },
    {
      id: "VA7",
      kind: "CONFIRM",
      where: "india, underperform",
      note:
        "Recheck US de minimis and tariff wording immediately before publishing and schedule regular reviews.",
    },
    {
      id: "VA8",
      kind: "CONFIRM",
      where: "proof",
      note:
        "Verify case-study URLs and approve the reworded descriptions and chips.",
    },
    {
      id: "VA9",
      kind: "CONFIRM",
      where: "finalCta, why, faq",
      note:
        "Confirm the preferred Canadian contact route, meeting hours and billing currency.",
    },
    {
      id: "VA10",
      kind: "CONFIRM",
      where: "all",
      note:
        "Compile against the real EcommerceCityPage interface and preview in the page renderer.",
    },
  ],
};

export default vancouverEcommerce;