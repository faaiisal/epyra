import type { Service } from "@/data/services";
import { cn } from "@/lib/utils";
import { ServiceIllustration } from "./ServiceIllustration";
import { Tag } from "./Tag";

/**
 * Dark service card: title, overflowing line-art illustration,
 * body copy and uppercase tool chips.
 */
export function ServiceCard({ service }: { service: Service }) {
  return (
    <article
      className={cn(
        "group bg-dark-surface hover:bg-dark-hover flex h-full flex-col gap-[24px] overflow-hidden rounded-card px-[24px] py-[18px]",
        "transition-colors duration-300 ease-power3-in-out",
      )}
    >
      <h3 className="text-h3 text-dark-foreground">{service.title}</h3>

      <div
        aria-hidden="true"
        className={cn(
          "relative w-full",
          service.span === 2 ? "aspect-[344/145]" : "aspect-[344/125] sm:aspect-[549/130]",
        )}
      >
        <div className="text-dark-foreground/70 absolute -inset-x-[12%] inset-y-0 transition-transform duration-500 ease-power3-in-out group-hover:scale-[1.03]">
          <ServiceIllustration variant={service.illustration} />
        </div>
      </div>

      <div className="flex flex-col gap-[24px]">
        <p className="text-dark-muted text-[14px] leading-[1.5]">{service.description}</p>
        <ul aria-label={`${service.title} capabilities`} className="flex flex-wrap items-center gap-x-[4.5px] gap-y-[8px]">
          {service.tags.map((tag) => (
            <li key={tag}>
              <Tag variant="chip">{tag}</Tag>
            </li>
          ))}
        </ul>
      </div>
    </article>
  );
}
