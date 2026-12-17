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
  {
    slug: "vision-labs",
    title: "Reignite Labs",
    lead: "Your Vision Engineered to Perfection",
    body: [
      "Reignite Labs transforms ideas into scalable software solutions, specializing in cutting-edge technologies across a broad spectrum of industries.",
      "Bank integrations stream balances in near real time; approval chains and document vaults keep every action traceable.",
      "Now processes over $500M in annual volume for mid-market finance teams.",
    ],
    categories: ["Reignite Labs", "B2B"],
    capabilities: ["Product UI/UX", "Product Eng", "Motion", "Landing Page"],
    image: "/assets/project/project-img-03.webp",
    imageAlt: "Reignite Labs interface preview",
  },
  {
    slug: "studio-forma",
    title: "Studio Space",
    lead: "Industrial Lofts Built for Creative Production.",
    body: [
      "North-facing windows, 18ft clear height, and STC 55+ isolation for flawless production.",
      "Curated soundstages, cycloramas, and daylight lofts verified for electrical Camlock specs and acoustics.",
      "How Booking Works From discovery to call sheet in four deliberate steps.",
    ],
    categories: ["Creative", "B2C"],
    capabilities: ["Branding", "Landing Page", "Motion"],
    image: "/assets/project/project-img-04.webp",
    imageAlt: "Studio Space interface preview",
  },
];
