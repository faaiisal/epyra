import Image from "next/image";
import Link from "next/link";
import type { Project } from "@/data/projects";
import { cn } from "@/lib/utils";
import { ArrowIcon } from "./ArrowIcon";
import { Badge } from "./badge";
import { Card, CardContent } from "./Card";

/**
 * Editorial spotlight card: alternating image/text layout on a dark
 * surface. Whole card links to the case study; image zooms on hover.
 */
export function ProjectCard({
  project,
  reverse = false,
  priority = false,
}: {
  project: Project;
  reverse?: boolean;
  priority?: boolean;
}) {
  return (
    <Link
      href={`/work/${project.slug}`}
      data-cursor="View"
      aria-label={`View the ${project.title} case study`}
      className="group block rounded-[38px] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring"
    >
      <Card
        className={cn(
          "bg-dark-surface text-dark-foreground gap-[32px] overflow-hidden rounded-[38px] border-0 py-[18px] pr-[24px] pl-[18px] shadow-none",
          "flex-col md:flex-row md:items-stretch",
          reverse && "md:flex-row-reverse md:pr-[18px] md:pl-[24px]",
        )}
      >
        {/* Image — black & white treatment with a subtle dark gradient overlay */}
        <div className="relative aspect-[497/399] w-full shrink-0 overflow-hidden rounded-[20px] bg-dark md:aspect-auto md:min-h-[399px] md:w-[49.7%] md:self-stretch">
          <div className="absolute inset-0 transition-transform duration-500 ease-power3-in-out group-hover:scale-[1.02] motion-reduce:transform-none">
            <Image
              src={project.image}
              alt={project.imageAlt}
              fill
              priority={priority}
              sizes="(max-width: 768px) 100vw, 50vw"
              className="object-cover object-top grayscale"
            />
          </div>
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/30 via-black/5 to-transparent"
          />
        </div>

        {/* Text */}
        <CardContent className="flex flex-1 flex-col gap-[12px] px-0 md:min-h-[399px] md:justify-between md:py-[16px]">
          <div className="flex flex-col gap-[24px]">
            <h3 className="text-h3 text-dark-foreground">{project.title}</h3>
            <div className="text-dark-muted flex flex-col gap-[22px] text-[15px] leading-[1.55]">
              <p>{project.lead}</p>
              {project.body.map((paragraph) => (
                <p key={paragraph.slice(0, 24)}>{paragraph}</p>
              ))}
            </div>
            <ul
              aria-label={`${project.title} tags`}
              className="flex flex-wrap items-center gap-x-[4.5px] gap-y-[8px]"
            >
              {project.categories.map((tag) => (
                <li key={tag}>
                  <Badge variant="muted">{tag}</Badge>
                </li>
              ))}
              {project.capabilities.map((tag) => (
                <li key={tag}>
                  <Badge variant="solid">{tag}</Badge>
                </li>
              ))}
            </ul>
          </div>

          <span className="bg-dark text-dark-foreground mt-[8px] inline-flex w-full items-center justify-center gap-[8px] rounded-full px-[24px] py-[15px] text-[14px] leading-[18px] font-bold tracking-[-0.008em] transition-colors duration-300 ease-power3-in-out group-hover:bg-black md:mt-0">
            See case study
            <ArrowIcon className="size-[14px] transition-transform duration-300 ease-power3-in-out group-hover:translate-x-[3px]" />
          </span>
        </CardContent>
      </Card>
    </Link>
  );
}
