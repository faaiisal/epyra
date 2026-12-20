export type ServiceIllustrationKey =
  | "branding"
  | "product"
  | "engineering"
  | "landing"
  | "websites";

export interface Service {
  id: string;
  title: string;
  description: string;
  tags: string[];
  illustration: ServiceIllustrationKey;
  /** Grid span at xl within the 6-column bento. */
  span: 2 | 3;
}

export const SERVICES_INTRO = {
  title: "Services",
  description:
    "Websites, product design and branding for teams where quality is non-negotiable.",
} as const;

export const SERVICES: Service[] = [
  {
    id: "branding",
    title: "Branding",
    description:
      "Complete brand identities built from the ground up — logo, color systems, typography and a visual language that stays consistent across every touchpoint, delivered through a clean brand portal your whole team can open instantly.",
    tags: ["Figma", "Illustrator", "Logo", "Brand portal", "Typography", "Pitch decks", "Color systems"],
    illustration: "branding",
    span: 2,
  },
  {
    id: "product-uiux",
    title: "Product UI/UX",
    description:
      "Poor UX loses users before they start. We cover research, flows and pixel-perfect Figma — simple for users to learn and straightforward for engineers to build, on web, mobile and desktop.",
    tags: ["Figma", "Web apps", "Mobile apps", "Design systems", "Desktop apps", "Dashboards"],
    illustration: "product",
    span: 2,
  },
  {
    id: "engineering",
    title: "Full-stack product engineering",
    description:
      "From approved designs to production. Pixel-perfect implementation, clean backend integration and code written by senior engineers — no shortcuts, just obsessive attention to detail.",
    tags: ["Laravel", "Next.js", "React.js", "Nest.js", "Flutter", "Electron.js", "Redis", "MySQL" ,"PostgreSQL"],
    illustration: "engineering",
    span: 2,
  },
  {
    id: "landing-pages",
    title: "Landing pages",
    description:
      "High-converting landing pages with custom visuals, motion and interaction, built for SaaS and tech products — pages that stop the scroll and turn traffic into signups and booked demos.",
    tags: ["Figma", "Framer", "Webflow", "Next.js", "Sanity", "Rive", "After Effects", "Lottie", "Marketing pages", "Waitlist pages", "Product pages", "SaaS websites"],
    illustration: "landing",
    span: 3,
  },
  {
    id: "full-websites",
    title: "Full websites",
    description:
      "Custom websites in Framer, Webflow or Next.js — whichever fits the product. Every animation, visual and line of code built from scratch for your brand. No templates, no shortcuts.",
    tags: ["Figma", "Framer", "Webflow", "Next.js", "Sanity", "After Effects", "Lottie", "Marketing websites", "CMS websites", "Ecommerce websites", "REST API"],
    illustration: "websites",
    span: 3,
  },
];
