import { Hero } from "@/components/sections/Hero";
import { Services } from "@/components/sections/Services";
import { Statistics } from "@/components/sections/Statistics";
import { Projects } from "@/components/sections/Projects";
import { Comparison } from "@/components/sections/Comparison";
import { Testimonials } from "@/components/sections/TestimonialsLoader";
import { Team } from "@/components/sections/Team";
import { FAQ } from "@/components/sections/FAQ";
import { Contact } from "@/components/sections/Contact";

export default function Home() {
  return (
    <main className="flex flex-1 flex-col">
      <Hero />
      <Services />
      <Statistics />
      <Projects />
      <Comparison />
      <Testimonials />
      <Team />
      <FAQ />
      <Contact />
    </main>
  );
}
