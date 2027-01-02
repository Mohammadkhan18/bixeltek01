
// data/riyadh-ecommerce.ts
//
// RIYADH PAGE
// Content direction: Saudi-local commerce, Arabic/English buying journeys,
// local checkout, fulfilment, wholesale and repeat ordering.
//
// SEO NOTE:
// Primary keyword selected from live commercial SERPs.
// Search volume / keyword difficulty not verified in Keyword Planner,
// Semrush or Search Console.
//
// BIXELTEK POSITIONING:
// Bixeltek is based in Hyderabad and serves businesses in Saudi Arabia.
// Do not imply a Riyadh office, local Riyadh team or Riyadh client portfolio.
//
// CLAIMS:
// No invented Riyadh clients, testimonials, ratings, prices, timelines,
// integrations or performance metrics.

import type { EcommerceCityPage } from "../types";

export const riyadhEcommerce: EcommerceCityPage = {
  city: "Riyadh",
  slug: "saudi-arabia/riyadh/ecommerce-development",

  /* ───────────── SEO ───────────── */
  seo: {
    title: "Ecommerce Website Development in Riyadh | Bixeltek",
    description:
      "Ecommerce website development in Riyadh for retailers, D2C brands and wholesalers. Arabic and English stores, Shopify, WooCommerce and custom commerce.",
    url: "https://bixeltek.com/saudi-arabia/riyadh/ecommerce-development",
    breadcrumb: [
      { label: "Home", href: "/" },
      { label: "Riyadh", href: "/saudi-arabia/riyadh" },
      {
        label: "Ecommerce Development",
        href: "/saudi-arabia/riyadh/ecommerce-development",
      },
    ],
    parentHref: "/services/ecommerce-development",
    primaryKeyword: "ecommerce website development in Riyadh",
    secondaryKeywords: [
      "ecommerce website development company in Riyadh",
      "ecommerce development company in Riyadh",
      "ecommerce website design Riyadh",
      "online store development Riyadh",
      "Shopify development Riyadh",
      "WooCommerce development Saudi Arabia",
      "custom ecommerce development Saudi Arabia",
      "B2B ecommerce Saudi Arabia",
      "ecommerce SEO Saudi Arabia",
      "Arabic ecommerce website development",
    ],
    supportingTerms: [
      "Arabic and English online store",
      "right-to-left ecommerce website",
      "Saudi ecommerce checkout",
      "mada payment integration",
      "Apple Pay checkout",
      "Saudi online payment gateway",
      "Salla and Zid store migration",
      "wholesale ecommerce portal",
      "B2B online ordering",
      "SAR product pricing",
      "ZATCA e-invoicing integration",
      "Saudi National Address delivery",
      "SPL shipping integration",
      "Riyadh online store",
      "شركة تصميم متاجر إلكترونية في الرياض",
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
    eyebrow: "ECOMMERCE DEVELOPMENT · RIYADH, SAUDI ARABIA",
    h1: "Build an Online Store That Works the Way Riyadh Buys",
    highlight: "Riyadh Buys",
    body: [
      "Your customers may discover your products on Instagram, compare them on Google, ask a question on WhatsApp and expect to complete the purchase on their phone. If your store makes them switch between conversations to confirm the price, availability, delivery or payment, you are adding friction to a purchase they were already considering.",
      "We build ecommerce websites around the way your business sells in Saudi Arabia: Arabic and English shopping experiences, right-to-left layouts, Saudi Riyal pricing, locally relevant payment options and delivery workflows that make sense for your operation. Whether you run a retail brand, sell through a wholesale market, manage a growing product catalogue or are moving beyond social-commerce orders, we plan the buying journey and the systems behind it before choosing the platform.",
    ],
    cta: { label: "Get In Touch", source: "riyadh-ecom-hero" },
    secondaryCta: {
      label: "Explore What We Build",
      source: "riyadh-ecom-hero-secondary",
    },
    supportingLine: [
      "Arabic & English Stores",
      "Shopify",
      "WooCommerce",
      "Custom Ecommerce",
      "B2B Ordering",
      "Saudi Checkout",
    ],
    trustLine:
      "Based in Hyderabad · Working with businesses across Saudi Arabia and other markets",
  },

  /* ───────────── 2 · WHERE YOU LOSE ORDERS ───────────── */
  underperform: {
    eyebrow: "SOUND FAMILIAR?",
    h2: "Where is your online store making Riyadh customers work too hard?",
    body: [
      "A customer can find your product and still leave because the store does not answer the questions that matter before payment. The issue may be the Arabic experience, unclear delivery charges, a payment method they do not use, or a catalogue that is difficult to navigate. Find the problem that sounds familiar, then see how we would approach it.",
    ],
    cta: {
      label: "Review My Current Store",
      source: "riyadh-ecom-underperform",
    },
    indiaFrictions: [
      {
        title: "“My customers browse in Arabic, but the store feels built only for English.”",
        text: "A translated menu is not a complete Arabic shopping experience. If the layout still behaves like a left-to-right English store, navigation, product details and checkout can feel awkward. We plan Arabic content and right-to-left behaviour across the full buying journey, then check the English experience alongside it.",
      },
      {
        title: "“Customers ask about delivery before they are willing to pay.”",
        text: "A vague delivery promise creates hesitation, especially when charges or delivery areas only become clear at the end. We plan delivery zones, charges, estimated delivery information and the relevant fulfilment options before checkout, based on the courier services and operating rules you use.",
      },
      {
        title: "“People reach checkout but do not complete the payment.”",
        text: "A checkout designed around payment methods your customers do not recognise can interrupt an otherwise ready purchase. We plan the payment experience around the Saudi providers available to your business, including mada and supported digital wallets, and test successful, failed and pending transactions.",
      },
      {
        title: "“My products sell, but every order still needs someone from my team.”",
        text: "If your team confirms stock, repeats prices, calculates quantities and collects delivery details manually, the website is not doing enough. We structure product information, variants, stock and order capture so routine purchases can move forward without a conversation every time.",
      },
      {
        title: "“Wholesale buyers still need to call us for every quotation.”",
        text: "Retail checkout is not enough when customers order in bulk, negotiate quantities or buy at account-specific prices. We can build a separate B2B buying journey with dealer accounts, quantity rules, quote requests and repeat ordering, while keeping the public storefront straightforward.",
      },
      {
        title: "“Our store works, but we cannot see what is stopping customers.”",
        text: "Without reliable event tracking, you may know how many orders arrived but not where interested buyers dropped out. We configure measurement for product discovery, add-to-cart, checkout and completed orders, then use the data to decide what deserves attention first.",
      },
    ],
  },

  /* ───────────── 3 · WHAT YOU SELL ───────────── */
  local: {
    eyebrow: "BUILT AROUND RIYADH'S COMMERCE",
    h2: "Your products and customers should shape the store we build",
    intro:
      "Riyadh's commerce is not one type of business. Wholesale trading, perfumes and personal care, food markets, fashion, specialist retail and growing consumer brands have different catalogues and buying journeys. Our ecommerce website development in Riyadh starts with what you sell, who buys it and how orders reach your team.",
    categories: [
      {
        icon: "shopping-bag",
        title: "Perfumes, oud, beauty and personal care",
        text: "A buyer choosing a fragrance or personal-care product needs more than a product name and a photograph. We organise scent profiles, sizes, ingredients where relevant, product variants, usage information and clear delivery and return details. For businesses selling through wholesale and retail channels, we can also separate public pricing from approved trade pricing.",
      },
      {
        icon: "boxes",
        title: "Wholesale traders and traditional market businesses",
        text: "If your business handles large catalogues, bulk quantities or repeat trade orders, a basic retail store can create more work than it removes. We plan searchable product categories, minimum order quantities, account-based pricing, quotation requests and reorder flows. This is especially relevant to businesses operating around established trading areas such as Al-Moaiqliah and Al Batha.",
      },
      {
        icon: "utensils",
        title: "Food, dates and specialty products",
        text: "Food purchases depend on pack size, availability, freshness information and delivery expectations. We structure product variants, weights, stock, dispatch information and delivery rules around the way you prepare and fulfil orders. Businesses selling regulated food products should confirm their licensing, labelling and product-disclosure obligations with the relevant Saudi authorities and advisers.",
      },
      {
        icon: "shirt",
        title: "Fashion, footwear and lifestyle brands",
        text: "Customers need to understand fit, size, colour, material and availability before ordering. We build useful size and variant selection, clear product photography, filters and mobile-friendly product pages, so your customers can compare products without asking your team to send details one by one.",
      },
      {
        icon: "store",
        title: "Retailers and multi-branch businesses",
        text: "Your online store should complement your physical operation, not create a second inventory problem. We plan product availability, branch or pickup information where required, delivery coverage and order handling around the systems your team already uses. The exact stock synchronisation depends on the software and APIs available.",
      },
      {
        icon: "factory",
        title: "Manufacturers, distributors and B2B suppliers",
        text: "Business buyers often need specifications, bulk quantities, repeat orders and a quotation before they can purchase. We can create a catalogue-led B2B experience with downloadable product information, enquiry forms, dealer access and account-specific ordering, instead of relying entirely on spreadsheets and sales conversations.",
      },
    ],
    areasIntro:
      "We consider the commercial context of your business rather than treating every part of Riyadh as the same market.",
    areas: [],
    confirm:
      "Local market references describe the character of these commercial destinations; they do not imply Bixeltek has clients, an office or a delivery operation in those locations. Keep the wording contextual and verify local references before publication.",
  },

  /* ───────────── 4 · SAUDI CHECKOUT AND DELIVERY ───────────── */
  // The property name "india" is retained for compatibility with the
  // supplied EcommerceCityPage data structure. Its content is Saudi-specific.
  india: {
    eyebrow: "SAUDI-READY COMMERCE",
    h2: "Make it straightforward for your Saudi customers to pay and receive",
    intro:
      "Your buyer should not have to guess which payment methods are accepted, what delivery costs or when an order is likely to arrive. We plan these details with you before development, based on your merchant accounts, shipping partners and operating model.",
    items: [
      {
        icon: "languages",
        title: "Arabic and English, designed properly",
        text: "We plan both languages as real storefront experiences, not a translated layer added at the end. That includes right-to-left layout behaviour, navigation, product content, forms, validation, emails and checkout. You provide or approve the final Arabic and English copy, and we test both directions across supported devices.",
      },
      {
        icon: "wallet",
        title: "Payment methods your customers recognise",
        text: "We scope the payment gateway around the methods available to your merchant account. This can include mada, cards and supported digital wallets such as Apple Pay, subject to provider approval, platform compatibility and your business eligibility. We test payment success, failure, pending states and refunds rather than checking only the happy path.",
      },
      {
        icon: "truck",
        title: "Delivery rules that match your operation",
        text: "We configure shipping charges, delivery zones, order cut-offs and tracking around your chosen courier and fulfilment model. If you serve different parts of Riyadh or ship across the Kingdom, we plan the rules your team can actually maintain instead of showing one blanket delivery promise.",
      },
      {
        icon: "map-pin",
        title: "Address capture that supports fulfilment",
        text: "Saudi delivery depends on usable address information. We plan the checkout fields and supported address or shipping integrations around the National Address information your fulfilment process requires, so your team is not left chasing missing location details after an order arrives.",
      },
      {
        icon: "package",
        title: "Cash on delivery and returns",
        text: "If cash on delivery suits your products and courier arrangement, we can include it with the relevant order rules. We also plan return requests, refund status and customer communication so your team and buyer understand what happens after a delivery is refused or a product is returned.",
      },
      {
        icon: "receipt",
        title: "Tax invoices and ZATCA requirements",
        text: "We plan invoice generation and any required connection to a compliant e-invoicing solution around your business's actual ZATCA obligations. Integration with Fatoora is not a generic switch: requirements depend on the taxpayer and applicable implementation phase. Your accountant or tax adviser must confirm the requirements before we scope the technical work.",
      },
    ],
    confirm:
      "Confirm the merchant's Saudi business and payment eligibility, supported gateway and platform combination, courier APIs, National Address requirements, VAT registration and applicable ZATCA e-invoicing phase. Do not publish a specific integration as available until Bixeltek confirms it can deliver it.",
  },

  /* ───────────── 5 · WHAT WE BUILD ───────────── */
  scope: {
    eyebrow: "YOUR STORE, YOUR OPERATIONS",
    h2: "Everything your online store needs, from product discovery to order management",
    intro:
      "Ecommerce website development in Riyadh should cover more than the storefront. We plan what your customer sees and what your team needs to manage once an order, enquiry or wholesale request comes in.",
    items: [
      {
        icon: "store",
        title: "Storefront design and development",
        text: "Problem: a store that looks acceptable on a desktop but is difficult to use on a phone. We design your homepage, category pages, product pages, cart and checkout around mobile buying behaviour, with Arabic and English layouts considered from the beginning.",
      },
      {
        icon: "layers",
        title: "Product catalogue and search",
        text: "Problem: customers cannot find the right product because the catalogue is organised around internal product codes. We structure categories, filters, attributes, variants and search around the terms customers use, while keeping product data manageable for your team.",
      },
      {
        icon: "wallet",
        title: "Cart, payment and checkout",
        text: "Problem: a long checkout or unclear delivery charge gives a ready customer a reason to stop. We plan a focused checkout with the approved payment methods, clear order totals, shipping information and tested payment and refund flows.",
      },
      {
        icon: "package",
        title: "Inventory and order management",
        text: "Problem: your website receives orders, but your team still updates stock and order status in several places. We configure the store's operational dashboard and, where supported, connect inventory, accounting, ERP or fulfilment systems through their available APIs.",
      },
      {
        icon: "boxes",
        title: "Wholesale and B2B ordering",
        text: "Problem: trade customers need a quotation or special price before they can order. We can add approved business accounts, customer-specific pricing, minimum quantities, bulk ordering, RFQ forms and repeat-order functions around your sales model.",
      },
      {
        icon: "plug",
        title: "Payment, shipping and business integrations",
        text: "Problem: your team copies information between the website, courier, accounts and customer records. We assess the systems you already use and connect supported payment, shipping, CRM, accounting or ERP tools where the platform and APIs allow it.",
      },
    ],
    note:
      "Photography, Arabic and English copywriting, product-data entry, paid advertising and ongoing SEO are scoped separately unless they are explicitly included in your proposal.",
    cta: {
      label: "Discuss My Store Requirements",
      source: "riyadh-ecom-scope",
    },
  },

  /* ───────────── 6 · HOW WE WORK ───────────── */
  process: {
    eyebrow: "OUR DEVELOPMENT PROCESS",
    h2: "From the way you sell today to a store your customers can use",
    intro:
      "You should know what we are building, what we need from you and what you will review before the store goes live. We make the important decisions visible before they become expensive changes.",
    steps: [
      {
        title: "Discovery, platform and scope",
        text: "You show us your products, current sales channels, order process and customer questions. We establish whether your store is retail, D2C, wholesale or a combination, define Arabic, English and fulfilment requirements, and compare Shopify, WooCommerce, Saudi-focused hosted platforms and custom builds.",
        get: "Written scope, platform fit & estimate",
      },
      {
        title: "Design both buying experiences",
        text: "You review the storefront on mobile and desktop, in Arabic and English where required. We validate the direction, navigation, product pages, checkout and important customer messages before development.",
        get: "Approved mobile & desktop Arabic/English UI",
      },
      {
        title: "Build and connect the store",
        text: "We build the agreed storefront, structure your product data and configure the approved payment, shipping and business integrations. Any third-party dependency or API limitation is addressed during implementation rather than hidden until launch.",
        get: "Staging store with live payments & shipping",
      },
      {
        title: "Test real customer and order scenarios",
        text: "We test Arabic and English navigation, product variants, shipping calculations, payment success and failure, refunds, order notifications and the operational tasks your team will perform across supported mobile devices.",
        get: "Signed-off QA checklist across devices",
      },
      {
        title: "Launch, hand over and improve",
        text: "After your approval, we launch and hand over the agreed access and documentation. We can then use store analytics, customer behaviour and operational feedback to identify what should be improved next.",
        get: "Live store, credentials & analytics baseline",
      },
    ],
    cta: {
      label: "Talk Through My Ecommerce Project",
      source: "riyadh-ecom-process",
    },
  },

  /* ───────────── 7 · FROM FIRST CLICK TO ORDER ───────────── */
  measure: {
    eyebrow: "FROM FIRST VISIT TO COMPLETED ORDER",
    h2: "Help your customer discover, understand and buy without unnecessary friction",
    intro:
      "A useful ecommerce experience makes the next step clear. We plan each stage of the journey, then measure where customers hesitate so improvements are based on evidence rather than guesses.",
    items: [
      {
        title: "1. Discover",
        text: "Search-friendly categories, product naming, filters and Arabic and English content help customers reach the products they are looking for.",
      },
      {
        title: "2. Understand",
        text: "Product photography, descriptions, specifications, variants and useful buying information answer the questions that would otherwise become sales messages.",
      },
      {
        title: "3. Compare",
        text: "Clear pricing, availability, delivery information and product differences help customers decide which option suits them.",
      },
      {
        title: "4. Pay",
        text: "A focused mobile checkout presents the supported local payment methods, delivery charges and order total before the customer confirms.",
      },
      {
        title: "5. Receive",
        text: "Order confirmation, dispatch updates, tracking and clear return information reduce uncertainty after payment.",
      },
      {
        title: "6. Return",
        text: "Customer accounts, reorder options, useful product recommendations and consent-based communication support repeat purchases.",
      },
    ],
    note:
      "We can configure analytics for product views, search, add-to-cart, checkout steps and completed orders, subject to your platform, access and consent requirements. We use those signals to identify friction. We do not guarantee a conversion-rate increase or a particular sales result.",
  },

  /* ───────────── WHY BIXELTEK ───────────── */
  why: {
    eyebrow: "WHY BIXELTEK",
    h2: "Why build your Riyadh store around the way your business actually works?",
    intro:
      "Choosing an ecommerce website development company in Riyadh should not come down to who can install a theme fastest. You need a team that understands the customer journey, the catalogue and the work that starts after an order arrives. We approach ecommerce as a connected business system, not just a collection of storefront pages.",
    pillars: [
      {
        icon: "route",
        title: "We understand the selling process before choosing a platform",
        text: "We look at how you receive orders, answer product questions, manage stock and fulfil purchases. That gives us a clearer brief than starting with a theme demo.",
      },
      {
        icon: "languages",
        title: "Arabic is part of the experience, not an afterthought",
        text: "We plan right-to-left behaviour, content structure and checkout alongside the English experience. The result should feel coherent in both languages, not like one version has been squeezed into the other.",
      },
      {
        icon: "layers",
        title: "We recommend technology around your requirements",
        text: "Shopify, WooCommerce, Salla, Zid and custom development serve different needs. We compare the actual trade-offs before recommending a route, rather than forcing every business into the same platform.",
      },
      {
        icon: "package",
        title: "We consider the order operation too",
        text: "Product data, inventory, payment, delivery and order handling shape the store from the beginning. Your team should not discover after launch that the website has created another manual process.",
      },
      {
        icon: "shield",
        title: "We raise technical and compliance dependencies early",
        text: "Payment eligibility, privacy, consumer disclosures, returns, shipping terms and e-invoicing can affect the build. We identify the technical requirements and ask you to confirm your legal and tax obligations with the relevant Saudi advisers.",
      },
      {
        icon: "code",
        title: "We can work beyond standard storefront limitations",
        text: "For businesses that need custom workflows, connected commerce systems or mobile applications, we can scope development beyond a standard theme. Custom work is recommended only when the business requirement justifies it.",
      },
    ],
    askTitle: "Questions worth asking any ecommerce development partner, including us",
    askList: [
      "How will you understand my current sales and fulfilment process before quoting?",
      "How will the Arabic and English experiences work across the entire store?",
      "Why are you recommending this platform instead of Shopify, WooCommerce, Salla or Zid?",
      "Which Saudi payment and shipping integrations have you confirmed for my business?",
      "How will you handle product migration, URL redirects and existing search visibility?",
      "Who owns the domain, store account, source code and customer data?",
      "What support is included after launch, and what is scoped separately?",
    ],
    closingNote:
      "We do not promise sales, rankings or return on ad spend. We agree a clear scope, explain the technical trade-offs and build a store that your customers can use and your team can manage.",
    cta: {
      label: "Plan My Ecommerce Website",
      source: "riyadh-ecom-why",
    },
  },

  /* ───────────── PROOF ───────────── */
  proof: {
    eyebrow: "OUR WORK",
    h2: "See how we approach product catalogues and connected commerce",
    caseStudy: {
      client: "OMA Computer Systems",
      imageKey: "oma",
      challenge:
        "OMA Computer Systems needed to bring a catalogue of more than 2,000 IT and computer hardware products online in a way that customers could browse and compare.",
      delivered:
        "We built a WordPress and WooCommerce store with structured product categories, product filters, comparison, wishlist and cart functionality, giving the business a working ecommerce catalogue.",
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
          "Guerr Clothing needed a direct-to-consumer commerce experience supported by mobile applications and a backend that could manage products, customers and orders.",
        delivered:
          "We built Android and iOS applications on a custom Medusa commerce backend, with checkout, Razorpay payments, abandoned-cart recovery, affiliate workflows and a custom administration panel. Guerr Clothing is Bixeltek's own brand, not a Riyadh client.",
        chips: [
          "Custom Medusa Backend",
          "Android & iOS",
          "Razorpay",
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
      "These projects demonstrate relevant Bixeltek capabilities. They are not Riyadh client references. Add Saudi client proof or approved testimonials only when available.",
  },

  /* ───────────── FAQ ───────────── */
  faq: {
    eyebrow: "BUYER QUESTIONS",
    h2: "Still Got Any Questions?",
    items: [
      {
        q: "How do I choose a company for ecommerce website development in Riyadh?",
        a: "Look beyond the design portfolio. Ask how the team will structure your catalogue, build Arabic and English experiences, configure Saudi payment methods, handle shipping and returns, and connect the store to your existing operation. Ask for a written scope and clear ownership terms. We start by understanding how you sell, then recommend the platform and features that fit.",
      },
      {
        q: "How much does ecommerce website development cost in Riyadh?",
        a: "There is no single price for every online store. The platform, catalogue size, Arabic and English content, custom design, payment and shipping integrations, B2B pricing, migration and backend workflows all affect the effort. Tell us what you sell and how you currently take orders, and we can scope the work before preparing an estimate.",
      },
      {
        q: "How long does it take to build an ecommerce website?",
        a: "The schedule depends on the platform, product data, design requirements, integrations and how quickly content and approvals are available. A focused hosted-platform store is different from a custom B2B system with inventory and accounting connections. We provide a timeline after agreeing the scope rather than promising a generic turnaround.",
      },
      {
        q: "Can you build an ecommerce website in Arabic and English?",
        a: "Yes, we can scope a bilingual store with Arabic right-to-left and English left-to-right experiences. Both languages need proper navigation, product content, forms, checkout and customer messages. You will need to provide or approve the final translations and product copy.",
      },
      {
        q: "Will the website support mada and Apple Pay?",
        a: "We can assess and configure the payment methods supported by your selected gateway and ecommerce platform. mada, Apple Pay and other methods depend on the provider, merchant eligibility, account approval and technical compatibility. We confirm those details before committing to a specific integration.",
      },
      {
        q: "Should I use Shopify, WooCommerce, Salla or Zid?",
        a: "It depends on how much control and customisation you need. Shopify and WooCommerce offer different levels of managed commerce and extensibility. Salla and Zid are Saudi-focused commerce platforms that may suit businesses looking for localised hosted-store features. We compare costs, integrations, catalogue needs, ownership and future requirements before recommending one.",
      },
      {
        q: "Can you migrate my store from Salla or Zid to Shopify or WooCommerce?",
        a: "We can assess a migration from your existing platform, including products, categories, customers, orders and URL structure where the source platform makes the data available. We also plan redirects and post-launch checks. The exact scope depends on export access, API availability and the features you need to preserve.",
      },
      {
        q: "Can you build a wholesale or B2B ecommerce website?",
        a: "Yes. We can scope business accounts, approval workflows, customer-specific prices, minimum order quantities, bulk ordering, quotation requests and repeat purchases. The design depends on whether your wholesale buyers should order directly or submit requests for your sales team to approve.",
      },
      {
        q: "Can my store manage deliveries across Riyadh and the rest of Saudi Arabia?",
        a: "We can configure delivery zones, shipping rates, order cut-offs and tracking around your chosen courier and fulfilment setup. Riyadh-only delivery and nationwide shipping may need different rules. We confirm courier coverage and API support before including a specific integration.",
      },
      {
        q: "Can you integrate ZATCA e-invoicing?",
        a: "We can assess the technical requirements for connecting your store or business system to a compliant e-invoicing solution. ZATCA's Fatoora requirements are implemented in phases and the applicable integration obligations depend on the taxpayer. Your accountant or tax adviser should confirm your position before the integration scope is finalised.",
      },
      {
        q: "What should my ecommerce website include for customer trust?",
        a: "Customers should be able to understand who is selling, what they are buying, the total price, delivery terms, returns and refunds, and how to contact the business. Your store should also display the business, tax and licence details required for your circumstances and provide an appropriate privacy policy. We can build the relevant pages and fields once your obligations are confirmed.",
      },
      {
        q: "Can you improve an existing online store instead of rebuilding it?",
        a: "Yes. We can review product discovery, mobile usability, checkout, payment errors, site speed, analytics and order workflows. If the existing platform can support the improvements, we do not recommend a migration just for the sake of rebuilding.",
      },
      {
        q: "Do I need a mobile app as well as an ecommerce website?",
        a: "Not necessarily. Start with a mobile-friendly website that makes product discovery and checkout straightforward. A mobile app may become useful when customers purchase frequently or need features that justify a separate application. We can assess that requirement after understanding your buying frequency and customer behaviour.",
      },
      {
        q: "Does Bixeltek have an office in Riyadh?",
        a: "Bixeltek is based in Hyderabad, India, and serves businesses in Saudi Arabia. We do not present ourselves as having a Riyadh office or local Riyadh team. Project discussions, planning and delivery are arranged with you directly.",
      },
      {
        q: "Who owns the website and customer data?",
        a: "Your business should retain control of its domain, platform account and customer data. Code ownership, design files, third-party licences, subscriptions and handover responsibilities should be defined in the written agreement before work begins.",
      },
      {
        q: "Can you guarantee more online sales?",
        a: "No responsible developer can guarantee sales from the website alone. Your products, pricing, brand, demand, fulfilment and marketing all influence results. We build the agreed store, configure measurement and help you identify technical and customer-experience issues that can be improved.",
      },
    ],
  },

  /* ───────────── FINAL CTA ───────────── */
  finalCta: {
    eyebrow: "LET'S PLAN YOUR STORE",
    h2: "What is getting in the way of your next online order?",
    body:
      "Tell us what you sell, where your customers currently find you and what happens between their first enquiry and a completed order. For ecommerce website development in Riyadh, we will help you assess the right platform, the buying experience your customers need and the systems your team will rely on after launch.",
    cta: {
      label: "Plan My Ecommerce Website",
      source: "riyadh-ecom-final",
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
      "Bixeltek · Ecommerce Website Development · Serving Riyadh, Saudi Arabia",
  },

  /* ───────────── INDUSTRIES WE SERVE ───────────── */
  personas: {
    eyebrow: "WHO WE BUILD FOR",
    h2: "Online stores shaped around your products, buyers and order process",
    intro:
      "Whether you sell directly to consumers, supply other businesses or manage a physical retail operation, we plan the ecommerce experience around the way your customers buy and your team fulfils orders.",
    items: [
      {
        icon: "shopping-bag",
        who: "Perfume, oud, beauty and personal-care brands",
        start:
          "Present product variants, sizes, scent information and useful buying details, with retail and wholesale journeys where needed.",
      },
      {
        icon: "shirt",
        who: "Fashion, footwear and lifestyle retailers",
        start:
          "Organise sizes, colours, fit information, product photography and mobile-first browsing so customers can choose confidently.",
      },
      {
        icon: "utensils",
        who: "Food, dates and specialty product businesses",
        start:
          "Configure pack sizes, product information, availability, delivery rules and repeat-order journeys around your fulfilment process.",
      },
      {
        icon: "factory",
        who: "Manufacturers and distributors",
        start:
          "Build searchable catalogues, product specifications, trade enquiries, bulk ordering and account-based pricing.",
      },
      {
        icon: "boxes",
        who: "Wholesale traders and importers",
        start:
          "Move rate lists and repeated order conversations into structured product catalogues, quotations and dealer workflows.",
      },
      {
        icon: "store",
        who: "Retail shops and multi-branch businesses",
        start:
          "Connect online product discovery with the stock, branch information, pickup and fulfilment processes your business can support.",
      },
      {
        icon: "rocket",
        who: "D2C and emerging consumer brands",
        start:
          "Launch a branded store with clear product storytelling, useful category structure and a foundation for ecommerce SEO.",
      },
      {
        icon: "briefcase-business",
        who: "B2B and corporate supply businesses",
        start:
          "Support business accounts, quote-led purchases, repeat ordering and integrations with your existing operational systems.",
      },
    ],
  },

  /* ───────────── IMPLEMENTATION FLAGS ───────────── */
  flags: [
    {
      id: "R1",
      kind: "CONFIRM",
      where: "seo",
      note:
        "Primary keyword selected from live Riyadh commercial SERPs: ecommerce website development in Riyadh. Search volume, difficulty and relative keyword demand are not verified. Validate in Google Keyword Planner, Semrush or Search Console before final SEO sign-off.",
    },
    {
      id: "R2",
      kind: "CONFIRM",
      where: "seo",
      note:
        "Confirm the intended canonical route and breadcrumb hierarchy. Proposed route: /locations/riyadh/ecommerce-development. Do not publish a canonical URL until the route exists.",
    },
    {
      id: "R3",
      kind: "CONFIRM",
      where: "local",
      note:
        "Local market references: Al-Moaiqliah, Al Batha, Otaiqah Central Market and Souq Al Owais. Confirm wording and geographic references before publication. These are contextual references, not Bixeltek clients or offices.",
    },
    {
      id: "R4",
      kind: "CONFIRM",
      where: "india, scope, faq",
      note:
        "Confirm the payment gateways, mada, Apple Pay, shipping providers, SPL or other courier integrations, National Address support, SMS/WhatsApp providers and platform compatibility Bixeltek can currently deliver. Do not imply an integration is live or guaranteed before validation.",
    },
    {
      id: "R5",
      kind: "CONFIRM",
      where: "india, faq",
      note:
        "Saudi legal, tax and compliance wording is informational, not legal or tax advice. Confirm current Ministry of Commerce requirements, VAT status, ZATCA Fatoora obligations, privacy and consumer-protection requirements with the merchant's Saudi advisers.",
    },
    {
      id: "R6",
      kind: "CONFIRM",
      where: "hero, india, scope, faq",
      note:
        "Confirm Arabic content ownership, translation responsibility, right-to-left QA and the exact languages included in the project scope.",
    },
    {
      id: "R7",
      kind: "CONFIRM",
      where: "proof",
      note:
        "OMA Computer Systems and Guerr Clothing are Bixeltek project examples, not Riyadh client references. Verify both case-study URLs and approve the displayed project descriptions before publication. Guerr Clothing is Bixeltek's own brand.",
    },
    {
      id: "R8",
      kind: "CONFIRM",
      where: "finalCta",
      note:
        "Confirm the contact destinations and whether the India phone and WhatsApp numbers are the preferred contact route for Saudi prospects.",
    },
    {
      id: "R9",
      kind: "CONFIRM",
      where: "all",
      note:
        "Confirm the current EcommerceCityPage TypeScript interface and renderer support for all nested properties. The supplied Hyderabad data file documents this structure, but this Riyadh object has not been compiled against the live project.",
    },
  ],
};

export default riyadhEcommerce;
