import { HERO } from "@/data/site";
import { Button } from "@/components/ui/Button";
import { IsoCube } from "@/components/ui/IsoCube";
import { MonoLabel } from "@/components/ui/MonoLabel";

/**
 * Editorial hero: left-aligned copy block, centered isometric cube,
 * right mono principle lines. Stacks vertically on mobile/tablet.
 */
export function Hero() {
  return (
    <section aria-labelledby="hero-heading" className="px-global">
      <div className="mx-auto grid w-full max-w-global grid-cols-1 items-center gap-[48px] pt-section-page pb-section-lg lg:grid-cols-12 lg:gap-[32px]">
        {/* Copy */}
        <div className="flex flex-col items-start gap-[28px] lg:col-span-5">
          <MonoLabel>{HERO.eyebrow}</MonoLabel>
          <h1
            id="hero-heading"
            className="text-hero max-w-[11ch] font-medium text-balance"
          >
            {HERO.title}
          </h1>
          <p className="text-body-lg max-w-[34ch] text-[#555555]">
            {HERO.description}
          </p>
          <div className="flex w-full flex-col gap-[12px] sm:w-auto sm:flex-row">
            <Button
              href={HERO.primaryCta.href}
              variant="primary"
              size="xl"
              className="w-full sm:w-auto"
            >
              {HERO.primaryCta.label}
            </Button>
            <Button
              href={HERO.secondaryCta.href}
              variant="secondary"
              size="xl"
              className="w-full sm:w-auto"
            >
              {HERO.secondaryCta.label}
            </Button>
          </div>
        </div>

        {/* Isometric cube */}
        <div className="flex justify-center lg:col-span-4">
          <IsoCube className="text-foreground w-full max-w-[300px] sm:max-w-[340px]" />
        </div>

        {/* Principles */}
        <ul className="flex flex-row flex-wrap gap-x-[28px] gap-y-[12px] lg:col-span-3 lg:flex-col lg:flex-nowrap lg:gap-[18px]">
          {HERO.principles.map((line) => (
            <li key={line}>
              <MonoLabel tone="default" className="text-[12px]">
                {line}
              </MonoLabel>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
