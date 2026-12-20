export interface Project {
  slug: string;
  title: string;
  /** Short intro line, larger emphasis. */
  lead: string;
  /** Supporting paragraphs. */
  body: string[];
  /** Muted category badges (bg-dark/40 on the reference). */
  categories: string[];
  /** Solid capability badges (bg-dark on the reference). */
  capabilities: string[];
  /** Self-hosted spotlight image under public/assets/project/. */
  image: string;
  imageAlt: string;
}

export const PROJECTS_INTRO = {
  title: "Project Spotlights",
  description: "A closer look at some of the projects we've shipped and the thinking behind them.",
} as const;

export const PROJECTS: Project[] = [
  {
    slug: "brahmaputra-mart",
    title: "Brahmaputra Mart",
    lead: "Your daily shopping, one marketplace.",
    body: [
      "Fresh fish, smartwatches, beauty essentials, smartphones, and household staples — Brahmaputra Mart brings every category of daily retail into one cart so you shop faster and deliver sooner.",
      "Multi-vendor seller onboarding, flash sale engines, and a unified seller panel let merchants list, manage inventory, and track orders without engineering tickets. A lightweight admin dashboard handles tenant plans, delivery zones, and multi-language storefronts end to end.",
      "Launched in Dhaka with nationwide delivery coverage and built to scale across 64 districts as Bangladesh's e-commerce market grows toward $9.8 billion by 2028." 
    ],
    categories: ["E-commerce", "Multi Vendor"],
    capabilities: ["SAAS", "Payment Gateway", "Real-Time Tracking", "Mobile App"],
    image: "/assets/project/brahmaputra-1.png",
    imageAlt: "Brahmaputra Mart interface preview",
  },
  {
    slug: "repairsuite",
    title: "Repair Suite",
    lead: "Run your entire repair business from one place.",
    body: [
      "Tickets, inventory, invoicing, employee management and multi-branch operations — RepairSuite brings every part of your repair shop together so you ship faster and get paid sooner.",
      "Custom charting components, saved views and alerting connect the product to the data warehouse, automated end to end. A lightweight admin panel lets the team manage tenants and plans without engineering tickets.",
      "Launched with 8,000+ active workspaces and scaled in anticipation of 10× growth.",
    ],
    categories: ["Multi-branch ready", "SaaS"], 
    capabilities: ["Real-time analytics", "Employee management", "Design System"],
    image: "/assets/project/project-img-01.webp",
    imageAlt: "RepairSuite interface preview",

  },
  {
    slug: "kadambari-exclusive",
    title: "Kadambari Exclusive",
    lead: "Wear a story, not just a garment.",
    body: [
      "Hand-painted saris, kurtis, and artisan pieces — each one drawn from Bengal's birds, flowers, and folk motifs. Kadambari Exclusive brings the full collection under one roof so you find your drape faster and feel the craft sooner.",
      "Small-batch production, nature-derived pigments, and a curated edit across women's wear, menswear, and home décor. A lightweight storefront lets the team launch collections, manage inventory, and serve multi-city delivery without engineering tickets.",
      "Launched with 62,000+ community followers and scaled in anticipation of 10× growth across South Asia.",
    ],
    categories: ["E-commerce","Fashion", "Artisan"],
    capabilities: ["Product UI/UX", "Product Eng", "Design System", "Landing Page"],
    image: "/assets/project/kadambari-2.png",
    imageAlt: "Kadambari Exclusive interface preview",
  },  
  {
    slug: "claud-hosting",
    title: "Technet Cloud",
    lead: "Host your ideas. Build. Deploy. Manage together.",
    body: [
      "Deploy websites, web apps, containers, and AI tools from one platform. Manage your servers, security, and backups in one place.",
      "What do you want to host? Pick what you’re building. Bring your sites, applications, and workflows into one hosting environment.",
      "Choose how you want to host, A managed server for your next project, or a conversation about your existing infrastructure.",
    ],
    categories: ["Hosting", "Cloud", "On-Click Deploy "],
    capabilities: ["Product UI/UX", "Product Eng", "Accessibility"],
    image: "/assets/project/project-img-02.webp",
    imageAlt: "Technetcloud interface preview",
  },
];
