import type {
  BreadcrumbItem,
  JumpLinkItem,
  ScopeCard,
  RelatedServiceCard,
  FAQItem,
} from "./ecom";

// ============================================================
// WEB & MOBILE APPLICATION DEVELOPMENT - PILLAR PAGE DATA
// Parent page for the existing Web Application and Mobile
// Application service pages. Confirm the final route and shared
// component contracts before integrating into the repository.
// ============================================================

export interface ApplicationDevelopmentMetadata {
  title: string;
  description: string;
  keywords: string[];
  canonical?: string;
}

export interface ApplicationDevelopmentPoint {
  title: string;
  description: string;
}

export interface ApplicationDevelopmentStage {
  number: string;
  title: string;
  description: string;
}

export interface ApplicationDevelopmentPanel {
  title: string;
  context: string;
  consideration: string;
}

export interface ApplicationDevelopmentFinalCta {
  id: string;
  eyebrow: string;
  h2: string;
  description: string;
  primaryCta: {
    label: string;
    href: string;
  };
  supportingCopy?: string;
}

export const applicationDevelopmentMetadata: ApplicationDevelopmentMetadata = {
  title: "Custom App Development Services: Web & Mobile Apps | Bixeltek",
  description:
    "Custom web and mobile app development for internal tools, customer portals and dashboards, connected to the systems you already use. iOS, Android and browser apps.",
  keywords: [
    "web and mobile app development services",
    "custom software development company",
    "app development company in Hyderabad",
    "web app development",
    "ERPNext and Frappe development",
    "Flutter and React Native development",
  ],
  canonical: "https://bixeltek.com/services/custom-app-development",
};

export const applicationDevelopmentBreadcrumbs: BreadcrumbItem[] = [
  { label: "Services", href: "/services" },
  {
    label: "Web and Mobile App Development",
    href: "/services/custom-app-development",
  },
];

export const applicationDevelopmentJumpLinks: JumpLinkItem[] = [
  { label: "What Is App Development", href: "#application-development-overview" },
  { label: "Web, Mobile or Both", href: "#application-approach" },
  { label: "Apps We Build", href: "#application-capabilities" },
  { label: "Apps We Built", href: "#apps-built" },
  { label: "Timeline & Cost", href: "#app-timeline-cost" },
  { label: "Security & Hosting", href: "#security-hosting" },
  { label: "Our Process", href: "#application-process" },
  { label: "FAQs", href: "#faqs" },
];

// ============================================================
// HERO
// ============================================================

export const applicationDevelopmentHero = {
  eyebrow: "CUSTOM APP DEVELOPMENT",
  h1: "Custom App Development for Your Users, Workflows and Business Goals",
  p1:
    "When a standard website or off-the-shelf tool can't do what you need, a custom app brings the key tasks, information and customer interactions into one product built for your business.",
  p2:
    "Bixeltek plans and develops web apps, mobile apps and connected systems, with the scope shaped around the people who will use them, how your business runs and the problem the app has to solve.",
  primaryButtonText: "Discuss My App Idea",
  primaryButtonHref: "#final-cta",
  secondaryLinkText: "Explore Our Process",
  secondaryLinkHref: "#application-process",
  microcopy:
    "Start with the user, the job they need to complete and the systems the application must work with.",
};

// ============================================================
// WHAT APPLICATION DEVELOPMENT MEANS
// ============================================================

export const applicationDevelopmentOverview = {
  eyebrow: "WHAT IS CUSTOM APP DEVELOPMENT?",
  h2: "What Is Custom App Development?",
  intro:
    "Custom app development is the process of planning, designing, building and maintaining software tailored to how your customers and team actually work—whether in a web browser, on iOS and Android, or across both.",
  body:
    "The right application starts with the workflow and user experience—not a predetermined framework. We define what people need to do, what data the system handles, which permissions it enforces, and how it integrates with your existing tools.",
  closingCopy:
    "If your goal is simply to present your services and capture enquiries, a standard website is enough. Custom app development makes sense when users need accounts, portals, dashboards, mobile workflows or connected operational software.",
};

// ============================================================
// WEB, MOBILE OR BOTH
// ============================================================

