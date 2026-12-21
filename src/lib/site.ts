// All site content lives here so it is easy to edit in one place.
// Anything marked PLACEHOLDER is not confirmed yet: fill it in, or leave it empty to hide it.

export const site = {
  name: "Kodfinity",
  url: "https://www.kodfinity.com",
  tagline: "Engineering Beyond Limits.",
  positioning: "From concept to code. From code to market.",
  description:
    // Keep between 70 and 160 characters: search engines cut longer descriptions.
    "Kodfinity is an end-to-end product studio: mobile, web, desktop and SaaS development, plus go-to-market services to launch and grow your product.",
  email: "talal@kodfinity.com",
  // PLACEHOLDER: a public phone or WhatsApp number, e.g. "+92 300 0000000". Empty hides it.
  phone: "",
  // PLACEHOLDER: city / country shown in the footer and contact page. Empty hides it.
  location: "",
  // PLACEHOLDER: a booking link (Calendly, Cal.com, Google Calendar). Empty = the button opens an email instead.
  bookingUrl: "",
  // PLACEHOLDER: social profiles. Only entries with a URL are shown.
  socials: [
    { label: "LinkedIn", href: "" },
    { label: "GitHub", href: "" },
    { label: "X", href: "" },
    { label: "Instagram", href: "" },
  ],
  // Optional: legal entity name and address used on the Privacy and Terms pages.
  legalName: "Kodfinity",
  legalUpdated: "21 December 2026",
  // Shown in the footer as "Updated …". Change it when you make a real content update.
  updated: "December 2026",
};

export const nav = [
  { href: "/", label: "Home" },
  { href: "/services", label: "Services" },
  { href: "/packages", label: "Packages" },
  { href: "/approach", label: "Our Approach" },
  { href: "/about", label: "About Us" },
  { href: "/contact", label: "Contact" },
];

/* ------------------------------------------------------------------ */
/* Services                                                            */
/* ------------------------------------------------------------------ */

export type GlyphKey = "mobile" | "web" | "desktop" | "saas" | "gtm";

export type Service = {
  slug: string;
  glyph: GlyphKey;
  title: string;
  /** One line for cards, menus and search results. */
  short: string;
  intro: string;
  outcomes: { title: string; text: string }[];
  scope: string[];
  stack: string[];
};

