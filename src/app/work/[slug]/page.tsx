import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PROJECTS } from "@/data/projects";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { ArrowIcon } from "@/components/ui/ArrowIcon";

/** Minimal case-study stub so spotlight links resolve. Full pages later. */
export function generateStaticParams() {
  return PROJECTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = PROJECTS.find((p) => p.slug === slug);
  return {
    title: project ? `${project.title} — Logic Unite` : "Case study — Logic Unite",
    description: project?.lead,
  };
}

export default async function CaseStudyPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = PROJECTS.find((p) => p.slug === slug);
  if (!project) notFound();

  return (
    <main className="flex flex-1 flex-col">
      <Container width="cta" className="flex flex-col items-start gap-[28px] pt-section-page pb-section-md">
        <Link
          href="/#work"
          className="text-muted-foreground hover:text-foreground inline-flex items-center gap-[8px] text-[13px] leading-[18px] font-bold transition-colors duration-300"
        >
          <ArrowIcon direction="diagonal" className="size-[13px] -rotate-90" />
          All projects
        </Link>
        <h1 className="text-h1">{project.title}</h1>
        <p className="text-lead text-muted-foreground max-w-[34ch]">{project.lead}</p>
        <div className="relative aspect-[16/9] w-full overflow-hidden rounded-[20px] bg-muted">
          <Image
            src={project.image}
            alt={project.imageAlt}
            fill
            priority
            sizes="(max-width: 1024px) 100vw, 1078px"
            className="object-cover object-top grayscale"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/25 via-black/5 to-transparent"
          />
        </div>
        <div className="flex flex-col gap-[20px]">
          {project.body.map((paragraph) => (
            <p key={paragraph.slice(0, 24)} className="text-muted-foreground max-w-[62ch] text-[16px] leading-[1.6]">
              {paragraph}
            </p>
          ))}
        </div>
        <ul aria-label={`${project.title} capabilities`} className="flex flex-wrap gap-[8px]">
          {[...project.categories, ...project.capabilities].map((tag) => (
            <li
              key={tag}
              className="bg-muted text-foreground inline-flex items-center rounded-full px-[12px] py-[6px] text-[12px] leading-[16px] font-semibold"
            >
              {tag}
            </li>
          ))}
        </ul>
        <Button href="/#contact" variant="brand" size="md" arrow>
          Start a project
        </Button>
      </Container>
    </main>
  );
}
