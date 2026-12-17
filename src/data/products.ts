export type ProductStatus = "live" | "upcoming";

export interface Product {
  slug: string;
  title: string;
  description: string;
  body: string[];
  tags: string[];
  /** Live external URL (opened from the detail page). */
  url: string;
  image: string;
  imageAlt: string;
  status: ProductStatus;
}

export const PRODUCTS_INTRO = {
  title: "Our Latest Products",
  description:
    "Live products we've designed, built and shipped — used by real teams every day.",
} as const;

export const PRODUCTS: Product[] = [
  {
    slug: "cardmaker",
    title: "CardMaker",
    description: "ID card maker for schools, offices and events.",
    body: [
      "CardMaker helps teams design and print professional ID cards without graphic-design software. Templates, holder layouts and batch dataimport keep issuance fast — from a single card to a whole institution.",
      "Built for everyday operations: quick onboarding, clean exports and a workflow that non-technical staff can run confidently.",
    ],
    tags: ["Web app", "Utility"],
    url: "https://cardmakerbd.com/",
    image: "/assets/product/product-img-01.webp",
    imageAlt: "CardMaker interface preview",
    status: "live",
  },
  {
    slug: "eduhub",
    title: "Eduhub",
    description: "The complete operating system for Bangladeshi schools.",
    body: [
      "Eduhub brings admissions, attendance, results and communication into one system designed for how Bangladeshi schools actually work.",
      "Roles for administrators, teachers, students and guardians keep everyone aligned — with the reports and records institutions need, ready when they need them.",
    ],
    tags: ["EdTech", "SaaS"],
    url: "https://eduhubos.com",
    image: "/assets/product/product-img-02.webp",
    imageAlt: "Eduhub interface preview",
    status: "live",
  },
];

export const UPCOMING_PRODUCTS_NOTE = {
  title: "More products are in the pipeline",
  description: "We're building what comes next. Get in touch to hear about it first.",
  ctaLabel: "Get updates",
  ctaHref: "/#contact",
} as const;