export const services: Service[] = [
  {
    slug: "mobile-app-development",
    glyph: "mobile",
    title: "Mobile App Development",
    short: "Intuitive, high-performance iOS and Android apps, built native or cross-platform.",
    intro:
      "We design and build mobile apps people enjoy using every day, choosing native or cross-platform technology based on what your product needs, then take them through to the App Store and Google Play.",
    outcomes: [
      {
        title: "Feels right on every phone",
        text: "Smooth, platform-aware interfaces on iOS and Android, tested on real devices.",
      },
      {
        title: "One plan, both platforms",
        text: "Cross-platform where it saves time and money, native where performance demands it.",
      },
      { title: "Ready for the stores", text: "Store listings, submission and release management handled with you." },
    ],
    scope: [
      "iOS and Android apps",
      "Native and cross-platform development",
      "Offline support, push notifications and payments",
      "Backend, APIs and admin panels",
      "App Store and Google Play release",
    ],
    stack: ["Flutter", "React Native", "Swift", "Kotlin", "Firebase", "Node.js"],
  },
  {
    slug: "web-development",
    glyph: "web",
    title: "Web Development",
    short: "Responsive websites, scalable web apps, e-commerce, dashboards and customer portals.",
    intro:
      "From a company website to a complex web application, we build on a modern, typed stack with speed, accessibility and search visibility designed in from the first commit.",
    outcomes: [
      { title: "Fast on any device", text: "Responsive layouts and lean pages that load quickly on any connection." },
      {
        title: "Built to scale",
        text: "Architecture and data models that handle more users, data and features over time.",
      },
      { title: "Found and trusted", text: "Technical SEO, accessibility and security handled as standard." },
    ],
    scope: [
      "Company websites and landing pages",
      "Web applications",
      "E-commerce platforms",
      "Business dashboards",
      "Customer portals",
    ],
    stack: ["Next.js", "React", "TypeScript", "Node.js", "PostgreSQL", "Vercel"],
  },
  {
    slug: "desktop-app-development",
    glyph: "desktop",
    title: "Desktop Application Development",
    short: "Reliable desktop applications for Windows, macOS and Linux, built around your workflows.",
    intro:
      "Some work belongs on the desktop: heavy files, offline use, specialist tools and connected hardware. We build desktop applications tailored to your business requirements and the way your team operates.",
    outcomes: [
      {
        title: "Fits how you work",
        text: "We map your workflows with the people who use them, then build exactly what they need.",
      },
      { title: "Works offline", text: "Local data with cloud sync, so work continues when the connection doesn't." },
      {
        title: "Easy to roll out",
        text: "Signed installers and automatic updates keep every machine on the latest version.",
      },
    ],
    scope: [
      "Windows, macOS and Linux applications",
      "Internal tools and operational software",
      "Offline-first data and cloud sync",
      "File-format and hardware integrations",
      "Modernising legacy desktop software",
    ],
    stack: ["Electron", "Tauri", "C#/.NET", "TypeScript", "SQLite", "Rust"],
  },
  {
    slug: "saas-development",
    glyph: "saas",
    title: "SaaS Development",
    short: "Scalable SaaS platforms, subscription products, MVPs and business management tools.",
    intro:
      "We design and build SaaS products end to end: accounts, subscriptions, the core product and the admin tools behind it, on a multi-tenant foundation that grows with your customer base.",
    outcomes: [
      {
        title: "Launch-ready foundations",
        text: "Sign-up, teams, roles, subscriptions and billing built properly the first time.",
      },
      {
        title: "Built for many customers",
        text: "Multi-tenant architecture planned for scale, not just the first ten accounts.",
      },
      { title: "Measured from day one", text: "Product analytics and admin dashboards show who uses what, and why." },
    ],
    scope: [
      "MVPs and new SaaS products",
      "Subscription and billing systems",
      "Multi-tenant applications",
      "Business management tools",
      "Integrations and public APIs",
    ],
    stack: ["Next.js", "TypeScript", "Node.js", "PostgreSQL", "Stripe", "AWS"],
  },
  {
    slug: "go-to-market",
    glyph: "gtm",
    title: "Go-to-Market Services",
    short: "Market research, positioning, launch planning and growth strategy for digital products.",
    intro:
      "Great software still needs a way to market. We help you understand your market, position the product, plan the launch and decide how to win and grow your first customers.",
    outcomes: [
      { title: "A clear market", text: "A defined ideal customer, positioning and message, agreed before launch." },
      { title: "A launch that lands", text: "A launch plan with pages, tracking and campaigns ready on day one." },
      {
        title: "Growth you can measure",
        text: "Acquisition channels judged on real numbers, with a plan for what comes next.",
      },
    ],
    scope: [
      "Market and competitor research",
      "Product positioning and messaging",
      "Launch planning",
      "Customer acquisition strategy",
      "Growth planning",
    ],
    stack: ["Google Analytics", "Search Console", "HubSpot", "Webflow", "Mailchimp", "Figma"],
  },
];

/* ------------------------------------------------------------------ */
/* Capabilities included in every project (not sold separately)       */
/* ------------------------------------------------------------------ */

export const capabilities = [
  { title: "UI/UX design", text: "User flows, interfaces and prototypes, tested before development starts." },
  { title: "Quality assurance", text: "Manual and automated testing alongside development, not after it." },
  {
    title: "APIs and integrations",
    text: "Connections to the payment, CRM, ERP and third-party tools you already use.",
  },
  { title: "Cloud deployment", text: "Secure hosting, automated releases and monitoring from the first launch." },
  { title: "Maintenance and support", text: "Updates, fixes and improvements after launch, for as long as you need." },
];

