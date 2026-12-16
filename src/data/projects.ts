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
  /** Abstract mock variant key. */
  mock: "analytics" | "health" | "fintech" | "studio";
}

export const PROJECTS_INTRO = {
  title: "Project Spotlights",
  description: "A closer look at some of the projects we've shipped and the thinking behind them.",
} as const;

export const PROJECTS: Project[] = [
  {
    slug: "northwind-analytics",
    title: "Northwind Analytics",
    lead: "A real-time analytics platform, designed and built from scratch in ten weeks.",
    body: [
      "Onboarding, live dashboards and role-based workspaces for product teams — designed around one idea: answers in seconds, not exports.",
      "Custom charting components, saved views and alerting connect the product to the data warehouse, automated end to end. A lightweight admin panel lets the team manage tenants and plans without engineering tickets.",
      "Launched with 8,000+ active workspaces and scaled in anticipation of 10× growth.",
    ],
    categories: ["B2B", "SaaS"],
    capabilities: ["Product UI/UX", "Product Eng", "Design System"],
    mock: "analytics",
  },
  {
    slug: "atlas-health",
    title: "Atlas Health",
    lead: "A patient companion app, designed and validated with clinicians in eight weeks.",
    body: [
      "Booking, reminders and record access for everyday care — flows tested with real patients, built to WCAG AA from the first wireframe.",
      "Warm visual language, large touch targets and offline-first sync make the app usable on the busiest ward round or the quietest kitchen table.",
      "Adopted by 40+ clinics in its first year, with satisfaction scores above 4.8 out of 5.",
    ],
    categories: ["Healthcare", "B2C"],
    capabilities: ["Product UI/UX", "Product Eng", "Accessibility"],
    mock: "health",
  },
  {
    slug: "ledgerline",
    title: "Ledgerline",
    lead: "A treasury dashboard for finance teams, designed and shipped in twelve weeks.",
    body: [
      "Cash positions, approvals and audit trails in one calm view — dense data, presented so a CFO can find the number in under ten seconds.",
      "Bank integrations stream balances in near real time; approval chains and document vaults keep every action traceable.",
      "Now processes over $500M in annual volume for mid-market finance teams.",
    ],
    categories: ["Fintech", "B2B"],
    capabilities: ["Product UI/UX", "Product Eng", "Motion", "Landing Page"],
    mock: "fintech",
  },
  {
    slug: "studio-forma",
    title: "Studio Forma",
    lead: "A portfolio and booking site for an architecture studio, designed in five weeks.",
    body: [
      "Project galleries, journal entries and a consultation flow — an editorial layout that lets the work carry the page.",
      "Custom page transitions and scroll choreography keep the reading experience fluid without slowing the content down.",
      "Enquiries doubled within a quarter of launch, almost entirely from organic search.",
    ],
    categories: ["Creative", "B2C"],
    capabilities: ["Branding", "Landing Page", "Motion"],
    mock: "studio",
  },
];
