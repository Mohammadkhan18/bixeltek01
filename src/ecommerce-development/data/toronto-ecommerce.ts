// data/toronto-ecommerce.ts
//
// TORONTO — ONTARIO, CANADA
//
// Content positioning:
// One connected commerce system for Toronto businesses that sell
// both direct to consumers and wholesale.
// Apparel, food and beverage, wholesale and supply businesses.
//
// SEO primary keyword:
// ecommerce website development in Toronto
//
// Search volume and keyword difficulty require validation through
// Google Keyword Planner, Semrush or Search Console.
//
// Bixeltek is based in Hyderabad, India. Do not imply a Toronto office,
// local team or Canadian client portfolio.

import type { EcommerceCityPage } from "../types";

export const torontoEcommerce: EcommerceCityPage = {
  city: "Toronto",
  slug: "canada/toronto/ecommerce-development",

  /* ───────────── SEO ───────────── */
  seo: {
    title: "Ecommerce Website Development in Toronto | Bixeltek",
    description:
      "Ecommerce website development in Toronto for brands, food producers and wholesalers. Connect retail checkout, B2B ordering, stock and Canadian payments.",
    url: "https://bixeltek.com/canada/toronto/ecommerce-development",
    breadcrumb: [
      { label: "Home", href: "/" },
      { label: "Toronto", href: "/canada/toronto" },
      {
        label: "Ecommerce Development",
        href: "/canada/toronto/ecommerce-development",
      },
    ],
    parentHref: "/services/ecommerce-development",
    primaryKeyword: "ecommerce website development in Toronto",
    secondaryKeywords: [
      "ecommerce website development company in Toronto",
      "ecommerce development agency Toronto",
      "ecommerce website design Toronto",
      "online store development Toronto",
      "Shopify development Toronto",
      "WooCommerce development Toronto",
      "custom ecommerce development Toronto",
      "B2B ecommerce development Toronto",
      "wholesale ecommerce website Canada",
      "ecommerce development GTA",
      "ecommerce website redesign Toronto",
    ],
    supportingTerms: [
      "Greater Toronto Area ecommerce",
      "B2B online ordering",
      "apparel wholesale ecommerce",
      "food and beverage online ordering",
      "wholesale ordering portal",
      "product catalogue website",
      "quote request workflow",
      "Interac Debit online payments",
      "GST and HST checkout setup",
      "Canada Post shipping integration",
      "local delivery and pickup",
      "inventory management",
      "ERP and ecommerce integration",
      "French ecommerce for Quebec customers",
      "CAD online store",
      "accessible ecommerce website Ontario",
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
    eyebrow: "ECOMMERCE DEVELOPMENT · TORONTO, ONTARIO",
    h1: "Sell Retail and Wholesale Without Running Your Business Twice",
    highlight: "Without Running Your Business Twice",
    body: [
      "You might ship one order to a shopper in Leslieville, take a case order from a café on Queen West and quote a bulk buyer in Vaughan, all on the same afternoon. If each of those runs through a different spreadsheet, inbox or app, your team spends its day copying details and checking what is really in stock.",
      "We build ecommerce websites for Toronto businesses that need the storefront and the operation to agree. Your retail checkout, wholesale ordering, product catalogue and inventory can be planned as one system, shaped around how you price, pack and ship. Whether you are opening your first online store or replacing one you have outgrown, we help you give every buyer a clear way to order.",
    ],
    cta: {
      label: "Discuss Your Ecommerce Project",
      source: "toronto-ecom-hero",
    },
    secondaryCta: {
      label: "Explore What We Build",
      source: "toronto-ecom-hero-secondary",
    },
    supportingLine: [
      "B2B & B2C Ecommerce",
      "Canadian Checkout Setup",
      "Shopify",
      "WooCommerce",
      "Custom Ecommerce",
      "Business Integrations",
    ],
    trustLine:
      "Based in Hyderabad, India · Remote ecommerce development for Toronto businesses",
  },

  /* ───────────── 2 · WHERE YOU LOSE ORDERS ───────────── */
  underperform: {
    eyebrow: "SOUND FAMILIAR?",
    h2: "Your store takes the order. Who is doing the rest of the work?",
    body: [
      "A storefront can look finished while your team still confirms stock by hand, emails wholesale price lists and retypes orders into accounting software. Toronto shoppers have plenty of places to buy, and your trade customers have other suppliers. When ordering from you takes extra messages and waiting, some of them will not bother.",
    ],
    cta: {
      label: "Review My Current Store",
      source: "toronto-ecom-underperform",
    },
    indiaFrictions: [
      {
        title: "“Our wholesale customers still order by email.”",
        text: "Price lists go out as attachments and orders come back in every format. We can scope approved trade accounts with their own prices, case quantities and reorder lists, so your buyers place clean orders and your team stops retyping them.",
      },
      {
        title: "“We sold something online that we had already sold elsewhere.”",
        text: "When your website, shop counter and wholesale desk each keep their own count, overselling follows. We review where your stock record lives and scope supported connections so your channels work from the same figures.",
      },
      {
        title: "“People add to cart and leave once they see shipping.”",
        text: "A surprise at the last step can undo everything before it. We set up shipping rates, pickup and local delivery options to show as early as your platform and carriers allow.",
      },
      {
        title: "“Our apps do not talk to each other.”",
        text: "Adding an app for every new need can leave you with overlapping fees and conflicting data. We map what each tool does, remove the duplication we can and integrate the systems worth keeping.",
      },
      {
        title: "“Customers keep asking about sizes, ingredients or specifications.”",
        text: "If the product page leaves questions open, your inbox fills up and buyers hesitate. We structure size guides, ingredient and allergen fields, spec sheets and documents to suit what you sell.",
      },
      {
        title: "“We have outgrown our first store.”",
        text: "A setup that handled a few dozen products may struggle with large catalogues, several price levels or a second location. We assess what to keep, what to rebuild and whether a platform move is justified.",
      },
    ],
  },

  /* ───────────── 3 · LOCAL MARKET ───────────── */
  local: {
    eyebrow: "BUILT AROUND HOW TORONTO SELLS",
    h2: "A Fashion District label and a Rexdale supplier need different stores",
    intro:
      "Toronto's commerce runs from downtown studios and neighbourhood shopfronts to employment areas such as Rexdale-Airport, South Etobicoke, Downsview and Tapscott. Food, apparel, wholesale and supply businesses each sell in their own way, so we start with your buyers and your fulfilment before choosing features.",
    categories: [
      {
        icon: "shirt",
        title: "Apparel makers and fashion labels",
        text: "Toronto's fashion sector spans retail, manufacturing and wholesale. We can organise size and colour variants, fit information, pre-orders and a separate wholesale view for stockists, so your direct customers and retail partners each see what applies to them.",
      },
      {
        icon: "utensils",
        title: "Food and beverage producers",
        text: "Bakeries, specialty food makers and beverage businesses often work with batches, order cut-offs and short shelf lives. We plan pack sizes, delivery days, pickup slots and product information around what you can prepare and ship.",
      },
      {
        icon: "boxes",
        title: "Wholesalers, importers and distributors",
        text: "Your buyers may order by the case or pallet under agreed terms. We can scope account approval, customer-specific pricing, minimum quantities, quick reorder and quote requests around the way your sales team already works.",
      },
      {
        icon: "factory",
        title: "Manufacturers and industrial suppliers",
        text: "Buyers sourcing parts, materials or equipment need to confirm fit before they ask for a price. We can build searchable catalogues with specifications, downloadable documents and enquiry forms that capture quantity and timing.",
      },
      {
        icon: "shopping-bag",
        title: "Independent retailers and neighbourhood shops",
        text: "If you already have a storefront, your website should work alongside it. We can set up online browsing, in-store pickup, local delivery and stock that reflects what your POS can reliably share.",
      },
      {
        icon: "briefcase-business",
        title: "Office, hospitality and corporate suppliers",
        text: "Business customers often need approval, purchase order references and repeat deliveries. We can plan account-based ordering and quotation routes that fit those steps instead of pushing everyone through a consumer checkout.",
      },
    ],
    areasIntro:
      "We treat Toronto and the surrounding municipalities as a connected market, while keeping delivery rules and service areas true to where your business actually operates.",
    areas: [],
    confirm:
      "These are market contexts, not claims that Bixeltek has offices, clients or physical operations in Toronto. Do not imply that every Toronto business sells wholesale or that every project requires B2B functionality.",
  },

  /* ───────────── 4 · CANADIAN CHECKOUT AND DELIVERY ───────────── */
  // The "india" key is retained for the shared interface.
  // Its visible content is for Canada.
  india: {
    eyebrow: "READY FOR CANADIAN CUSTOMERS",
    h2: "Get payment, tax and delivery right before you launch",
    intro:
      "A Toronto store can quickly find itself shipping to other provinces, each with its own tax and delivery considerations. We scope these requirements with you before development, and your accountant and legal adviser confirm the rules that apply to your business.",
    items: [
      {
        icon: "wallet",
        title: "Canadian payment options",
        text: "We assess cards, digital wallets and Interac Debit against your platform and payment processor. Availability depends on the provider and your merchant account, so we confirm each method before it goes into scope.",
      },
      {
        icon: "receipt",
        title: "GST, HST and provincial taxes",
        text: "Ontario sales generally carry 13% HST, while the rate for other destinations depends on the place of supply and may involve separate provincial taxes. We configure tax settings to your accountant's instructions and test them by destination.",
      },
      {
        icon: "truck",
        title: "Shipping, pickup and local delivery",
        text: "We configure rates, zones, cut-off times and tracking around carriers such as Canada Post, Purolator or your courier. Local delivery and pickup can sit alongside national shipping where your operation supports them.",
      },
      {
        icon: "languages",
        title: "English and French storefronts",
        text: "If you sell to customers in Quebec, French-language requirements are likely to apply to your store. We can structure product pages, checkout and notifications in both languages using translations you approve.",
      },
      {
        icon: "package",
        title: "Returns and order communication",
        text: "Your customers should be able to find your terms before they pay. We set up order statuses, confirmation messages and return or refund workflows that follow your published policies.",
      },
      {
        icon: "shield",
        title: "Privacy, email consent and accessibility",
        text: "We plan consent choices and data handling with PIPEDA and Canada's anti-spam law (CASL) in mind. Ontario organisations with 50 or more employees also have website accessibility duties under the AODA, which we can build into scope.",
      },
    ],
    confirm:
      "Validate payment eligibility, carrier integrations, tax registration and rates, Quebec language duties, privacy, CASL, consumer protection and AODA obligations with the merchant and qualified advisers before promising a specific feature.",
  },

  /* ───────────── 5 · SCOPE ───────────── */
  scope: {
    eyebrow: "WHAT WE BUILD",
    h2: "A storefront your customers like and a back office your team can run",
    intro:
      "Good ecommerce website development in Toronto covers more than page design. We look at how your customers find products, how trade buyers order and what your team has to do after each sale.",
    items: [
      {
        icon: "store",
        title: "Ecommerce website design and development",
        text: "We design and build your store around your brand and buyers, with mobile-first layouts, category and product pages, cart, checkout and the information customers need to decide.",
      },
      {
        icon: "search",
        title: "Product catalogues and search",
        text: "We organise categories, filters, variants and product attributes so your customers can narrow a large range quickly. Trade catalogues can include spec sheets and enquiry actions.",
      },
      {
        icon: "users",
        title: "Wholesale and B2B ordering",
        text: "We can scope approved business accounts, price levels, minimum order quantities, quote requests and repeat ordering, either inside your store or as a separate portal.",
      },
      {
        icon: "wallet",
        title: "Checkout and payment integration",
        text: "We configure your approved payment provider, checkout fields, taxes and order totals, then test successful, declined and pending payments along with refunds.",
      },
      {
        icon: "package",
        title: "Inventory and order workflows",
        text: "We set up stock, variants, order stages and staff permissions so your team can see what needs picking, packing, delivery or follow-up.",
      },
      {
        icon: "plug",
        title: "Business system integrations",
        text: "We assess your POS, accounting, ERP, shipping and marketing tools and connect them where suitable APIs or supported connectors exist.",
      },
    ],
    note:
      "Product photography, copywriting, French translation, bulk catalogue entry, paid campaigns and ongoing SEO are separate deliverables unless specifically included in the proposal.",
    cta: {
      label: "Discuss My Store Requirements",
      source: "toronto-ecom-scope",
    },
  },

  /* ───────────── 6 · PROCESS ───────────── */
  process: {
    eyebrow: "HOW WE WORK",
    h2: "We map your order flow before we touch a theme",
    intro:
      "The platform matters less than whether it fits your day. We first learn who buys from you, how orders move and where your team loses time.",
    steps: [
      {
        title: "Understand your buyers and operation",
        text: "We review your products, sales channels, price levels, order handling and fulfilment to see where retail and wholesale should share a process and where they should not.",
        get: "A clear summary of your buyer types, order flow and pain points.",
      },
      {
        title: "Map requirements and platform",
        text: "We compare Shopify, WooCommerce and custom development against your catalogue, workflows, integrations, running costs and ownership needs.",
        get: "An agreed written scope, platform choice and estimate.",
      },
      {
        title: "Plan the buying experience",
        text: "We structure the sitemap, categories, search, product pages and account journeys, including French layouts where your project needs them.",
        get: "Approved sitemap, category structure and page layouts.",
      },
      {
        title: "Build, integrate and test scenarios",
        text: "We build the store, connect approved payment, shipping and business systems, and test trade pricing, tax by destination, payment states and mobile use.",
        get: "A tested staging store covering customer and staff workflows.",
      },
      {
        title: "Launch and improve",
        text: "After your approval, we launch, hand over the agreed access and documentation, and use analytics and feedback to rank what to improve next.",
        get: "Live store handover, documentation and improvement priorities.",
      },
    ],
    cta: {
      label: "Plan My Ecommerce Project",
      source: "toronto-ecom-process",
    },
  },

  /* ───────────── 7 · CUSTOMER JOURNEY ───────────── */
  measure: {
    eyebrow: "FROM SEARCH TO REORDER",
    h2: "Find where your buyers stall, then fix that step",
    intro:
      "A first-time shopper and a returning stockist need different things from your site. We design a route for each and set up measurement so your decisions rest on what buyers actually do.",
    items: [
      {
        title: "1. Get discovered",
        text: "Clear category structure, descriptive page titles and sound technical foundations help search engines understand what you sell.",
      },
      {
        title: "2. Judge the product",
        text: "Images, sizes, ingredients, specifications, availability and pricing answer the questions buyers have before they commit.",
      },
      {
        title: "3. Take the right route",
        text: "Shoppers add to cart, while trade buyers sign in, apply for an account or request a quote.",
      },
      {
        title: "4. Check out with no surprises",
        text: "Delivery options, taxes, totals and accepted payment methods are presented clearly before the order is placed.",
      },
      {
        title: "5. Stay informed",
        text: "Confirmations, status updates and tracking reduce the need for customers to ask where an order is.",
      },
      {
        title: "6. Come back and reorder",
        text: "Accounts, order history, reorder lists and permission-based follow-ups make the next purchase quicker.",
      },
    ],
    note:
      "We can configure measurement for searches, product views, quote requests, add-to-cart, checkout and completed orders, subject to your platform and consent choices. Analytics shows where to look; it does not guarantee sales or conversion results.",
  },

  /* ───────────── WHY BIXELTEK ───────────── */
  why: {
    eyebrow: "WHY BIXELTEK",
    h2: "Why work with us when Toronto has no shortage of web agencies?",
    intro:
      "Choosing an ecommerce website development company in Toronto should come down to fit, not proximity. We are based in Hyderabad and work remotely. What we offer is attention to your whole order process, clear scope and the option to build custom workflows when a theme and a few apps are not enough.",
    pillars: [
      {
        icon: "route",
        title: "We start with your order flow",
        text: "We learn how a sale moves from enquiry to delivery before recommending features, so your store supports the way your team works.",
      },
      {
        icon: "users",
        title: "We plan for two kinds of buyer",
        text: "If you sell direct and wholesale, we can give each audience suitable prices, access and ordering steps while you manage one catalogue where the platform allows.",
      },
      {
        icon: "layers",
        title: "We match the platform to the job",
        text: "Shopify, WooCommerce and custom development involve different fees, flexibility and upkeep. We explain the trade-offs for your case before you commit.",
      },
      {
        icon: "package",
        title: "We think past the checkout",
        text: "Stock, picking, delivery, returns and accounting are part of the project conversation, not an afterthought once the design is done.",
      },
      {
        icon: "code",
        title: "We can build what themes cannot",
        text: "Quote workflows, custom pricing rules, business accounts and system connections can be assessed for custom development.",
      },
      {
        icon: "shield-check",
        title: "We name the dependencies early",
        text: "Payment processors, carrier APIs, ERP access, platform limits and legal requirements can change a project. We raise them before promising a feature.",
      },
    ],
    askTitle: "Questions to ask before choosing your ecommerce development partner",
    askList: [
      "How will you handle retail and wholesale pricing?",
      "Where will my stock record live, and what syncs with it?",
      "Which platform suits my catalogue, and what will it cost to run?",
      "How will taxes be set up and tested for each destination?",
      "What happens to my search visibility if I move platforms?",
      "How will we communicate across time zones?",
      "Who owns the store, source code, domain and customer data?",
      "What support and maintenance are included after launch?",
    ],
    closingNote:
      "We do not promise rankings or sales. We agree on your requirements, explain the trade-offs and build what is written into your scope.",
    cta: {
      label: "Discuss My Ecommerce Requirements",
      source: "toronto-ecom-why",
    },
  },

  /* ───────────── PROOF ───────────── */
  proof: {
    eyebrow: "OUR WORK",
    h2: "See how we handle large catalogues and connected commerce",
    caseStudy: {
      client: "OMA Computer Systems",
      imageKey: "oma",
      challenge:
        "OMA Computer Systems needed an online catalogue capable of presenting more than 2,000 IT and computer hardware products in a structured ecommerce experience.",
      delivered:
        "We developed a WordPress and WooCommerce store with product categories, filters, comparison, wishlist and cart functionality, giving customers a more structured way to browse the catalogue.",
      chips: [
        "WordPress",
        "WooCommerce",
        "2,000+ Products",
        "Product Filters",
        "Product Comparison",
        "Wishlist & Cart",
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
          "Guerr Clothing required a direct-to-consumer commerce setup supported by mobile applications and a backend capable of managing products, customers and orders.",
        delivered:
          "We built Android and iOS applications with a custom Medusa commerce backend, including checkout, payment integration, abandoned-cart recovery, affiliate workflows and a custom administration panel. Guerr Clothing is Bixeltek's own brand, not a client.",
        chips: [
          "Custom Medusa Backend",
          "Android & iOS",
          "Payment Integration",
          "Checkout",
          "Affiliate Workflows",
          "Custom Admin",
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
      "These projects demonstrate Bixeltek's ecommerce capabilities. They are not Toronto or Canadian client references. Add local client proof only when it is verified and approved.",
  },

  /* ───────────── FAQ ───────────── */
  faq: {
    eyebrow: "BUYER QUESTIONS",
    h2: "Still Got Any Questions?",
    items: [
      {
        q: "How do I choose an ecommerce website development company in Toronto?",
        a: "Look past the portfolio screenshots. Ask how the team will handle your pricing, stock, fulfilment, taxes and existing software, and get the scope and ownership terms in writing. We start with those questions before recommending a platform.",
      },
      {
        q: "How much does a Toronto online store cost to build?",
        a: "It depends on the platform, catalogue size, design needs, integrations, languages and custom workflows. A simple retail store is a very different job from a wholesale portal connected to an ERP. We provide an estimate once the scope is agreed, separate from platform, app and payment fees.",
      },
      {
        q: "How long does it take to build an online store?",
        a: "Timing depends on catalogue size, content readiness, design approvals and integrations. We give you a project timeline after reviewing the scope. If you have a seasonal deadline such as holiday sales, tell us early so we can plan phases around it.",
      },
      {
        q: "Can my store serve both Toronto and the wider GTA?",
        a: "Yes. We can set delivery zones, charges and cut-off times for Toronto, Mississauga, Brampton, Vaughan, Markham or any other area you serve, alongside pickup and national shipping.",
      },
      {
        q: "Can you build a B2B website for wholesalers and manufacturers?",
        a: "Yes. We can scope trade accounts, price levels, case quantities, spec sheets, quote requests and reordering. The right setup depends on whether buyers should order directly or submit requests for your team to approve.",
      },
      {
        q: "Can retail and wholesale customers use the same store?",
        a: "Often, yes. It depends on how different your pricing, catalogue and checkout rules are and what your platform and plan support. Where one store would become confusing, we can recommend a separate trade portal that shares product and stock data.",
      },
      {
        q: "Should I choose Shopify, WooCommerce or a custom build?",
        a: "Shopify is hosted and simpler to run, WooCommerce gives more control but needs more upkeep, and custom development suits workflows that neither handles well. We compare them against your catalogue, integrations and budget.",
      },
      {
        q: "Can you add French for customers in Quebec?",
        a: "Yes. We can scope French and English product pages, checkout and notifications. You provide or approve the translations unless translation is included, and a legal adviser should confirm what Quebec's language law requires of your business.",
      },
      {
        q: "Can my store accept Interac Debit?",
        a: "It may, depending on your payment processor, platform and checkout method. Support differs between providers, and some offer it only through digital wallets. We confirm what your setup can do before including it.",
      },
      {
        q: "Can you connect my store to our POS, ERP or accounting software?",
        a: "We can assess it. The work depends on API or connector availability, access, licensing and data quality. We review these before promising automatic stock or order synchronisation.",
      },
      {
        q: "Can you move my existing store to a new platform?",
        a: "Yes, where your current platform allows the data to be exported. We can plan product, customer and order migration, redirects for changed URLs, data checks and post-launch testing to reduce disruption.",
      },
      {
        q: "Can you set up shipping across Canada and to the United States?",
        a: "We can configure carriers, rates and zones for the destinations you serve. For US orders, confirm current duties, customs paperwork and carrier rules with your broker or carrier, as these can change.",
      },
      {
        q: "Will my store comply with Canadian privacy and email rules?",
        a: "We can build consent options, unsubscribe handling and data practices to your requirements. Compliance also depends on how your business operates, so your legal adviser should confirm obligations under PIPEDA, CASL, provincial laws and any new privacy legislation.",
      },
      {
        q: "Can you improve our current store without rebuilding it?",
        a: "Yes. We can review product discovery, mobile use, checkout, speed, analytics and order handling. If your platform can support the fixes, a rebuild may not be needed.",
      },
      {
        q: "Does Bixeltek have an office in Toronto?",
        a: "No. We are based in Hyderabad, India, and work with you remotely. We agree meeting times that account for the time difference and confirm project communication before work begins.",
      },
      {
        q: "Who owns my ecommerce website and customer data?",
        a: "Your business should keep control of its domain, store account and customer data. Source code, design files, third-party licences, access and handover terms should be written into the project agreement.",
      },
      {
        q: "Can you guarantee more online sales?",
        a: "No. Sales also depend on your products, pricing, competition, fulfilment and marketing. We build the agreed store, set up measurement and help you find customer-experience problems worth fixing.",
      },
    ],
  },

  /* ───────────── FINAL CTA ───────────── */
  finalCta: {
    eyebrow: "LET'S SIMPLIFY HOW YOU SELL",
    h2: "Ready to stop retyping orders?",
    body:
      "Tell us what you sell, who buys it and where the process slows you down. If you need ecommerce website development in Toronto, we will help you plan a store, ordering experience and integrations that fit how your business runs.",
    cta: {
      label: "Discuss My Ecommerce Project",
      source: "toronto-ecom-final",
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
      "Bixeltek · Ecommerce Website Development · Serving Toronto and the GTA Remotely",
  },

  /* ───────────── INDUSTRIES WE SERVE ───────────── */
  personas: {
    eyebrow: "WHO WE BUILD FOR",
    h2: "Built for the way your customers order",
    intro:
      "You may sell one item at a time, by the case or by quotation. We plan the store around what each of your buyers needs to see and do.",
    items: [
      {
        icon: "shirt",
        who: "Fashion and apparel labels",
        start:
          "Show sizes, colours and fit clearly for shoppers, with a separate ordering route for stockists.",
      },
      {
        icon: "utensils",
        who: "Food and beverage businesses",
        start:
          "Organise pack sizes, order cut-offs, delivery days and pickup around your production schedule.",
      },
      {
        icon: "boxes",
        who: "Wholesalers, distributors and importers",
        start:
          "Give approved buyers their own prices, case quantities and quick reordering.",
      },
      {
        icon: "factory",
        who: "Manufacturers and industrial suppliers",
        start:
          "Publish a searchable catalogue with specifications, documents and quote requests.",
      },
      {
        icon: "shopping-bag",
        who: "Independent retailers",
        start:
          "Add online ordering with pickup and local delivery alongside your physical shop.",
      },
      {
        icon: "briefcase-business",
        who: "Corporate and hospitality suppliers",
        start:
          "Support account ordering, purchase order references and repeat deliveries.",
      },
      {
        icon: "store",
        who: "Multi-location retailers",
        start:
          "Connect online orders with the location stock and fulfilment your systems can support.",
      },
      {
        icon: "rocket",
        who: "D2C and growing online brands",
        start:
          "Launch a branded store with a direct customer relationship and room to add channels.",
      },
    ],
  },

  /* ───────────── IMPLEMENTATION FLAGS ───────────── */
  flags: [
    {
      id: "TO1",
      kind: "CONFIRM",
      where: "seo",
      note:
        "Primary phrase chosen from wording used by competing Toronto service pages. Validate volume, difficulty and intent in Google Keyword Planner, Semrush or Search Console before SEO sign-off.",
    },
    {
      id: "TO2",
      kind: "CONFIRM",
      where: "seo",
      note:
        "Confirm that /canada/toronto exists for the breadcrumb and that /canada/toronto/ecommerce-development is live before publishing the canonical URL.",
    },
    {
      id: "TO3",
      kind: "CONFIRM",
      where: "local",
      note:
        "Neighbourhoods, employment areas and municipalities describe market context and delivery examples, not Bixeltek offices or clients.",
    },
    {
      id: "TO4",
      kind: "CONFIRM",
      where: "local, personas",
      note:
        "Confirm that apparel, food, wholesale and supply are the target segments for Toronto.",
    },
    {
      id: "TO5",
      kind: "CONFIRM",
      where: "india, scope, faq",
      note:
        "Validate payment providers, Interac Debit support, carrier connections and POS, ERP or accounting integrations for each project.",
    },
    {
      id: "TO6",
      kind: "CONFIRM",
      where: "india, faq",
      note:
        "Have a qualified Canadian adviser review tax, privacy, CASL, consumer protection, AODA and Quebec language wording. Bill C-36 was a proposal at the time of writing, so recheck its status. This page is not legal or tax advice.",
    },
    {
      id: "TO7",
      kind: "CONFIRM",
      where: "hero, india, scope",
      note:
        "Confirm that Bixeltek can deliver and test French storefronts, and who owns translation.",
    },
    {
      id: "TO8",
      kind: "CONFIRM",
      where: "proof",
      note:
        "OMA and Guerr are Bixeltek project examples, not Toronto client references. Verify case-study URLs and approve descriptions before publication.",
    },
    {
      id: "TO9",
      kind: "CONFIRM",
      where: "finalCta, why, faq",
      note:
        "Confirm the India phone and WhatsApp numbers for Canadian prospects, available meeting hours across time zones and the billing currency.",
    },
    {
      id: "TO10",
      kind: "CONFIRM",
      where: "all",
      note:
        "Type-check this object against the live EcommerceCityPage interface and page renderer before release.",
    },
  ],
};

export default torontoEcommerce;