/* ------------------------------------------------------------------ */
/* Approach                                                            */
/* ------------------------------------------------------------------ */

export const approach = [
  {
    title: "Discovery",
    text: "We learn your goals, your users, your market and the constraints you work within.",
    benefit: "You start with a shared understanding of the problem, not assumptions.",
    outputs: ["Stakeholder interviews", "User and market research", "Goals and success measures"],
  },
  {
    title: "Strategy",
    text: "We turn what we learned into product scope, architecture and a go-to-market direction.",
    benefit: "Clear priorities, a realistic timeline and a quote before any build begins.",
    outputs: ["Scope and priorities", "Technical architecture", "Positioning and launch direction"],
  },
  {
    title: "Design",
    text: "We shape flows and interfaces, and test them with interactive prototypes.",
    benefit: "You see and try the product before production code is written.",
    outputs: ["User flows", "Interactive prototype", "Design system"],
  },
  {
    title: "Development",
    text: "We build in short iterations, with working software and APIs at every step.",
    benefit: "Regular demos keep you in control and let priorities change as you learn.",
    outputs: ["Iterative releases", "APIs and integrations", "Staging environment"],
  },
  {
    title: "Testing",
    text: "Quality assurance runs alongside development, manual and automated.",
    benefit: "Problems are found early, when they are cheapest and quickest to fix.",
    outputs: ["Test plan", "Automated regression suite", "Release checklist"],
  },
  {
    title: "Launch",
    text: "We deploy to the cloud and take the product to market with a planned launch.",
    benefit: "A calm release, with monitoring, landing pages and tracking ready from day one.",
    outputs: ["Cloud deployment", "Launch plan and campaign", "Monitoring and analytics"],
  },
  {
    title: "Growth",
    text: "We stay on to support, improve and grow the product with you.",
    benefit: "Your product stays reliable while acquisition and features grow with your business.",
    outputs: ["Maintenance and support", "Growth experiments", "Roadmap planning"],
  },
];

/* ------------------------------------------------------------------ */
/* Engineering expertise (diagram coordinates are on a 400 × 240 grid) */
/* ------------------------------------------------------------------ */

export type Diagram = {
  nodes: {
    id: string;
    label: string;
    x: number;
    y: number;
    accent?: boolean;
  }[];
  edges: [string, string][];
};

