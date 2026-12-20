// Portfolio projects. Images live in /public/work.

export type Project = {
  slug: string;
  name: string;
  category: string;
  platforms: string;
  summary: string;
  built: string[];
  stack: string[];
  image?: { src: string; alt: string; width: number; height: number; shape?: "wide" | "phone" };
  extraImage?: { src: string; alt: string; width: number; height: number; shape?: "wide" | "phone" };
  featured?: boolean;
};

export const projects: Project[] = [
  {
    slug: "paani",
    name: "Paani",
    category: "Logistics SaaS",
    platforms: "Web · Mobile · API",
    summary:
      "A water distribution platform covering bottled-water sales, 19L subscriptions, delivery operations and admin reporting.",
    built: [
      "Separate workflows for customers, delivery staff and admins",
      "NestJS API with PostgreSQL, a React admin dashboard and a Flutter app",
      "Subscription handling for repeat 19L deliveries",
      "A foundation ready for bulk supply and new providers",
    ],
    stack: ["NestJS", "Flutter", "PostgreSQL", "React"],
    image: { src: "/work/paani.png", alt: "Paani water-delivery website homepage", width: 1901, height: 910 },
    featured: true,
  },
  {
    slug: "frame-configurator",
    name: "Cabin & Frame Configurator",
    category: "Desktop CAD tool",
    platforms: "Windows desktop · Offline",
    summary:
      "An offline desktop tool for designing windows, panels, frames and complete cabins in live 3D, with pricing and quotes built in. Customised for each manufacturer.",
    built: [
      "Live 3D builder: drag windows and doors along walls, orbit, switch views",
      "Automatic pricing that updates as the design changes",
      "Invoices and PDF quotes ready to send to customers",
      "Each client's own modules, sizes, materials, prices and branding",
    ],
    stack: ["Electron", "Three.js", "JavaScript", "PDF export"],
    image: {
      src: "/work/cabin-configurator.png",
      alt: "3D cabin configurator with module options, live preview and quote",
      width: 1584,
      height: 935,
    },
    featured: true,
  },
  {
    slug: "tutormate-ai",
    name: "TutorMate AI",
    category: "AI EdTech",
    platforms: "Web · Windows desktop",
    summary:
      "An adaptive tuition teacher that explains homework, creates quizzes, tracks weak topics and gives parents a clear view of progress.",
    built: [
      "Homework help from photos and PDFs",
      "Quiz generation, marking and revision packs",
      "Weak-topic tracking and a parent progress view",
      "Windows desktop build with private local storage",
    ],
    stack: ["Next.js", "OpenAI", "Electron", "Prisma"],
    featured: true,
  },
  {
    slug: "gymos",
    name: "GymOS",
    category: "Business SaaS",
    platforms: "Web",
    summary:
      "A management system for gyms: members, attendance, payments, renewals, trainers, leads and reporting in one dashboard.",
    built: [
      "Owner dashboard with members, expiries and revenue at a glance",
      "Attendance, walk-in desk and trainer bookings",
      "Payments, renewals and lead tracking",
      "Role-based user access",
    ],
    stack: ["React", "Express", "SQLite"],
    image: { src: "/work/gymos.png", alt: "GymOS owner dashboard", width: 1440, height: 900 },
    featured: true,
  },
  {
    slug: "ppds",
    name: "PPDS",
    category: "Commerce + WhatsApp",
    platforms: "Web · WhatsApp",
    summary:
      "A software-services storefront with a production-minded WhatsApp sales system, payment review and secure product delivery.",
    built: [
      "CMS-managed products, packages and enquiries",
      "Checkout, order tracking and encrypted credential delivery",
      "Payment review with a human in the loop",
      "Constrained AI flows for predictable WhatsApp sales",
    ],
    stack: ["Next.js", "Prisma", "Redis", "WhatsApp API"],
    image: { src: "/work/ppds.jpg", alt: "PPDS digital products catalogue on mobile", width: 306, height: 672, shape: "phone" },
    extraImage: { src: "/work/ppds-cms.jpg", alt: "PPDS storefront on mobile", width: 306, height: 672, shape: "phone" },
  },
  {
    slug: "dentora",
    name: "Dentora",
    category: "AI operations",
    platforms: "WhatsApp · Web",
    summary:
      "An AI WhatsApp receptionist for dental clinics that books real appointment slots, sends reminders and keeps the clinic in control.",
    built: [
      "WhatsApp booking against real available slots",
      "Reminders, dues and conversation history",
      "Owner dashboard and doctor portal",
      "Tool-based AI so actions stay predictable",
    ],
    stack: ["OpenAI", "WhatsApp", "PostgreSQL"],
    image: { src: "/work/dentora.png", alt: "Dentora AI receptionist overview", width: 1280, height: 720 },
  },
  {
    slug: "gulf-seismic",
    name: "Gulf Seismic",
    category: "Enterprise website",
    platforms: "Web · UAE + Saudi Arabia",
    summary:
      "An industrial services website with 128 service-city pages, project evidence, document libraries and quote journeys.",
    built: [
      "128 service and city landing pages built for search",
      "Project evidence and document libraries",
      "Quote request journeys for each service",
    ],
    stack: ["SEO", "Static web", "Content"],
    image: { src: "/work/gulf-seismic.png", alt: "Gulf Seismic industrial services website", width: 1440, height: 677 },
  },
  {
    slug: "lari-wears",
    name: "LARI Wears",
    category: "Fashion commerce",
    platforms: "Web",
    summary: "A fashion storefront with cart, checkout, content, orders and a protected admin area.",
    built: ["Storefront, cart and checkout", "Order management", "Content and image management", "Protected administration"],
    stack: ["Node.js", "libSQL", "Cloudinary"],
    image: { src: "/work/lari-wears.png", alt: "LARI fashion storefront", width: 1440, height: 680 },
  },
  {
    slug: "noir",
    name: "NOIR",
    category: "Luxury commerce",
    platforms: "Web · 3D",
    summary: "Black-and-gold product storytelling with an interactive 3D perfume bottle and a motion-led purchase flow.",
    built: ["Interactive 3D bottle you can drag to explore", "Motion-led product story", "Purchase flow designed around the brand"],
    stack: ["Three.js", "3D", "Motion"],
    image: { src: "/work/noir.jpg", alt: "NOIR perfume 3D product page", width: 723, height: 600 },
  },
];

export const featuredProjects = projects.filter((p) => p.featured);
export const moreProjects = projects.filter((p) => !p.featured);
export const getProject = (slug: string) => projects.find((p) => p.slug === slug);
