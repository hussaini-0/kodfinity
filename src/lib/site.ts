// All site text lives here so it is easy to edit in one place.

export const site = {
  name: "Kodfinity",
  url: "https://kodfinity.com",
  email: "talal@kodfinity.com",
  portfolio: "https://myportfolio-beta-three-14.vercel.app",
  tagline: "Software built around how your business works.",
  description:
    "Kodfinity builds custom software, web applications and engineering tools for businesses, tested properly before they reach you.",
};

export const nav = [
  { href: "/services", label: "Services" },
  { href: "/frame-designer", label: "Frame Designer" },
  { href: "/about", label: "About" },
];

export type Service = {
  slug: string;
  title: string;
  short: string;
  detail: string;
  points: string[];
};

export const services: Service[] = [
  {
    slug: "custom-software",
    title: "Custom software",
    short: "Tools made for your exact workflow, not a one-size-fits-all product.",
    detail:
      "We learn how your team actually works, then build software that fits it. No paying for features you will never use, and no forcing your process to fit someone else's tool.",
    points: ["Internal tools and admin panels", "Business process software", "Replacing spreadsheets that outgrew themselves"],
  },
  {
    slug: "web-apps",
    title: "Web applications",
    short: "Fast, modern web apps your clients and team can use from anywhere.",
    detail:
      "From customer portals to dashboards, we build web applications that load fast, work on any device and are easy to keep up to date.",
    points: ["Customer and partner portals", "Dashboards and reporting", "Booking, ordering and quoting systems"],
  },
  {
    slug: "engineering-tools",
    title: "CAD & engineering tools",
    short: "Design tools for frames, windows, panels and cabins, shaped to your products.",
    detail:
      "Our Frame Designer gives manufacturers a design tool built around their own profiles, materials and rules. We customise it for each client so it speaks your product language.",
    points: ["Frame and profile design", "Cut lists and material calculations", "Custom rules for your product range"],
  },
  {
    slug: "qa-testing",
    title: "QA & testing",
    short: "Find the bugs before your customers do.",
    detail:
      "Quality assurance is where Kodfinity started. We test your existing software, or build testing into your new project from day one.",
    points: ["Manual and exploratory testing", "Automated test suites", "Clear, reproducible bug reports"],
  },
  {
    slug: "automation",
    title: "Automation & integrations",
    short: "Connect the systems you already use and cut the repetitive work.",
    detail:
      "If your team copies data between systems by hand, we can usually automate it. We connect your tools so information flows on its own.",
    points: ["API integrations", "Workflow automation", "Data imports, exports and syncing"],
  },
  {
    slug: "support",
    title: "Maintenance & support",
    short: "Updates, fixes and improvements after launch.",
    detail:
      "Software needs care after it ships. We keep your product updated, secure and working, and add improvements as your business grows.",
    points: ["Bug fixes and updates", "Performance improvements", "New features over time"],
  },
];

export const process = [
  { title: "Understand", text: "We talk through your goals, your users and how you work today." },
  { title: "Plan", text: "You get a clear scope, timeline and quote before any work starts." },
  { title: "Build & test", text: "We build in small steps and test each one, so you see progress early." },
  { title: "Launch & support", text: "We ship it, train your team and stay around for updates." },
];

export const reasons = [
  {
    title: "Built to fit",
    text: "Every project is shaped around your business, your users and your budget.",
  },
  {
    title: "Testing built in",
    text: "With a QA background, we test as we build. You get software that works the first time you open it.",
  },
  {
    title: "Clear communication",
    text: "Regular updates in plain language. You always know what is done and what comes next.",
  },
];
