import { TEAM_MEMBERS } from "@/data/team";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { TeamCard } from "@/components/ui/TeamCard";
import { cn } from "@/lib/utils";

/** Desktop rows on a 12-col grid: 3 (span 4) / 4 (span 3) / 3 (span 4). */
const ROW_PATTERN = [
  { size: 3, span: 4 },
  { size: 4, span: 3 },
  { size: 3, span: 4 },
] as const;

const SPAN_CLASS = {
  3: "lg:col-span-3",
  4: "lg:col-span-4",
} as const;

const COL_START_CLASS = {
  1: "lg:col-start-1",
  2: "lg:col-start-2",
  3: "lg:col-start-3",
  4: "lg:col-start-4",
  5: "lg:col-start-5",
  6: "lg:col-start-6",
  7: "lg:col-start-7",
  8: "lg:col-start-8",
  9: "lg:col-start-9",
  10: "lg:col-start-10",
} as const;

/**
 * Grid placement for member `index` of `total`.
 * Partial rows are centered; at 10 members this yields exactly 3 / 4 / 3.
 */
function placementFor(index: number, total: number): string {
  let remaining = total;
  let cursor = index;
  for (const row of ROW_PATTERN) {
    const count = Math.min(row.size, remaining);
    if (cursor < count) {
      const span = count === row.size ? row.span : 4;
      const offset = Math.round((12 - count * span) / 2);
      const start = (offset + cursor * span + 1) as keyof typeof COL_START_CLASS;
      return cn("sm:col-span-6", SPAN_CLASS[span as 3 | 4], COL_START_CLASS[start]);
    }
    cursor -= count;
    remaining -= count;
  }
  return "sm:col-span-6 lg:col-span-4";
}

/**
 * Team — eyebrow + centered heading/subtitle, portrait cards with
 * white nameplates. Mobile 1 col, tablet 2 cols, desktop rows 3/4/3.
 */
export function Team() {
  return (
    <section id="team" aria-labelledby="team-heading" className="relative z-0 scroll-mt-header">
      <Container width="global" className="py-section-md">
        <div className="flex flex-col items-center gap-[32px] text-center md:gap-[42px]">
          <Reveal className="flex flex-col items-center gap-[16px]">
            <span className="border-border text-muted-foreground inline-flex items-center rounded-full border px-[12px] py-[4px] text-[12px] leading-[16px] font-medium">
              Meet our team
            </span>
            <h2 id="team-heading" className="max-w-[22ch] text-balance">
              Get to Know the People Behind the Progress
            </h2>
            <p className="text-muted-foreground text-body-lg max-w-[52ch] text-balance">
              Driven by purpose, our team blends creativity, innovation, and
              expertise to shape remarkable outcomes.
            </p>
          </Reveal>

          <ul className="grid w-full grid-cols-12 gap-[20px] md:gap-[24px]">
            {TEAM_MEMBERS.map((member, i) => (
              <li key={member.id} className={cn("col-span-12", placementFor(i, TEAM_MEMBERS.length))}>
                <Reveal delay={(i % 3) * 0.08} className="h-full">
                  <TeamCard member={member} />
                </Reveal>
              </li>
            ))}
          </ul>
        </div>
      </Container>
    </section>
  );
}
