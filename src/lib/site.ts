// All site content lives here so it is easy to edit in one place.
// Anything marked PLACEHOLDER is not confirmed yet: fill it in, or leave it empty to hide it.

export const site = {
  name: "Kodfinity",
  url: "https://www.kodfinity.com",
  tagline: "Engineering Beyond Limits.",
  description:
    // Keep between 70 and 160 characters: search engines cut longer descriptions.
    "Kodfinity is a software engineering studio designing, building and testing web, mobile, AI and cloud software for businesses with real operations.",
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

export type GlyphKey = "web" | "mobile" | "custom" | "ai" | "design" | "cloud" | "qa";

export type Service = {
  slug: string;
  glyph: GlyphKey;
  title: string;
  short: string;
  intro: string;
  outcomes: { title: string; text: string }[];
  scope: string[];
  stack: string[];
};

export const services: Service[] = [
  {
    slug: "web-development",
    glyph: "web",
    title: "Web Development",
    short: "Fast, accessible web platforms and applications that scale with your business.",
    intro:
      "From marketing sites to complex web applications, we build on a modern, typed stack with performance, accessibility and search visibility designed in from the first commit.",
    outcomes: [
      { title: "Fast by default", text: "Server rendering, edge caching and lean bundles so pages load quickly on any connection." },
      { title: "Built to grow", text: "A clean component architecture that stays easy to extend as features and teams grow." },
      { title: "Found and used", text: "Semantic markup, structured metadata and accessible interfaces for search engines and people." },
    ],
    scope: [
      "Web applications and SaaS platforms",
      "Customer and partner portals",
      "Dashboards and internal tools",
      "Marketing sites and content platforms",
      "E-commerce and booking systems",
      "Progressive web apps",
    ],
    stack: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Node.js", "PostgreSQL"],
  },
  {
    slug: "mobile-app-development",
    glyph: "mobile",
    title: "Mobile Application Development",
    short: "Cross-platform iOS and Android apps with a native feel and a single codebase.",
    intro:
      "We build mobile apps that feel at home on every device, sharing one codebase across iOS and Android without compromising on performance or polish.",
    outcomes: [
      { title: "One codebase", text: "Ship to iOS and Android together, with less to build, test and maintain." },
      { title: "Native feel", text: "Smooth animations, platform conventions and offline support where it matters." },
      { title: "Store-ready", text: "Release pipelines, crash reporting and store submissions handled end to end." },
    ],
    scope: [
      "iOS and Android apps",
      "Offline-first field and operations apps",
      "Customer apps with payments and notifications",
      "Companion apps for web platforms",
      "App store release and updates",
    ],
    stack: ["Flutter", "React Native", "Dart", "TypeScript", "Firebase", "REST & GraphQL"],
  },
  {
    slug: "custom-software-development",
    glyph: "custom",
    title: "Custom Software Development",
    short: "Software shaped around your workflow, not the other way around.",
    intro:
      "When off-the-shelf tools stop fitting, we design and build software around how your organisation actually works, from internal platforms to desktop applications.",
    outcomes: [
      { title: "Fits your process", text: "We map the workflow with the people who use it, then build exactly what it needs." },
      { title: "You own it", text: "Clean, documented code and infrastructure that belongs to you." },
      { title: "Replaces the patchwork", text: "One reliable system instead of spreadsheets, manual steps and disconnected tools." },
    ],
    scope: [
      "Business process and operations platforms",
      "ERP, CRM and inventory extensions",
      "Desktop applications",
      "Configurators, calculators and quoting tools",
      "Legacy system modernisation",
    ],
    stack: ["TypeScript", "NestJS", "Electron", "PostgreSQL", "Prisma", "Docker"],
  },
  {
    slug: "ai-automation",
    glyph: "ai",
    title: "AI & Automation",
    short: "Practical AI features and automated workflows that remove repetitive work.",
    intro:
      "We apply AI where it creates measurable value: assistants grounded in your data, document processing, and automations that connect the tools you already use.",
    outcomes: [
      { title: "Grounded answers", text: "Assistants that answer from your own documents and data, with sources." },
      { title: "Less manual work", text: "Automations that move data between systems and handle routine steps." },
      { title: "Safe by design", text: "Guardrails, human review steps and logging for every automated decision." },
    ],
    scope: [
      "AI assistants and chat interfaces",
      "Document and data extraction",
      "Retrieval over company knowledge",
      "Workflow and integration automation",
      "WhatsApp and messaging automation",
    ],
    stack: ["OpenAI API", "Claude API", "Python", "Node.js", "Vector search", "n8n"],
  },
  {
    slug: "ui-ux-design",
    glyph: "design",
    title: "UI/UX Design",
    short: "Clear, considered interfaces designed around real users and real tasks.",
    intro:
      "Good software starts with understanding the people who use it. We research, prototype and design interfaces that make complex tasks feel simple.",
    outcomes: [
      { title: "Clarity first", text: "Information architecture and flows that reduce steps and errors." },
      { title: "Tested early", text: "Interactive prototypes validated with users before development begins." },
      { title: "Consistent at scale", text: "Design systems that keep every screen coherent as the product grows." },
    ],
    scope: [
      "User research and journey mapping",
      "Wireframes and interactive prototypes",
      "Interface and visual design",
      "Design systems and component libraries",
      "Usability reviews of existing products",
    ],
    stack: ["Figma", "Prototyping", "Design tokens", "Accessibility (WCAG)", "Motion design"],
  },
  {
    slug: "cloud-devops",
    glyph: "cloud",
    title: "Cloud & DevOps",
    short: "Reliable infrastructure, automated pipelines and observable systems.",
    intro:
      "We set up the infrastructure and delivery pipelines that let your software ship often and run reliably, with costs and security kept in view.",
    outcomes: [
      { title: "Ship with confidence", text: "Automated builds, tests and deployments on every change." },
      { title: "Stay online", text: "Monitoring, alerts and backups so issues are caught before users notice." },
      { title: "Right-sized costs", text: "Infrastructure that scales with demand instead of being over-provisioned." },
    ],
    scope: [
      "Cloud architecture and migration",
      "CI/CD pipelines",
      "Containerisation",
      "Monitoring, logging and alerting",
      "Backups and disaster recovery",
    ],
    stack: ["AWS", "Vercel", "Cloudflare", "Docker", "GitHub Actions", "Terraform"],
  },
  {
    slug: "software-quality-assurance",
    glyph: "qa",
    title: "Software Quality Assurance",
    short: "Structured testing that catches problems before your customers do.",
    intro:
      "Quality assurance is where Kodfinity began. We test existing products, or build testing into new projects from day one, with clear and reproducible reporting.",
    outcomes: [
      { title: "Fewer surprises", text: "Risk-based test plans that cover the paths your users rely on." },
      { title: "Faster releases", text: "Automated regression suites that run on every change." },
      { title: "Clear reporting", text: "Reproducible bug reports your developers can act on immediately." },
    ],
    scope: [
      "Test strategy and planning",
      "Manual and exploratory testing",
      "UI, API and end-to-end automation",
      "Performance and load testing",
      "Release and regression testing",
    ],
    stack: ["Playwright", "Cypress", "Selenium", "Postman", "Jest", "k6"],
  },
];

/* ------------------------------------------------------------------ */
/* Approach                                                            */
/* ------------------------------------------------------------------ */

export const approach = [
  {
    title: "Discovery",
    text: "We learn your goals, your users and the constraints you work within.",
    benefit: "You start with a shared understanding of the problem, not assumptions.",
    outputs: ["Stakeholder interviews", "Current workflow map", "Goals and success measures"],
  },
  {
    title: "Strategy",
    text: "We turn what we learned into scope, architecture and a delivery plan.",
    benefit: "Clear priorities, a realistic timeline and a quote before any build begins.",
    outputs: ["Scope and priorities", "Technical architecture", "Timeline and estimate"],
  },
  {
    title: "Design",
    text: "We shape flows and interfaces, and test them with prototypes.",
    benefit: "You see and try the product before a line of production code is written.",
    outputs: ["User flows", "Interactive prototype", "Design system"],
  },
  {
    title: "Development",
    text: "We build in short iterations, with working software at every step.",
    benefit: "Regular demos keep you in control and let priorities change as you learn.",
    outputs: ["Iterative releases", "Code reviews", "Staging environment"],
  },
  {
    title: "Quality Assurance",
    text: "Testing runs alongside development, not after it.",
    benefit: "Problems are found early, when they are cheapest and quickest to fix.",
    outputs: ["Test plan", "Automated regression suite", "Release checklist"],
  },
  {
    title: "Launch",
    text: "We release carefully, with monitoring in place from the first minute.",
    benefit: "A calm, planned launch and a team that knows how to use what was built.",
    outputs: ["Production deployment", "Monitoring and alerts", "Handover and training"],
  },
  {
    title: "Continuous Support",
    text: "We stay on to maintain, improve and extend the product.",
    benefit: "Your software stays secure, fast and aligned with how your business grows.",
    outputs: ["Maintenance and updates", "Performance reviews", "Roadmap planning"],
  },
];

/* ------------------------------------------------------------------ */
/* Engineering expertise (diagram coordinates are on a 400 × 240 grid) */
/* ------------------------------------------------------------------ */

export type Diagram = {
  nodes: { id: string; label: string; x: number; y: number; accent?: boolean }[];
  edges: [string, string][];
};

export const expertise: { title: string; text: string; points: string[]; diagram: Diagram }[] = [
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
      edges: [["c", "g"], ["g", "a"], ["g", "b"], ["g", "q"], ["a", "d"], ["b", "d"], ["q", "d"]],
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
      edges: [["w", "api"], ["m", "api"], ["api", "p"], ["api", "crm"], ["api", "msg"]],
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
      edges: [["core", "web"], ["core", "ios"], ["core", "and"], ["core", "desk"]],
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
      edges: [["git", "ci"], ["ci", "img"], ["img", "r1"], ["img", "r2"]],
    },
  },
  {
    title: "Secure software development",
    text: "Security considered at every layer, from authentication to data handling and dependencies.",
    points: ["Authentication and role-based access", "Encryption in transit and at rest", "Dependency and code scanning"],
    diagram: {
      nodes: [
        { id: "u", label: "User", x: 50, y: 120 },
        { id: "auth", label: "Auth", x: 145, y: 120, accent: true },
        { id: "rbac", label: "Roles", x: 245, y: 60 },
        { id: "app", label: "App", x: 245, y: 180 },
        { id: "vault", label: "Encrypted data", x: 350, y: 120 },
      ],
      edges: [["u", "auth"], ["auth", "rbac"], ["auth", "app"], ["rbac", "vault"], ["app", "vault"]],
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
      edges: [["req", "edge"], ["edge", "app"], ["app", "db"]],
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
      edges: [["u", "ci"], ["i", "ci"], ["e", "ci"], ["ci", "rel"]],
    },
  },
];

