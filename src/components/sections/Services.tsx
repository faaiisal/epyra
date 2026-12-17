import { SERVICES, SERVICES_INTRO } from "@/data/services";
import { Panel } from "@/components/ui/Panel";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ServiceCard } from "@/components/ui/ServiceCard";
import { cn } from "@/lib/utils";

/**
 * Services — dark inset panel with a 6-column bento grid
 * (3 cards × 2 at xl, then 2 cards × 3), gentle reference-style reveals.
 */
export function Services() {
  return (
    <section id="services" aria-labelledby="services-heading" className="relative z-0 scroll-mt-header">
      <Panel tone="dark" headerTheme className="px-global py-section-md lg:px-[90px]">
        <div className="flex flex-col items-center gap-[32px] md:gap-[42px]">
          <Reveal>
            <SectionHeading
              tone="dark"
              title={<span id="services-heading">{SERVICES_INTRO.title}</span>}
              description={SERVICES_INTRO.description}
            />
          </Reveal>

          <div className="mx-auto grid w-full max-w-[500px] grid-cols-1 gap-[18px] md:max-w-[1224px] md:grid-cols-2 md:gap-[24px] xl:grid-cols-6">
            {SERVICES.map((service, i) => (
              <Reveal
                key={service.id}
                delay={i * 0.07}
                className={cn(
                  "h-full",
                  service.span === 2 ? "xl:col-span-2" : "xl:col-span-3",
                )}
              >
                <ServiceCard service={service} />
              </Reveal>
            ))}
          </div>
        </div>
      </Panel>
    </section>
  );
}