export const applicationDevelopmentApproach = {
  eyebrow: "CHOOSE THE RIGHT PLATFORM",
  h2: "Web App, Mobile App or Both?",
  intro:
    "The best delivery approach depends on where users work, how often they return, what device capabilities they need and how the application fits into existing operations. We assess those requirements before recommending a platform or architecture.",
  panels: [
    {
      title: "Web Applications",
      context:
        "A browser-based application can give teams and customers access to workflows, records, dashboards and account-specific functionality without requiring a traditional app-store installation.",
      consideration:
        "This is often a practical fit for internal tools, customer portals, administration systems and experiences used across desktop and mobile browsers.",
    },
    {
      title: "Mobile Applications",
      context:
        "A mobile app can support frequent, on-the-go tasks and experiences that benefit from device features, app-based interactions or a persistent presence on a user's phone.",
      consideration:
        "Platform choices depend on the audience, device requirements, expected usage, maintenance capacity and whether iOS, Android or both need to be supported.",
    },
    {
      title: "Connected Web and Mobile Products",
      context:
        "Some products need a shared service layer with different interfaces for customers, field teams, administrators or business partners.",
      consideration:
        "We define shared data, authentication, permissions and API responsibilities early so each interface supports its users without creating conflicting versions of the same workflow.",
    },
  ] satisfies ApplicationDevelopmentPanel[],
  supportingNote:
    "We recommend the simplest maintainable approach that meets the user and business requirements - not the largest technical solution by default.",
};

// ============================================================
// WHEN APPLICATION DEVELOPMENT MAKES SENSE
// ============================================================

export const applicationDevelopmentFit = {
  eyebrow: "WHEN DOES IT MAKE SENSE?",
  h2: "When Your Business Needs a Purpose-Built Digital Experience",
  intro:
    "Custom application development is worth exploring when a clear user or operational need cannot be handled well by a standard website, existing software or a lightweight workflow tool.",
  points: [
    {
      title: "Manual Work Is Slowing the Team Down",
      description:
        "Repeated data entry, disconnected spreadsheets, approvals and status updates are creating avoidable effort or making work difficult to track.",
    },
    {
      title: "Customers Need More Self-Service",
      description:
        "Users need to sign in, manage information, submit requests, follow progress or access features that go beyond a public-facing website.",
    },
    {
      title: "Your Product Idea Needs a Working Version",
      description:
        "You need to validate a defined user journey and core functionality before expanding the product based on feedback and real usage.",
    },
    {
      title: "Existing Systems Do Not Work Well Together",
      description:
        "Important information is spread across business tools, and supported integrations could make the workflow more consistent and visible.",
    },
    {
      title: "Users Need a Dedicated Mobile Experience",
      description:
        "Customers or staff regularly complete tasks on phones, and the use case justifies a mobile-specific interface or device capabilities.",
    },
    {
      title: "The Current Software No Longer Fits",
      description:
        "An existing tool is creating material workflow limitations, but a replacement or custom layer needs to be assessed against cost, risk and ongoing ownership.",
    },
  ] satisfies ApplicationDevelopmentPoint[],
  notAlwaysNeeded: {
    title: "When custom development may not be the right first step",
    description:
      "If a standard SaaS product, existing platform or well-designed website already meets the need, custom development may add unnecessary cost and maintenance. We first clarify the workflow, constraints and expected value before recommending a bespoke application.",
  },
};

// ============================================================
// APPLICATION CAPABILITIES
// Broad pillar-level overview; detailed service pages cover the
// web-application and mobile-application specifics.
// ============================================================

export const applicationDevelopmentScope: ScopeCard[] = [
  {
    title: "Customer Portals",
    description:
      "Give clients, patients or partners a secure workspace to log in, track requests, download records, manage billing and self-serve without emailing your team.",
    href: "/services/custom-app-development/web-applications",
    linkText: "Explore Web Applications",
  },
  {
    title: "Internal Tools and CRMs",
    description:
      "Replace scattered spreadsheets with role-aware internal workspaces, lead pipelines and approval workflows tailored to how your team actually operates.",
  },
  {
    title: "ERP Systems on ERPNext and Frappe",
    description:
      "Build custom modules, DocTypes, inventory, accounting and operational workflows on ERPNext and the Frappe framework—backed by our own production SalesGrid setup.",
  },
  {
    title: "Dashboards",
    description:
      "Surface live operational metrics, revenue indicators and team activity in clean, role-specific interfaces built for fast daily decisions.",
  },
  {
    title: "Workflow and Service Platforms",
    description:
      "Run multi-step processes with clear statuses, owners, permissions and notifications, so everyone can see where each job stands.",
    href: "/services/automation",
    linkText: "Explore Automation & CRM",
  },
  {
    title: "Integrations and APIs",
    description:
      "Connect your app to the services and business systems you already use, with data ownership, access control, API limits and failure handling planned from the start.",
    href: "/services/erp-crm-integrations",
    linkText: "Explore ERP & CRM Integrations",
  },
];

