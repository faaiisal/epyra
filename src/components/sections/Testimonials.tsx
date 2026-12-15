import { TESTIMONIALS, TESTIMONIALS_INTRO, type Testimonial } from "@/data/testimonials";
import { Panel } from "@/components/ui/Panel";
import { Reveal } from "@/components/ui/Reveal";
import { Card, CardContent } from "@/components/ui/Card";

function QuoteText({ testimonial }: { testimonial: Testimonial }) {
  const { quote, highlight } = testimonial;
  if (!highlight || !quote.includes(highlight)) return <>{quote}</>;
  const [before, after] = quote.split(highlight);
  return (
    <>
      {before}
      <strong className="font-bold text-foreground">{highlight}</strong>
      {after}
    </>
  );
}

/** shadcn-style testimonial comment card: centered quote + author. */
function TestimonialCard({ testimonial }: { testimonial: Testimonial }) {
  return (
    <Card className="bg-background h-full rounded-[24px] border-0 p-[28px] text-center shadow-none md:p-[32px]">
      <CardContent className="flex h-full flex-col items-center gap-[20px] px-0">
        <div
          aria-hidden="true"
          className="bg-muted text-foreground flex size-[56px] shrink-0 items-center justify-center rounded-full text-[17px] font-bold tracking-tight select-none"
        >
          {testimonial.initials}
        </div>
        <blockquote className="text-foreground/85 max-w-[38ch] text-[16px] leading-[1.6]">
          <QuoteText testimonial={testimonial} />
        </blockquote>
        <div className="mt-auto flex flex-col items-center gap-[2px] pt-[4px]">
          <span className="text-[15px] leading-[20px] font-bold">{testimonial.name}</span>
          <span className="text-muted-foreground text-[13px] leading-[18px] font-medium">
            {testimonial.role}, {testimonial.company}
          </span>
        </div>
      </CardContent>
    </Card>
  );
}

/**
 * Testimonials — full-width white panel, centered heading and content,
 * shadcn-style comment cards in a responsive grid (2 cols desktop, 1 mobile).
 */
export function Testimonials() {
  return (
    <section id="testimonials" aria-labelledby="testimonials-heading" className="relative z-0">
      <Panel tone="light" inset={false} className="py-section-md overflow-hidden">
        <div className="px-global mx-auto flex w-full max-w-[1040px] flex-col items-center gap-[32px] md:gap-[42px]">
          <Reveal>
            <h2 id="testimonials-heading" className="text-center">
              {TESTIMONIALS_INTRO.title}
            </h2>
          </Reveal>

          <ul className="grid w-full grid-cols-1 gap-[20px] sm:grid-cols-2 md:gap-[24px]">
            {TESTIMONIALS.map((testimonial, i) => (
              <li key={testimonial.id} className="h-full">
                <Reveal delay={(i % 2) * 0.08} className="h-full">
                  <TestimonialCard testimonial={testimonial} />
                </Reveal>
              </li>
            ))}
          </ul>
        </div>
      </Panel>
    </section>
  );
}
