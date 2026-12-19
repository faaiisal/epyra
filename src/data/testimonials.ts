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
    id: "brahmaputra",
    quote:
      "Launching both a direct-to-consumer superstore and a multi-vendor marketplace simultaneously is no small feat, yet Logic Unite handled every detail of Brahmaputra Mart with precision. They structured our inventory management, vendor portals, and checkout flows so customers get a fast, frictionless experience on mobile and desktop.",
    highlight: "handled every detail of Brahmaputra Mart with precision",
    name: "Md. Mamun",
    role: "CTO",
    company: "Brahmaputra Group",
    photo: "/images/testimonials/brpmart_bk.jpg",
    photoAlt: "Portrait of Sarah Lindqvist",
  },
  {
    id: "handmadesushi",
    quote:
      "They transformed how we handle online orders for our restaurant in Spain. Having our own direct pickup and delivery system—plus a smooth backend to manage kitchen flow—has saved us third-party commission fees and made busy dinner rushes much easier to manage.",
    highlight: "saved us third-party commission fees and made busy dinner rushes much easier to manage",
    name: "Mr. Karibul",
    role: "Co-owner of Handmade Sushi",
    company: "Handmade Sushi",
    // photo: "/images/testimonials/handmade.png",
    photo: "/images/testimonials/handmade_square.png",
    photoAlt: "Portrait of Handmade Sushi",
  },
  {
    id: "rewardlybd",
    quote:
      "Working with Logic Unite to build the Rewardly BD application was a great experience from start to finish. They took our vision for a modern customer loyalty and rewards platform in Bangladesh and turned it into a fast, intuitive web app.",
    highlight: "turned it into a fast, intuitive web app",
    name: "Md. Shoykat",
    role: "CEO",
    company: "Wunderkind Company",
    photo: "/images/testimonials/rewardly-bd-1.png",
    photoAlt: "Portrait of Rewardly BD",
  },
  {
    id: "kadambari",
    quote:
      "The team built kadambariexclusive with an elegant, mobile-first design that lets our saris and outfits shine, alongside a seamless checkout and order management system for both local Dhaka deliveries and international shoppers. Since launching, managing high order volumes has become effortless.",
    highlight: "managing high order volumes has become effortless",
    name: "Mr. Anowar",
    role: "Founder",
    company: "Kadambari Exclusive",
    photo: "/images/testimonials/kadambari.jpg",
    photoAlt: "Portrait of Kadambari Exclusive",
  },
  {
    id: "udvobacademic",
    quote:
      "This team built a complete coaching management system along with a dedicated Android mobile app that modernized our entire workflow. Now, taking attendance takes seconds, parents get real-time updates on their children's presence, and our administrative staff can manage batches and student records effortlessly. It has brought transparency, speed, and trust to our institution.",
    highlight: "It has brought transparency, speed, and trust to our institution",
    name: "Md. Bablu",
    role: "Director",
    company: "Udvob Academic Care",
    photo: "/images/testimonials/udvob-1.png",
    photoAlt: "Portrait of Udvob Academic Care",
  },
  {
    id: "onebrand",
    quote:
      "The job portal they built for OneBrand streamlined our entire hiring pipeline. Candidate filtering, payment verification, interview stages, and real-time status tracking for applicants all work effortlessly. A rock-solid solution that saved our HR team massive amounts of manual work.",
    highlight: "saved our HR team massive amounts of manual work",
    name: "Robiul Mirza",
    role: "Managing Director",
    company: "One Brand",
    photo: "/images/testimonials/OneBrand.png",
    photoAlt: "Portrait of One Brand",
  },
];
