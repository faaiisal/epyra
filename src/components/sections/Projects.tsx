import { PROJECTS, PROJECTS_INTRO } from "@/data/projects";
import { Panel } from "@/components/ui/Panel";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ProjectCard } from "@/components/ui/ProjectCard";

/**
 * Project spotlights — dark panel, centered heading, alternating
 * editorial cards linked to case studies. Sits after Statistics.
 */
export function Projects() {
  return (
    <section id="work" aria-labelledby="projects-heading" className="relative z-0 scroll-mt-header">
      <Panel tone="dark" headerTheme className="px-global py-section-md lg:px-[90px]">
        <div className="flex flex-col items-center gap-[32px] md:gap-[42px]">
          <Reveal>
            <SectionHeading
              tone="dark"
              title={<span id="projects-heading">{PROJECTS_INTRO.title}</span>}
              description={PROJECTS_INTRO.description}
            />
          </Reveal>

          <div className="mx-auto flex w-full max-w-[1042px] flex-col gap-[24px]">
            {PROJECTS.map((project, i) => (
              <Reveal key={project.slug} delay={i * 0.08}>
                <ProjectCard project={project} reverse={i % 2 === 1} priority={i === 0} />
              </Reveal>
            ))}
          </div>
        </div>
      </Panel>
    </section>
  );
}
