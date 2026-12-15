export interface Testimonial {
  id: string;
  quote: string;
  /** Substring rendered bold inside the quote. */
  highlight?: string;
  name: string;
  role: string;
  company: string;
  initials: string;
}

export const TESTIMONIALS_INTRO = { title: "Testimonials" } as const;

export const TESTIMONIALS: Testimonial[] = [
  {
    id: "northwind",
    quote:
      "Epyra shipped our analytics platform in a single quarter. The dashboards feel effortless, and our customers keep telling us the product finally makes sense.",
    highlight: "finally makes sense",
    name: "Sarah Lindqvist",
    role: "VP Product",
    company: "Northwind Analytics",
    initials: "SL",
  },
  {
    id: "atlas",
    quote:
      "Working with Epyra changed how our clinics roll out software. Accessible by default, fast in review cycles, and the app patients actually open every day.",
    highlight: "the app patients actually open every day",
    name: "Daniel Okafor",
    role: "Head of Digital",
    company: "Atlas Health",
    initials: "DO",
  },
  {
    id: "ledgerline",
    quote:
      "Our finance team lives in Ledgerline now. Dense treasury data, presented calmly — I find any number in seconds, and audits practically run themselves.",
    highlight: "audits practically run themselves",
    name: "Priya Raman",
    role: "CFO",
    company: "Ledgerline",
    initials: "PR",
  },
  {
    id: "forma",
    quote:
      "The new site lets our work speak first. Enquiries doubled within a quarter, and clients mention the site unprompted — the highest compliment we get.",
    highlight: "the highest compliment we get",
    name: "Marco Steiner",
    role: "Founder",
    company: "Studio Forma",
    initials: "MS",
  },
  {
    id: "helix",
    quote:
      "Senior people, no hand-offs, no surprises. Epyra slots into our rituals and ships at a pace our internal roadmap hadn't seen in years.",
    highlight: "no hand-offs, no surprises",
    name: "Elena Petrova",
    role: "CTO",
    company: "Helix Labs",
    initials: "EP",
  },
  {
    id: "brightcart",
    quote:
      "Conversion is up across every funnel we touched together. The landing pages Epyra built consistently outperform anything we had before.",
    highlight: "outperform anything we had before",
    name: "James Whitaker",
    role: "Growth Lead",
    company: "BrightCart",
    initials: "JW",
  },
];