// ============================================================
// HOW WE WORK
// ============================================================

export const applicationDevelopmentProcess: ApplicationDevelopmentStage[] = [
  {
    number: "01",
    title: "Understand the Problem & Users",
    description:
      "Clarify the business objective, intended users, current workflow and points of friction. Define what a successful outcome should look like before choosing features or technology.",
  },
  {
    number: "02",
    title: "Map Requirements & User Journeys",
    description:
      "Outline key journeys, roles, permissions, data needs, integrations and important edge cases so the proposed solution reflects real operating conditions.",
  },
  {
    number: "03",
    title: "Choose the Right Scope & Platform",
    description:
      "Prioritize the first useful release and assess web, mobile or combined delivery based on user behaviour, device needs, dependencies, budget and future ownership.",
  },
  {
    number: "04",
    title: "Design & Build the Application",
    description:
      "Develop the user interface, application logic and required data connections around the agreed requirements, keeping accessibility, usability and maintainability in view.",
  },
  {
    number: "05",
    title: "Validate Workflows & Prepare Launch",
    description:
      "Test important journeys, permissions, data handling, responsive behaviour and integrations. Resolve launch-critical issues and prepare the release and handover requirements.",
  },
  {
    number: "06",
    title: "Launch, Learn & Improve",
    description:
      "Monitor the application appropriately after release, gather feedback and review usage or operational issues to prioritize future improvements based on evidence.",
  },
];

// ============================================================
// WHY BIXELTEK
// ============================================================

export const applicationDevelopmentWhyChoose = {
  eyebrow: "WHY BIXELTEK",
  h2: "Why Choose Bixeltek for Custom App Development",
  intro:
    "A successful application needs more than working screens. The user journey, business rules, data, integrations and long-term maintenance all need to support the same objective.",
  points: [
    {
      title: "We Start With the Problem",
      description:
        "We clarify the process, users and constraints before recommending features, helping keep the initial scope connected to a real need.",
    },
    {
      title: "Web, Mobile & Website Context",
      description:
        "We consider how the application fits alongside your public website, customer acquisition journeys and existing digital touchpoints instead of treating it as an isolated product.",
    },
    {
      title: "Integration Requirements Considered Early",
      description:
        "We assess the available APIs, data ownership, access permissions and error scenarios before relying on connections to external systems.",
    },
    {
      title: "A Focused First Release",
      description:
        "We prioritize the essential user journeys and separate immediate requirements from future enhancements, helping avoid unnecessary complexity in the first version.",
    },
    {
      title: "Maintainability Is Part of the Decision",
      description:
        "We consider how the application will be updated, supported and extended - not only what is required to get the first release live.",
    },
  ] satisfies ApplicationDevelopmentPoint[],
  closingCopy:
    "The goal is a useful, maintainable digital product whose scope and technical choices are tied to the people who use it and the work it needs to support.",
  ctaText: "Discuss Your Application",
  ctaHref: "#final-cta",
};

// ============================================================
// DETAILED SERVICE PATHS
// These links intentionally route visitors to the existing
// specialist pages rather than duplicating all their content.
// Verify routes before publishing.
// ============================================================