/* ------------------------------------------------------------------ */
/* Technology stack (edit to match the tools you actually use)        */
/* ------------------------------------------------------------------ */

export const stack = [
  { group: "Frontend", items: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Three.js"] },
  { group: "Backend", items: ["Node.js", "NestJS", "Python", "REST", "GraphQL"] },
  { group: "Mobile", items: ["Flutter", "React Native", "Dart", "Firebase"] },
  { group: "Databases", items: ["PostgreSQL", "MySQL", "MongoDB", "Redis", "Prisma"] },
  { group: "Cloud & Infrastructure", items: ["AWS", "Vercel", "Cloudflare", "Docker", "GitHub Actions"] },
  { group: "Testing & Automation", items: ["Playwright", "Cypress", "Selenium", "Postman", "Jest"] },
];

/* ------------------------------------------------------------------ */
/* Why Kodfinity                                                       */
/* ------------------------------------------------------------------ */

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
    title: "Quality-driven delivery",
    text: "With roots in software quality assurance, testing runs through everything we ship.",
  },
  {
    title: "Long-term technical partnership",
    text: "We stay after launch to maintain, improve and extend what we built together.",
  },
];

export const about = {
  intro:
    "Kodfinity is a modern software engineering studio focused on transforming complex ideas into reliable, scalable digital products.",
  mission:
    "To give ambitious organisations access to engineering of the highest standard: software that is well designed, thoroughly tested and built to keep working as they grow.",
  vision:
    "To be the engineering partner that teams trust with the products that matter most to them, wherever in the world they are.",
  philosophy: [
    { title: "Understand before building", text: "Every good solution begins with a clear understanding of the problem and the people it serves." },
    { title: "Simple over clever", text: "We favour clear, maintainable designs that the next engineer can understand and extend." },
    { title: "Quality is continuous", text: "Testing, review and measurement are built into every stage, not added at the end." },
    { title: "Own the outcome", text: "We measure success by whether the software works for your business, long after launch." },
  ],
};

export const budgets = ["Under $5,000", "$5,000 – $15,000", "$15,000 – $40,000", "$40,000+", "Not sure yet"];
export const timelines = ["As soon as possible", "Within 1–3 months", "Within 3–6 months", "Flexible"];
