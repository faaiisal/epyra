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
      "Logic Unite shipped our analytics platform in a single quarter. The dashboards feel effortless, and our customers keep telling us the product finally makes sense.",
    highlight: "finally makes sense",
    name: "Sarah Lindqvist",
    role: "VP Product",
    company: "Northwind Analytics",
    photo: "/images/testimonials/sarah-lindqvist.jpg",
    photoAlt: "Portrait of Sarah Lindqvist",
  },
  {
    id: "handmadesushi",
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
    id: "rewardlybd",
    quote:
      "Working with Logic Unite to build the Rewardly BD application was a great experience from start to finish. They took our vision for a modern customer loyalty and rewards platform in Bangladesh and turned it into a fast, intuitive web app. Both merchants and everyday users can navigate the platform effortlessly—earning, tracking, and redeeming rewards without friction. Their technical execution, clean UI, and responsiveness to our feedback made the entire launch smooth and reliable.",
    highlight: "made the entire launch smooth and reliable",
    name: "Md. Shoykat",
    role: "CEO",
    company: "Wunderkind Company",
    photo: "/images/testimonials/rewardly-bd.png",
    photoAlt: "Portrait of Rewardly BD",
  },
  {
    id: "kadambari.jpg",
    quote:
      "As Kadambari Exclusive grew into a go-to fashion brand for Bangladeshi women around the world, we needed an e-commerce platform that could showcase our collections beautifully while handling heavy traffic during peak seasons like Eid. The team built kadambariexclusive.com with an elegant, mobile-first design that lets our saris and outfits shine, alongside a seamless checkout and order management system for both local Dhaka deliveries and international shoppers. Since launching, managing high order volumes has become effortless, and our global customers love how smooth the shopping experience is.",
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
      "Managing hundreds of students across different batches at Udvob Academic Care in Feni used to involve a lot of manual paperwork—especially when tracking daily attendance and keeping guardians informed. This team built a complete coaching management system along with a dedicated Android mobile app that modernized our entire workflow. Now, taking attendance takes seconds, parents get real-time updates on their children's presence, and our administrative staff can manage batches and student records effortlessly. It has brought transparency, speed, and trust to our institution.",
    highlight: "It has brought transparency, speed, and trust to our institution",
    name: "S M Razu",
    role: "Director",
    company: "Udvob Academic Care",
    photo: "/images/testimonials/udvob.png",
    photoAlt: "Portrait of Udvob Academic Care",
  },
  {
    id: "onebrand",
    quote:
      "The job portal they built for OneBrand streamlined our entire hiring pipeline. Candidate filtering, payment verification, interview stages, and real-time status tracking for applicants all work effortlessly. A rock-solid solution that saved our HR team massive amounts of manual work.",
    highlight: "saved our HR team massive amounts of manual work",
    name: "Robiul Mirza",
    role: "Managing Director",
    company: "OneBrand",
    photo: "/images/testimonials/OneBrand.png",
    photoAlt: "Portrait of One Brand",
  },
];