export const expertise: {
  title: string;
  text: string;
  points: string[];
  diagram: Diagram;
}[] = [
  {
    title: "Scalable software architecture",
    text: "Systems designed around clear boundaries, so each part can grow, change and scale on its own.",
    points: ["Modular and service-based design", "Event-driven workflows", "Caching and queueing strategies"],
    diagram: {
      nodes: [
        { id: "c", label: "Clients", x: 50, y: 120 },
        { id: "g", label: "Gateway", x: 150, y: 120, accent: true },
        { id: "a", label: "Service A", x: 270, y: 50 },
        { id: "b", label: "Service B", x: 270, y: 120 },
        { id: "q", label: "Queue", x: 270, y: 190 },
        { id: "d", label: "Data", x: 365, y: 120 },
      ],
      edges: [
        ["c", "g"],
        ["g", "a"],
        ["g", "b"],
        ["g", "q"],
        ["a", "d"],
        ["b", "d"],
        ["q", "d"],
      ],
    },
  },
  {
    title: "API development and integrations",
    text: "Well-documented APIs and dependable integrations that connect your product to the tools around it.",
    points: ["REST and GraphQL APIs", "Payment, messaging and CRM integrations", "Webhooks and data sync"],
    diagram: {
      nodes: [
        { id: "api", label: "Your API", x: 200, y: 120, accent: true },
        { id: "w", label: "Web", x: 60, y: 60 },
        { id: "m", label: "Mobile", x: 60, y: 180 },
        { id: "p", label: "Payments", x: 340, y: 45 },
        { id: "crm", label: "CRM", x: 350, y: 120 },
        { id: "msg", label: "Messaging", x: 340, y: 195 },
      ],
      edges: [
        ["w", "api"],
        ["m", "api"],
        ["api", "p"],
        ["api", "crm"],
        ["api", "msg"],
      ],
    },
  },
  {
    title: "Cross-platform development",
    text: "One shared core delivered to web, mobile and desktop, so every platform stays consistent.",
    points: ["Shared business logic", "Platform-native interfaces", "Single release process"],
    diagram: {
      nodes: [
        { id: "core", label: "Shared core", x: 200, y: 60, accent: true },
        { id: "web", label: "Web", x: 80, y: 180 },
        { id: "ios", label: "iOS", x: 165, y: 180 },
        { id: "and", label: "Android", x: 250, y: 180 },
        { id: "desk", label: "Desktop", x: 335, y: 180 },
      ],
      edges: [
        ["core", "web"],
        ["core", "ios"],
        ["core", "and"],
        ["core", "desk"],
      ],
    },
  },
  {
    title: "Cloud-native infrastructure",
    text: "Containerised, automated and observable infrastructure that scales with demand.",
    points: ["Infrastructure as code", "Auto-scaling and edge delivery", "Monitoring and alerting"],
    diagram: {
      nodes: [
        { id: "git", label: "Commit", x: 50, y: 120 },
        { id: "ci", label: "CI / CD", x: 140, y: 120, accent: true },
        { id: "img", label: "Container", x: 235, y: 120 },
        { id: "r1", label: "Region 1", x: 345, y: 60 },
        { id: "r2", label: "Region 2", x: 345, y: 180 },
      ],
      edges: [
        ["git", "ci"],
        ["ci", "img"],
        ["img", "r1"],
        ["img", "r2"],
      ],
    },
  },
  {
    title: "Secure software development",
    text: "Security considered at every layer, from authentication to data handling and dependencies.",
    points: [
      "Authentication and role-based access",
      "Encryption in transit and at rest",
      "Dependency and code scanning",
    ],
    diagram: {
      nodes: [
        { id: "u", label: "User", x: 50, y: 120 },
        { id: "auth", label: "Auth", x: 145, y: 120, accent: true },
        { id: "rbac", label: "Roles", x: 245, y: 60 },
        { id: "app", label: "App", x: 245, y: 180 },
        { id: "vault", label: "Encrypted data", x: 350, y: 120 },
      ],
      edges: [
        ["u", "auth"],
        ["auth", "rbac"],
        ["auth", "app"],
        ["rbac", "vault"],
        ["app", "vault"],
      ],
    },
  },
  {
    title: "Performance optimization",
    text: "Profiling and tuning across the stack so products stay fast under real-world load.",
    points: ["Query and index tuning", "Caching at the edge and in the app", "Bundle and render optimisation"],
    diagram: {
      nodes: [
        { id: "req", label: "Request", x: 50, y: 120 },
        { id: "edge", label: "Edge cache", x: 150, y: 120, accent: true },
        { id: "app", label: "App cache", x: 255, y: 120 },
        { id: "db", label: "Database", x: 355, y: 120 },
      ],
      edges: [
        ["req", "edge"],
        ["edge", "app"],
        ["app", "db"],
      ],
    },
  },
  {
    title: "Software testing and automation",
    text: "Layered automated tests that run on every change and guard each release.",
    points: ["Unit, integration and end-to-end tests", "Tests in the CI pipeline", "Performance and load testing"],
    diagram: {
      nodes: [
        { id: "u", label: "Unit", x: 90, y: 190 },
        { id: "i", label: "Integration", x: 200, y: 190 },
        { id: "e", label: "End-to-end", x: 310, y: 190 },
        { id: "ci", label: "CI gate", x: 200, y: 105, accent: true },
        { id: "rel", label: "Release", x: 200, y: 35 },
      ],
      edges: [
        ["u", "ci"],
        ["i", "ci"],
        ["e", "ci"],
        ["ci", "rel"],
      ],
    },
  },
];

/* ------------------------------------------------------------------ */
/* Technology stack (edit to match the tools you actually use)        */
/* ------------------------------------------------------------------ */

