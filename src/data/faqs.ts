export interface Faq {
  id: string;
  question: string;
  answer: string;
}

export const FAQS_INTRO = { title: "FAQs" } as const;

export const FAQS: Faq[] = [
  {
    id: "why-logic-unite",
    question: "Why Logic Unite?",
    answer:
      "Most agencies hand you off to juniors, or split design and engineering across different vendors. We keep one senior, multidisciplinary team on your product from first sketch to production — so nothing gets lost in translation and you never coordinate between separate suppliers.",
  },
  {
    id: "who",
    question: "Who will we work with?",
    answer:
      "A small, dedicated senior team with a single point of contact. No outsourcing and no rotations mid-project: you'll always know who is on your build, what they're working on, and why.",
  },
  {
    id: "how",
    question: "How do we work together?",
    answer:
      "Async by default through Slack, Figma and shared documents, with short feedback loops and same-day replies. Calls with your project lead are always available when a conversation beats a thread.",
  },
  {
    id: "fullstack",
    question: "Do you offer full-stack engineering?",
    answer:
      "Yes. Once designs are approved, our senior engineers implement them one-to-one — clean APIs, considered edge cases and code your future team will enjoy inheriting. One team, one handoff, zero drift between design and build.",
  },
  {
    id: "priorities",
    question: "What if priorities change?",
    answer:
      "Then we adapt. Scope shifts are normal in product work, and we'll flag the trade-offs clearly — what moves, what it costs, and what we recommend — so momentum never stalls and nothing surprises you later.",
  },
  {
    id: "your-team",
    question: "Can you work with our team?",
    answer:
      "Absolutely. We regularly embed alongside in-house designers and engineers, slot into existing rituals and tooling, and hand over cleanly when the work is done.",
  },
  {
    id: "ownership",
    question: "Who owns the work?",
    answer:
      "You do. Once invoices are settled, everything — designs, code, brand assets — is yours, with no lock-in and no licensing surprises. We're happy to sign an NDA and work inside your tools from day one.",
  },
];
