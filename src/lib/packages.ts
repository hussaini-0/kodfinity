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
      ],
      timeline: "8–12 weeks",
      price: "",
    },
    {
      name: "SaaS Product",
      bestFor: "Turning an early product into one customers rely on.",
      includes: [
        "Everything in SaaS MVP",
        "Roles and permissions",
        "Onboarding flows",
        "Integrations and API",
        "Product analytics",
      ],
      timeline: "12–20 weeks",
      price: "",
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
      ],
      timeline: "2–3 weeks",
      price: "",
    },
    {
      name: "Business",
      bestFor: "Growing companies that update their site often.",
      includes: [
        "Up to 12 pages",
        "Content management, so your team can edit",
        "Blog or news section",
        "Performance and accessibility pass",
        "Two rounds of revisions",
      ],
      timeline: "4–6 weeks",
      price: "",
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
      ],
      timeline: "8–14 weeks",
      price: "",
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
      ],
      timeline: "8–10 weeks",
      price: "",
    },
    {
      name: "Product",
      bestFor: "A full app ready for customers and growth.",
      includes: [
        "Everything in MVP",
        "Backend and admin panel",
        "Push notifications",
        "Payments or subscriptions",
        "Analytics and crash reporting",
      ],
      timeline: "12–16 weeks",
      price: "",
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
      ],
      timeline: "4–6 weeks",
      price: "",
    },
    {
      name: "Business App",
      bestFor: "Specialist software your team uses every day.",
      includes: [
        "Discovery and workflow mapping",
        "Offline data with cloud sync",
        "File-format and hardware integrations",
        "CAD or design tools customised to your process",
        "Automated tests and documentation",
      ],
      timeline: "10–16 weeks",
      price: "",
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
      ],
      timeline: "2–3 weeks",
      price: "",
    },
    {
      name: "Launch Kit",
      bestFor: "Going to market with everything ready on day one.",
      includes: [
        "Everything in Launch Plan",
        "Landing page or website",
        "Analytics and conversion tracking",
        "Launch email sequence",
        "Launch campaign execution",
      ],
      timeline: "4–6 weeks",
      price: "",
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
      ],
      timeline: "Monthly",
      price: "",
    },
  ],




};
