"use client";

import { useState } from "react";
import type { Swiper as SwiperType } from "swiper";
import { A11y, Keyboard } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import { TESTIMONIALS, TESTIMONIALS_INTRO, type Testimonial } from "@/data/testimonials";
import { Panel } from "@/components/ui/Panel";
import { Reveal } from "@/components/ui/Reveal";
import { ArrowIcon } from "@/components/ui/ArrowIcon";
import { TeamPortrait } from "@/components/ui/TeamPortrait";
import { cn } from "@/lib/utils";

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

/** Featured slide: square portrait left, bold-lead quote + author right. */
function TestimonialSlide({
  testimonial,
  seed,
}: {
  testimonial: Testimonial;
  seed: number;
}) {
  return (
    <figure className="flex flex-col items-center gap-[28px] text-center sm:flex-row sm:items-start sm:text-left md:gap-[40px]">
      <div
        aria-hidden="true"
        className="size-[180px] shrink-0 overflow-hidden md:size-[224px]"
      >
        <TeamPortrait seed={seed} className="h-full w-full" />
      </div>
      <div className="flex min-w-0 flex-col items-center gap-[20px] sm:items-start md:pt-[8px]">
        <blockquote className="text-muted-foreground max-w-[30ch] text-[20px] leading-[1.4] md:text-[26px]">
          <QuoteText testimonial={testimonial} />
        </blockquote>
        <figcaption>
          <span className="block text-[16px] leading-[22px] font-bold">{testimonial.name}</span>
          <span className="text-muted-foreground block text-[14px] leading-[20px] font-medium">
            {testimonial.company}
          </span>
        </figcaption>
      </div>
    </figure>
  );
}

/** Static first-slide fallback shown while the carousel streams in. */
export function TestimonialsFallback() {
  return (
    <Panel tone="light" inset={false} className="py-section-md overflow-hidden">
      <div className="px-global md:px-[60px] lg:px-[90px]">
        <div className="mx-auto flex w-full max-w-[880.5px] flex-col gap-[32px] md:gap-[42px]">
          <h2 className="text-left">{TESTIMONIALS_INTRO.title}</h2>
          <TestimonialSlide testimonial={TESTIMONIALS[0]} seed={0} />
        </div>
      </div>
    </Panel>
  );
}

/**
 * Testimonials — white square-cornered panel, heading left with square
 * prev/next arrows right, featured Swiper carousel (portrait + quote),
 * edge-faded, keyboard/drag enabled, streamed behind Suspense.
 */
export function Testimonials() {
  const [swiper, setSwiper] = useState<SwiperType | null>(null);
  const [isBeginning, setIsBeginning] = useState(true);
  const [isEnd, setIsEnd] = useState(false);

  const sync = (s: SwiperType) => {
    setIsBeginning(s.isBeginning);
    setIsEnd(s.isEnd);
  };

  const arrowButton =
    "inline-flex size-[44px] cursor-pointer items-center justify-center bg-background text-foreground transition-[opacity,background-color,color] duration-300 ease-power3-in-out hover:bg-foreground hover:text-background disabled:pointer-events-none disabled:opacity-35 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring";

  return (
    <section id="testimonials" aria-labelledby="testimonials-heading" className="relative z-0">
      <Panel tone="light" inset={false} className="py-section-md overflow-hidden">
        <div className="flex flex-col gap-[32px] md:gap-[48px]">
          <div className="px-global md:px-[60px] lg:px-[90px]">
            <Reveal className="mx-auto flex w-full max-w-[880.5px] items-center justify-between">
              <h2 id="testimonials-heading">{TESTIMONIALS_INTRO.title}</h2>
              <div className="flex items-center gap-[8px]">
                <button
                  type="button"
                  aria-label="Previous testimonial"
                  disabled={isBeginning}
                  onClick={() => swiper?.slidePrev()}
                  className={arrowButton}
                >
                  <ArrowIcon className="-scale-x-100" />
                </button>
                <button
                  type="button"
                  aria-label="Next testimonial"
                  disabled={isEnd}
                  onClick={() => swiper?.slideNext()}
                  className={arrowButton}
                >
                  <ArrowIcon />
                </button>
              </div>
            </Reveal>
          </div>

          <Reveal delay={0.1}>
            <div
              className={cn(
                "md:[mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]",
                "md:[-webkit-mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]",
              )}
            >
              <Swiper
                modules={[Keyboard, A11y]}
                keyboard={{ enabled: true, onlyInViewport: true }}
                a11y={{ enabled: true }}
                slidesPerView="auto"
                spaceBetween={24}
                speed={600}
                onSwiper={(s) => {
                  setSwiper(s);
                  sync(s);
                }}
                onSlideChange={sync}
                onResize={sync}
                className="w-full overflow-visible! [--swiper-wrapper-transition-timing-function:var(--ease-power3-in-out)]"
                aria-label="Client testimonials"
              >
                {TESTIMONIALS.map((testimonial, i) => (
                  <SwiperSlide
                    key={testimonial.id}
                    className="!h-auto !w-[calc(100%_-_2_*_var(--padding-global))] md:!w-[min(880.5px,100%_-_100px)] lg:!w-[min(880.5px,100%_-_180px)]"
                  >
                    <div className="px-[4px]">
                      <TestimonialSlide testimonial={testimonial} seed={i} />
                    </div>
                  </SwiperSlide>
                ))}
              </Swiper>
            </div>
          </Reveal>
        </div>
      </Panel>
    </section>
  );
}
