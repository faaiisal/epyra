export interface Testimonial {
  id: string;
  quote: string;
  /** Substring rendered bold inside the quote. */
  highlight?: string;
  name: string;
  role: string;
  company: string;
  /** Self-hosted portrait (Unsplash placeholder — replace with client photos). */
  photo: string;
  photoAlt: string;
}

export const TESTIMONIALS_INTRO = { title: "Testimonials" } as const;

export const TESTIMONIALS: Testimonial[] = [
  {
    id: "northwind",
    quote:
      "Logic Unite shipped our analytics platform in a single quarter. The dashboards feel effortless, and our customers keep telling us the product finally makes sense.",
    highlight: "finally makes sense",
    name: "Sarah Lindqvist",
    role: "VP Product",
    company: "Northwind Analytics",
    photo: "/images/testimonials/sarah-lindqvist.jpg",
    photoAlt: "Portrait of Sarah Lindqvist",
  },
  {
    id: "atlas",
    quote:
      "Working with Logic Unite changed how our clinics roll out software. Accessible by default, fast in review cycles, and the app patients actually open every day.",
    highlight: "the app patients actually open every day",
    name: "Daniel Okafor",
    role: "Head of Digital",
    company: "Atlas Health",
    photo: "/images/testimonials/daniel-okafor.jpg",
    photoAlt: "Portrait of Daniel Okafor",
  },
  {
    id: "ledgerline",
    quote:
      "Our finance team lives in Ledgerline now. Dense treasury data, presented calmly — I find any number in seconds, and audits practically run themselves.",
    highlight: "audits practically run themselves",
    name: "Priya Raman",
    role: "CFO",
    company: "Ledgerline",
    photo: "/images/testimonials/priya-raman.jpg",
    photoAlt: "Portrait of Priya Raman",
  },
  {
    id: "forma",
    quote:
      "The new site lets our work speak first. Enquiries doubled within a quarter, and clients mention the site unprompted — the highest compliment we get.",
    highlight: "the highest compliment we get",
    name: "Marco Steiner",
    role: "Founder",
    company: "Studio Forma",
    photo: "/images/testimonials/marco-steiner.jpg",
    photoAlt: "Portrait of Marco Steiner",
  },
  {
    id: "helix",
    quote:
      "Senior people, no hand-offs, no surprises. Logic Unite slots into our rituals and ships at a pace our internal roadmap hadn't seen in years.",
    highlight: "no hand-offs, no surprises",
    name: "Elena Petrova",
    role: "CTO",
    company: "Helix Labs",
    photo: "/images/testimonials/elena-petrova.jpg",
    photoAlt: "Portrait of Elena Petrova",
  },
  {
    id: "brightcart",
    quote:
      "Conversion is up across every funnel we touched together. The landing pages Logic Unite built consistently outperform anything we had before.",
    highlight: "outperform anything we had before",
    name: "James Whitaker",
    role: "Growth Lead",
    company: "BrightCart",
    photo: "/images/testimonials/james-whitaker.jpg",
    photoAlt: "Portrait of James Whitaker",
  },
];