export const stack = [
  {
    group: "Frontend",
    items: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Three.js"],
  },
  {
    group: "Backend",
    items: ["Node.js", "NestJS", "Python", "REST", "GraphQL"],
  },
  { group: "Mobile", items: ["Flutter", "React Native", "Kotlin", "Dart", "Firebase"] },
  {
    group: "Databases",
    items: ["PostgreSQL", "MySQL", "MongoDB", "Redis", "Prisma"],
  },
  {
    group: "Cloud & Infrastructure",
    items: ["AWS", "Vercel", "Cloudflare", "Docker", "GitHub Actions"],
  },
  {
    group: "Testing & Automation",
    items: ["Playwright", "Cypress", "Selenium", "Postman", "Jest"],
  },
];

/* ------------------------------------------------------------------ */
/* Why Kodfinity                                                       */
/* ------------------------------------------------------------------ */

/* ------------------------------------------------------------------ */
/* Who we work with (home page)                                        */
/* ------------------------------------------------------------------ */

export const audiences = [
  {
    title: "Startups",
    text: "Turn an idea into an MVP, then into a product people pay for, with a launch plan to match.",
  },
  {
    title: "Growing businesses",
    text: "Web, mobile and SaaS products that keep up as your customers and team grow.",
  },
  {
    title: "Established companies",
    text: "New digital products and modernised desktop and web software, without disrupting the business.",
  },
];

/* ------------------------------------------------------------------ */
/* Build and launch (home page)                                        */
/* ------------------------------------------------------------------ */

export const buildLaunch = [
  {
    title: "From concept to code",
    text: "Discovery, strategy, design, development and testing, with you in the loop at every stage.",
  },
  {
    title: "From code to market",
    text: "Positioning, launch planning and customer acquisition strategy, so the product reaches the people it was built for.",
  },
  {
    title: "And beyond launch",
    text: "Maintenance, support and growth planning as your product and customer base grow.",
  },
];

export const reasons = [
  {
    title: "Engineering-first mindset",
    text: "Decisions are driven by sound engineering, not shortcuts. We choose proven tools and write code meant to last.",
  },
  {
    title: "Built for scalability",
    text: "Architecture, data models and infrastructure are planned for where your product is going, not only where it is today.",
  },
  {
    title: "Security-conscious development",
    text: "Access control, data protection and dependency hygiene are part of every build, not an afterthought.",
  },
  {
    title: "Transparent communication",
    text: "Plain-language updates, shared boards and regular demos. You always know what is done and what comes next.",
  },
  {
    title: "Built and launched",
    text: "We don't stop at the code. Go-to-market is part of what we do, so your product reaches the people it was built for.",
  },
  {
    title: "Long-term technical partnership",
    text: "We stay after launch to maintain, improve and extend what we built together.",
  },
];

export const about = {
  intro:
    "Kodfinity is a product engineering and launch partner. We turn ideas into scalable digital products and bring them to market.",
  mission:
    "To help businesses and startups turn ideas into scalable digital products, built to a high engineering standard and brought to market with a clear plan.",
  vision:
    "To be the product engineering and launch partner teams trust with the products that matter most to them, wherever in the world they are.",
  philosophy: [
    {
      title: "Understand before building",
      text: "Every good solution begins with a clear understanding of the problem and the people it serves.",
    },
    {
      title: "Simple over clever",
      text: "We favour clear, maintainable designs that the next engineer can understand and extend.",
    },
    {
      title: "Quality is continuous",
      text: "Testing, review and measurement are built into every stage, not added at the end.",
    },
    {
      title: "Own the outcome",
      text: "We measure success by whether the software works for your business, long after launch.",
    },
  ],
};

export const budgets = ["Under $1,000", "$1,000 – $5,000", "$5,000 – $15,000", "$15,000 – $40,000", "$40,000+", "Not sure yet"];
export const timelines = ["As soon as possible", "Within 1–3 months", "Within 3–6 months", "Flexible"];
