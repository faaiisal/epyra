import { STATS } from "@/data/stats";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { StatCounter } from "@/components/ui/StatCounter";

/**
 * Statistics band: four centered metrics (1 col → 2 cols → single row),
 * numbers count up on entry with the shared reveal rhythm.
 */
export function Statistics() {
  return (
    <section aria-label="Results in numbers" className="relative z-0">
      <Container width="none" className="py-section-md">
        <dl className="mx-auto grid w-full max-w-[950px] grid-cols-1 items-start justify-items-center gap-[42px] sm:gap-[16px] md:grid-cols-2 md:gap-[24px] xl:flex xl:gap-[24px]">
          {STATS.map((stat, i) => (
            <Reveal key={stat.id} delay={i * 0.1} className="w-full xl:flex-1">
              <div className="flex flex-col items-center gap-2 text-center sm:gap-[16px]">
                <dt className="order-2">
                  <span className="text-muted-foreground text-[14px] leading-[22px] font-medium">
                    {stat.label}
                  </span>
                </dt>
                <dd className="order-1 m-0">
                  <StatCounter stat={stat} />
                </dd>
              </div>
            </Reveal>
          ))}
        </dl>
      </Container>
    </section>
  );
}
