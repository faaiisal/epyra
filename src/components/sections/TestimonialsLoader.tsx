"use client";

import dynamic from "next/dynamic";
import { TestimonialsFallback } from "./Testimonials";

/**
 * Client-only mount for the Swiper carousel: its internal clock read must
 * not run during SSR prerender. The static fallback shows first.
 */
const Testimonials = dynamic(() => import("./Testimonials").then((m) => m.Testimonials), {
  ssr: false,
  loading: () => <TestimonialsFallback />,
});

export { Testimonials };
