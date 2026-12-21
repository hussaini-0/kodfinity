/* ------------------------------------------------------------------ */
/* Packages: three per service                                         */
/*                                                                     */
/* DRAFT: written as a starting point. Before going live, check every  */
/* "includes" line and timeline matches what Kodfinity will deliver.   */
/*                                                                     */
/* price: the starting price as it should appear, e.g. "$2,500" or     */
/* "$800 / month". Leave it "" to show "Custom quote" instead.          */
/* ------------------------------------------------------------------ */

export type Package = {
  name: string;
  bestFor: string;
  includes: string[];
  timeline: string;
  price: string;
};

export const packages: Record<string, Package[]> = {
  "web-development": [
    {
      name: "Launch",
      bestFor: "A new business or product that needs a credible site fast.",
      includes: ["Up to 5 pages", "Custom design, mobile-friendly", "Contact form", "SEO basics and analytics-ready", "Launch on your domain"],
      timeline: "2–3 weeks",
      price: "",
    },
    {
      name: "Business",
      bestFor: "Growing companies that update their site often.",
      includes: ["Up to 12 pages", "Content management, so your team can edit", "Blog or news section", "Performance and accessibility pass", "Two rounds of revisions"],
      timeline: "4–6 weeks",
      price: "",
    },
    {
      name: "Web Application",
      bestFor: "Portals, dashboards and products with logged-in users.",
      includes: ["Discovery and technical plan", "User accounts and roles", "Custom features and integrations", "Automated tests", "30 days of post-launch support"],
      timeline: "8–14 weeks",
      price: "",
    },
  ],
  "mobile-app-development": [
    {
      name: "MVP",
      bestFor: "Testing an idea with real users on iOS and Android.",
      includes: ["Core feature set", "One codebase for iOS and Android", "Clean, native-feeling interface", "Test builds for your team", "App Store and Play Store submission"],
      timeline: "8–10 weeks",
      price: "",
    },
    {
      name: "Product",
      bestFor: "A full app ready for customers and growth.",
      includes: ["Everything in MVP", "Backend and admin panel", "Push notifications", "Payments or subscriptions", "Analytics and crash reporting"],
      timeline: "12–16 weeks",
      price: "",
    },
    {
      name: "Scale",
      bestFor: "Apps with complex features or heavy usage.",
      includes: ["Offline support and data sync", "Advanced integrations", "Performance tuning", "Automated testing on real devices", "Release management"],
      timeline: "Scoped per project",
      price: "",
    },
  ],
  "custom-software-development": [
    {
      name: "Workflow Tool",
      bestFor: "Replacing one spreadsheet-heavy or manual process.",
      includes: ["Process mapping", "Focused internal tool", "User access and permissions", "Data import from your current files", "Team training"],
      timeline: "4–6 weeks",
      price: "",
    },
    {
      name: "Business Platform",
      bestFor: "Running several operations in one system.",
      includes: ["Discovery workshops", "Multiple connected modules", "Reporting dashboards", "Integrations with your existing tools", "Automated tests and documentation"],
      timeline: "10–16 weeks",
      price: "",
    },
    {
      name: "Enterprise",
      bestFor: "Large, critical systems or legacy replacement.",
      includes: ["Architecture and migration plan", "Phased delivery", "Security review", "Performance and load testing", "Ongoing support agreement"],
      timeline: "Scoped per project",
      price: "",
    },
  ],
  "ai-automation": [
    {
      name: "Automation Sprint",
      bestFor: "Removing repetitive manual work quickly.",
      includes: ["Review of your current workflows", "Up to 3 automated workflows", "Connections between the tools you use", "Error alerts", "Handover guide"],
      timeline: "2–3 weeks",
      price: "",
    },
    {
      name: "AI Feature",
      bestFor: "Adding an AI-powered feature to your product.",
      includes: ["Use-case and feasibility check", "Feature built into your product", "Guardrails and quality testing", "Usage and cost monitoring", "Documentation"],
      timeline: "4–8 weeks",
      price: "",
    },
    {
      name: "AI Assistant",
      bestFor: "An assistant that works with your own data and tools.",
      includes: ["Assistant trained on your documents", "Connections to your systems", "Human review where it matters", "Testing against real questions", "Monitoring and improvement plan"],
      timeline: "6–10 weeks",
      price: "",
    },
  ],
  "ui-ux-design": [
    {
      name: "UX Audit",
      bestFor: "Finding why users struggle with an existing product.",
      includes: ["Expert review of key journeys", "Accessibility check", "Prioritised list of issues", "Redesign suggestions for top problems", "Walkthrough call"],
      timeline: "1–2 weeks",
      price: "",
    },
    {
      name: "Product Design",
      bestFor: "Designing a new product or a major feature.",
      includes: ["User flows and wireframes", "High-fidelity screens", "Clickable prototype", "Usability testing round", "Developer-ready handoff"],
      timeline: "4–8 weeks",
      price: "",
    },
    {
      name: "Design System",
      bestFor: "Teams that need consistency across products.",
      includes: ["Colours, type and spacing tokens", "Component library", "Usage guidelines", "Accessibility built in", "Code-ready specifications"],
      timeline: "6–10 weeks",
      price: "",
    },
  ],
  "cloud-devops": [
    {
      name: "Setup",
      bestFor: "Getting a new product online the right way.",
      includes: ["Hosting and environment setup", "Automated deployments", "Domain, SSL and email records", "Backups", "Basic monitoring"],
      timeline: "1–2 weeks",
      price: "",
    },
    {
      name: "Migration",
      bestFor: "Moving an existing system to modern cloud hosting.",
      includes: ["Current setup assessment", "Migration plan with rollback", "Infrastructure as code", "Zero or minimal downtime move", "Cost review"],
      timeline: "3–6 weeks",
      price: "",
    },
    {
      name: "Managed",
      bestFor: "Ongoing reliability without an in-house DevOps team.",
      includes: ["Monitoring and alerts", "Security updates", "Monthly cost and performance report", "Incident response", "Scaling support"],
      timeline: "Monthly",
      price: "",
    },
  ],
  "software-quality-assurance": [
    {
      name: "QA Audit",
      bestFor: "Knowing exactly where your product breaks before users do.",
      includes: ["Test plan for your key features", "Manual exploratory testing", "Cross-browser and device checks", "Prioritised bug report", "Release readiness checklist"],
      timeline: "1–2 weeks",
      price: "",
    },
    {
      name: "Test Automation",
      bestFor: "Teams shipping often who need confidence on every release.",
      includes: ["Automated tests for critical paths", "Runs on every code change (CI)", "API and end-to-end tests", "Clear test reports", "Team handover and training"],
      timeline: "3–6 weeks",
      price: "",
    },
    {
      name: "QA Partner",
      bestFor: "A dedicated QA function without hiring one.",
      includes: ["Testing every release", "Regression suite upkeep", "Bug triage with your developers", "Performance and security checks", "Monthly quality report"],
      timeline: "Monthly",
      price: "",
    },
  ],
};
