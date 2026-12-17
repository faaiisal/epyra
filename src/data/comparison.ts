export interface ComparisonRow {
  label: string;
  /** [Logic Unite, In-house hire, Freelancers] */
  cells: [string, string, string];
}

export const COMPARISON_INTRO = {
  title: "How we compare",
} as const;

export const COMPARISON_COLUMNS = ["In-house hire", "Freelancers"] as const;

export const COMPARISON_ROWS: ComparisonRow[] = [
  {
    label: "Investment",
    cells: [
      "Engagements from $10,000 — one partner, no overhead",
      "$150K+ a year in salary, benefits and equipment",
      "Lower rates, but rework quietly adds up",
    ],
  },
  {
    label: "Time to start",
    cells: [
      "Kickoff within days",
      "Months to hire and onboard",
      "Weeks to find the right person",
    ],
  },
  {
    label: "Talent quality",
    cells: [
      "Senior specialists across design, engineering and motion",
      "Bounded by one person's skill set",
      "Quality varies widely",
    ],
  },
  {
    label: "Scalability",
    cells: [
      "Designers, developers and motion specialists on demand",
      "Every new skill means a new hire",
      "One skill per person",
    ],
  },
  {
    label: "Speed to delivery",
    cells: [
      "The full team works in parallel",
      "One task at a time",
      "Fitted around other clients",
    ],
  },
  {
    label: "Collaboration",
    cells: [
      "Direct line to your lead designer and a hands-on project manager",
      "You manage them day to day",
      "You manage every freelancer",
    ],
  },
  {
    label: "Transparency",
    cells: [
      "Fast feedback loops, shared boards, no surprises",
      "Depends on the person",
      "Updates when they're free",
    ],
  },
  {
    label: "Risk level",
    cells: [
      "Start with a trial week — no long-term lock-in",
      "A difficult hire to reverse",
      "Quality is a gamble",
    ],
  },
];
