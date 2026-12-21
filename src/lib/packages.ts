/* ------------------------------------------------------------------ */
/* Packages: three per service                                         */
/*                                                                     */
/* DRAFT: written as a starting point. Before going live, check every  */
/* "includes" line and timeline matches what Kodfinity will deliver.   */
/*                                                                     */
/* price: the starting price as it should appear, e.g. "$2,500" or     */
/* "$800 / month". Leave it "" to show "Custom quote" instead.          */
/* Prices are starting points ("From …"); confirm every quote in writing. */
/* ------------------------------------------------------------------ */

export type Package = {
  name: string;
  bestFor: string;
  includes: string[];
  timeline: string;
  price: string;
  /** Marks the package to highlight as the usual choice. */
  popular?: boolean;
};

export const packages: Record<string, Package[]> = {
  "saas-development": [
    {
      name: "SaaS MVP",
      bestFor: "Getting a first version in front of paying customers.",
      includes: [
        "Product scoping workshop",
        "Sign-up, login and teams",
        "Core feature set",
        "Subscriptions and billing",
        "Admin panel and launch",
        "Source code and full ownership",
        "30 days of support",
      ],
      timeline: "8–12 weeks",
      price: "$5,999",
    },
    {
      name: "SaaS Product",
      popular: true,
      bestFor: "Turning an early product into one customers rely on.",
      includes: [
        "Everything in SaaS MVP",
        "Roles and permissions",
        "Onboarding flows",
        "Integrations and API",
        "Product analytics",
        "Source code and full ownership",
        "60 days of support",
      ],
      timeline: "12–20 weeks",
      price: "$11,999",
    },
    {
      name: "SaaS Scale",
      bestFor: "Products with growing customers and bigger demands.",
      includes: [
        "Architecture and performance review",
        "Multi-tenant hardening",
        "Single sign-on (SSO)",
        "Security review",
        "Monitoring and on-call support",
        "Source code and full ownership",
        "90 days of support",
      ],
      timeline: "Scoped per project",
      price: "",
    },
  ],
  "web-development": [
    {
      name: "Launch",
      bestFor: "A new business or product that needs a credible site fast.",
      includes: [
        "Up to 5 pages",
        "Custom design, mobile-friendly",
        "Contact form",
        "SEO basics and analytics-ready",
        "Launch on your domain",
        "Source code and full ownership",
        "30 days of support",
      ],
      timeline: "2–3 weeks",
      price: "$599",
    },
    {
      name: "Business",
      popular: true,
      bestFor: "Growing companies that update their site often.",
      includes: [
        "Up to 12 pages",
        "Content management, so your team can edit",
        "Blog or news section",
        "Performance and accessibility pass",
        "Two rounds of revisions",
        "Source code and full ownership",
        "60 days of support",
      ],
      timeline: "4–6 weeks",
      price: "$1,299",
    },
    {
      name: "Web Application",
      bestFor: "Portals, dashboards and products with logged-in users.",
      includes: [
        "Discovery and technical plan",
        "User accounts and roles",
        "Dashboards, portals or e-commerce features",
        "Automated tests",
        "30 days of post-launch support",
        "Source code and full ownership",
        "90 days of support",
      ],
      timeline: "8–14 weeks",
      price: "$2,999",
    },
  ],
  "mobile-app-development": [
    {
      name: "MVP",
      bestFor: "Testing an idea with real users on iOS and Android.",
      includes: [
        "Core feature set",
        "One codebase for iOS and Android",
        "Clean, native-feeling interface",
        "Test builds for your team",
        "App Store and Play Store submission",
        "Source code and full ownership",
        "30 days of support",
      ],
      timeline: "8–10 weeks",
      price: "$4,500",
    },
    {
      name: "Product",
      popular: true,
      bestFor: "A full app ready for customers and growth.",
      includes: [
        "Everything in MVP",
        "Backend and admin panel",
        "Push notifications",
        "Payments or subscriptions",
        "Analytics and crash reporting",
        "Source code and full ownership",
        "60 days of support",
      ],
      timeline: "12–16 weeks",
      price: "$8,500",
    },
    {
      name: "Scale",
      bestFor: "Apps with complex features or heavy usage.",
      includes: [
        "Offline support and data sync",
        "Advanced integrations",
        "Performance tuning",
        "Automated testing on real devices",
        "Release management",
        "Source code and full ownership",
        "90 days of support",
      ],
      timeline: "Scoped per project",
      price: "",
    },
  ],
  "desktop-app-development": [
    {
      name: "Utility App",
      bestFor: "A focused desktop tool that does one job well.",
      includes: [
        "Single-purpose application",
        "Windows and macOS builds",
        "Signed installer",
        "Automatic updates",
        "User guide",
        "Source code and full ownership",
        "30 days of support",
      ],
      timeline: "4–6 weeks",
      price: "$2,500",
    },
    {
      name: "Business App",
      popular: true,
      bestFor: "Specialist software your team uses every day.",
      includes: [
        "Discovery and workflow mapping",
        "Offline data with cloud sync",
        "File-format and hardware integrations",
        "CAD or design tools customised to your process",
        "Automated tests and documentation",
        "Source code and full ownership",
        "60 days of support",
      ],
      timeline: "10–16 weeks",
      price: "$7,500",
    },
    {
      name: "Modernisation",
      bestFor: "Replacing ageing desktop software without disrupting work.",
      includes: [
        "Review of the existing application",
        "Migration plan with data transfer",
        "Phased rebuild on a modern stack",
        "Parallel running and rollout",
        "Ongoing support agreement",
        "Source code and full ownership",
        "90 days of support",
      ],
      timeline: "Scoped per project",
      price: "",
    },
  ],
  "go-to-market": [
    {
      name: "Launch Plan",
      bestFor: "Knowing exactly who to sell to and what to say before you launch.",
      includes: [
        "Market and competitor research",
        "Ideal customer profile",
        "Positioning and messaging",
        "Pricing recommendations",
        "90-day launch roadmap",
        "All research and plans are yours to keep",
      ],
      timeline: "2–3 weeks",
      price: "$799",
    },
    {
      name: "Launch Kit",
      popular: true,
      bestFor: "Going to market with everything ready on day one.",
      includes: [
        "Everything in Launch Plan",
        "Landing page or website",
        "Analytics and conversion tracking",
        "Launch email sequence",
        "Launch campaign execution",
        "All pages, assets and accounts are yours",
        "30 days of launch support",
      ],
      timeline: "4–6 weeks",
      price: "$2,499",
    },
    {
      name: "Growth Partner",
      bestFor: "Ongoing growth without hiring a marketing team.",
      includes: [
        "Monthly growth plan",
        "SEO and AI-search content",
        "Email and outbound campaigns",
        "Conversion improvements",
        "Monthly results report",
        "Cancel with 30 days' notice",
      ],
      timeline: "Monthly",
      price: "$999 / month",
    },
  ],
};