export const applicationDevelopmentRelatedServices: RelatedServiceCard[] = [
  {
    title: "Web Application Development",
    description:
      "Browser-based apps for business workflows, internal tools, customer portals, dashboards and connected systems.",
    linkText: "Explore Web Application Development",
    destination: "/services/custom-app-development/web-applications",
  },
  {
    title: "Mobile App Development",
    description:
      "iOS and Android apps, with the platform and experience shaped around your users and product.",
    linkText: "Explore Mobile App Development",
    destination: "/services/custom-app-development/mobile-app-development",
  },
  {
    title: "Flutter App Development",
    description:
      "One codebase for fast, good-looking iOS and Android apps, built with Google's Flutter.",
    linkText: "Explore Flutter Development",
    destination: "/services/custom-app-development/mobile-app-development/flutter",
  },
  {
    title: "React Native App Development",
    description:
      "Cross-platform iOS and Android apps built with React Native, sharing code with your React website where it helps.",
    linkText: "Explore React Native Development",
    destination: "/services/custom-app-development/mobile-app-development/react-native",
  },
  {
    title: "Automation and CRM",
    description:
      "Connect your app to your CRM, WhatsApp and other tools, and automate the work that repeats.",
    linkText: "Explore Automation & CRM",
    destination: "/services/automation",
  },
  {
    title: "Web Design & Development",
    description:
      "Public-facing websites built to present services, explain your offer and generate enquiries.",
    linkText: "Explore Web Design",
    destination: "/services/web-design",
  },
  {
    title: "Ecommerce Development",
    description:
      "Product catalogues, checkout flows and commerce operations built on dedicated ecommerce stacks.",
    linkText: "Explore Ecommerce",
    destination: "/services/ecommerce-development",
  },
  {
    title: "App & Web Case Studies",
    description:
      "Explore shipped client portals, web platforms and mobile-ready digital products.",
    linkText: "View Case Studies",
    destination: "/case-studies",
  },
];

export const mobileFrameworksData = {
  eyebrow: "MOBILE STACK OPTIONS",
  h2: "Mobile App Development: Flutter, React Native or Native",
  intro:
    "We keep mobile framework choices practical—choosing between Flutter, React Native and native iOS/Android based on your team, device requirements and release timeline.",
  panels: [
    {
      title: "Flutter for Fast Cross-Platform Delivery",
      description:
        "Ideal when you want one codebase shipping consistent, custom-designed UI across iOS and Android with strong performance and predictable release cycles.",
    },
    {
      title: "React Native for Shared Web & Mobile Teams",
      description:
        "A strong fit when your product already uses TypeScript and React on the web and wants shared business logic, API types and developer velocity across platforms.",
    },
    {
      title: "Native iOS (Swift) & Android (Kotlin)",
      description:
        "Recommended when an app relies heavily on low-level hardware APIs, background OS services or platform-specific capabilities where native SDKs are the cleanest path.",
    },
  ],
  supportingLink: {
    text: "Compare Mobile App Options",
    destination: "/services/custom-app-development/mobile-app-development",
  },
};

export const appTimelineAndCostData = {
  eyebrow: "COST",
  h2: "How Much Does Custom App Development Cost?",
  intro:
    "Timelines and budgets depend on scope, user roles, integrations and platform count. We scope a focused first release before expanding into secondary features.",
  factors: [
    {
      title: "Focused MVP / First Release (6–10 Weeks)",
      description:
        "Core user journeys, authentication, primary dashboard or mobile screens and essential API integrations to get a working product into users' hands.",
    },
    {
      title: "Multi-Role Portal or ERPNext/Frappe Build (10–16+ Weeks)",
      description:
        "Complex role permissions, custom DocTypes, multi-step approval workflows, third-party ERP/payment sync and comprehensive QA.",
    },
    {
      title: "Platform & Stack Scope",
      description:
        "A single browser-based web app costs less than shipping connected web, iOS and Android apps with App Store and Play Store releases.",
    },
    {
      title: "Integrations, Data Migration & Compliance",
      description:
        "Legacy database cleanup, webhook reliability, audit logging and security hardening shape total engineering effort.",
    },
  ],
  closingCopy:
    "Every estimate follows a short discovery and workflow specification so you know the exact deliverables, timeline and cost range before build starts.",
  buttonText: "Discuss My App Idea",
  buttonHref: "#final-cta",
};

