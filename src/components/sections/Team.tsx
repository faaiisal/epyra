import { TEAM_MEMBERS } from "@/data/team";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { TeamPortrait } from "@/components/ui/TeamPortrait";
import { cn } from "@/lib/utils";

/** Desktop 6-col placement: rows of 4 / 6 / 4, offset by one column. */
const PLACEMENT = [
  "lg:col-start-2 lg:row-start-1",
  "lg:col-start-3 lg:row-start-1",
  "lg:col-start-4 lg:row-start-1",
  "lg:col-start-5 lg:row-start-1",
  "lg:col-start-1 lg:row-start-2",
  "lg:col-start-2 lg:row-start-2",
  "lg:col-start-3 lg:row-start-2",
  "lg:col-start-4 lg:row-start-2",
  "lg:col-start-5 lg:row-start-2",
  "lg:col-start-6 lg:row-start-2",
  "lg:col-start-2 lg:row-start-3",
  "lg:col-start-3 lg:row-start-3",
  "lg:col-start-4 lg:row-start-3",
  "lg:col-start-5 lg:row-start-3",
] as const;

/**
 * Team — centered heading, monochrome portrait tiles.
 * Mobile/tablet: centered flex-wrap. Desktop: 6-col grid, 4/6/4 rows.
 */
export function Team() {
  return (
    <section id="team" aria-labelledby="team-heading" className="relative z-0">
      <Container width="narrow" className="py-section-md">
        <div className="flex flex-col items-center gap-[48px] md:gap-[64px]">
          <Reveal>
            <h2 id="team-heading" className="text-center">
              Team
            </h2>
          </Reveal>

          <ul className="flex flex-wrap items-start justify-center gap-x-[28px] gap-y-[32px] md:gap-x-[41px] lg:grid lg:grid-cols-6 lg:justify-items-center lg:gap-x-[24px]">
            {TEAM_MEMBERS.map((member, i) => (
              <li
                key={member.id}
                className={cn(
                  "group flex w-[104px] flex-col items-center text-center",
                  PLACEMENT[i],
                )}
              >
                <Reveal delay={(i % 6) * 0.06} className="flex flex-col items-center">
                  <Avatar className="size-[93px] rounded-[4px] md:size-[104px]">
                    <AvatarFallback
                      delayMs={0}
                      className="rounded-[4px] bg-white"
                      aria-label={`Portrait placeholder for ${member.name}`}
                      role="img"
                    >
                      <span className="block h-full w-full transition-transform duration-500 ease-power3-in-out group-hover:scale-[1.04] motion-reduce:transform-none">
                        <TeamPortrait seed={member.portrait} />
                      </span>
                    </AvatarFallback>
                  </Avatar>
                  <span className="mt-[10px] block text-[15px] leading-[20px] font-bold">
                    {member.name}
                  </span>
                  <span className="text-muted-foreground block text-[13px] leading-[18px] font-medium">
                    {member.role}
                  </span>
                </Reveal>
              </li>
            ))}
          </ul>
        </div>
      </Container>
    </section>
  );
}