export const appSecurityHostingData = {
  eyebrow: "PRODUCTION OPERATIONS",
  h2: "Security, Hosting and Maintenance",
  intro:
    "Shipping version 1.0 is only half the job. We handle production security, cloud hosting, app store releases and ongoing maintenance so your software stays reliable.",
  cards: [
    {
      title: "Security & Role-Based Access Control",
      description:
        "Authenticated sessions, least-privilege permissions, encrypted data in transit and at rest, input validation and audit-ready API endpoints.",
    },
    {
      title: "Cloud Hosting & Server Management",
      description:
        "Managed cloud deployments (AWS, DigitalOcean, Vercel or Frappe Cloud), staging environments, automated backups and uptime monitoring.",
    },
    {
      title: "App Store & Play Store Submission",
      description:
        "End-to-end handling of Apple App Store and Google Play developer accounts, build signing, review guidelines and production rollouts.",
    },
    {
      title: "Ongoing Maintenance & Support Terms",
      description:
        "Clear post-launch support retainers covering OS/dependency updates, bug fixes, performance tuning and planned feature iterations.",
    },
  ],
  supportingNote:
    "You retain full ownership of your source code, repositories, cloud infrastructure and app store accounts.",
};

// ============================================================
// FAQ
// ============================================================

export const applicationDevelopmentFaqs: FAQItem[] = [
  {
    question: "What is the difference between web and mobile application development?",
    answer:
      "Web applications run through a browser and can be accessed across supported devices without a traditional app-store installation. Mobile applications are designed for mobile platforms and may be better suited to frequent on-the-go use or device-specific capabilities. The right choice depends on users, workflows and product requirements.",
  },
  {
    question: "Should we build a web app, a mobile app or both?",
    answer:
      "Start with where users will perform the task, how often they will use it, whether device capabilities are important and what needs to connect to existing systems. Some products need one focused interface; others benefit from shared services with separate web and mobile experiences. We define the requirements before recommending an approach.",
  },
  {
    question: "Can the application connect with our existing software?",
    answer:
      "Integration is often possible when the existing system offers suitable APIs or another supported method. Feasibility depends on access, permissions, data formats, usage limits and reliability requirements, which should be assessed during discovery.",
  },
  {
    question: "Can we start with a smaller version and add features later?",
    answer:
      "Yes. When the product can be divided into useful stages, we can prioritize the core journeys and essential functionality for the first release. Future features can then be assessed against user feedback, operational needs and the product roadmap.",
  },
  {
    question: "How much does custom application development cost?",
    answer:
      "Cost depends on the number and complexity of user journeys, platforms, permissions, integrations, data requirements, design needs, testing and ongoing support. A focused application is different from a multi-role product serving several audiences, so a meaningful estimate follows requirements and scope definition.",
  },
  {
    question: "How long does it take to develop an application?",
    answer:
      "The timeline depends on scope, platform choices, integrations, data complexity and validation requirements. Once the first release and its dependencies are defined, the work can be estimated more realistically than from a feature list alone.",
  },
  {
    question: "Do we always need a custom application?",
    answer:
      "No. An existing SaaS product, a standard website or a configured business tool may meet the need with less cost and maintenance. Custom development is worth considering when the workflow, user experience or integration requirements justify building something tailored.",
  },
  {
    question: "Do you build ERP systems on ERPNext and Frappe?",
    answer:
      "Yes. We build custom business modules, DocTypes, portals and integrations on ERPNext and the Frappe framework—including our own production SalesGrid CRM and operations setup.",
  },
  {
    question: "Do you handle App Store submission, hosting and ongoing maintenance?",
    answer:
      "Yes. We manage cloud server setup, staging/production pipelines, Apple App Store and Google Play submissions, security updates and post-launch maintenance retainers.",
  },
  {
    question: "Who owns the code and the app?",
    answer:
      "You do. You retain full ownership of your source code, Git repositories, cloud hosting accounts and Apple App Store / Google Play listings with no vendor lock-in.",
  },
];

// ============================================================
// FINAL CTA
// ============================================================

export const applicationDevelopmentFinalCta: ApplicationDevelopmentFinalCta = {
  id: "final-cta",
  eyebrow: "HAVE AN APPLICATION IDEA OR WORKFLOW TO IMPROVE?",
  h2: "Let's Work Out the Right Application for Your Business",
  description:
    "Tell us who the application is for, what people need to accomplish and which systems it may need to connect with. We can help define a practical starting scope and determine whether web, mobile or a combined approach fits best.",
  primaryCta: {
    label: "Discuss Your Application",
    href: "/contact-us",
  },
  supportingCopy:
    "Start with the business need. The platform and feature list come next.",
};
