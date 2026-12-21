import Image from "next/image";
import { ChevronsRight } from "lucide-react";
import type { TeamMember } from "@/data/team";
import { cn } from "@/lib/utils";

/**
 * Team member card: full-bleed portrait with a white nameplate inset
 * at the bottom — name + designation (and team role when set) left,
 * double-chevron affordance right.
 */
export function TeamCard({ member }: { member: TeamMember }) {
  return (
    <article className="group relative aspect-[4/5] w-full overflow-hidden rounded-[24px] bg-muted">
      {/* B&W treatment matching Project/Product cards; per-member zoom
          (photoScale around photoPosition) equalises face size across
          mixed source framings. Outer wrapper carries the hover zoom. */}
      <div className="absolute inset-0 transition-transform duration-500 ease-power3-in-out group-hover:scale-[1.03] motion-reduce:transform-none">
        <Image
          src={member.photo}
          alt={member.photoAlt}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 400px"
          className="object-cover grayscale"
          style={{
            objectPosition: member.photoPosition ?? "50% 8%",
            transform: `scale(${member.photoScale ?? 1})`,
            transformOrigin: member.photoPosition ?? "50% 8%",
          }}
        />
      </div>
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent"
      />

      <div
        className={cn(
          "absolute right-[16px] bottom-[16px] left-[16px] flex items-center justify-between gap-[12px]",
          "rounded-[16px] bg-white px-[18px] py-[14px] shadow-[0_8px_24px_rgba(0,0,0,0.12)]",
        )}
      >
        <div className="flex min-w-0 flex-col items-start gap-[2px] text-left">
          <h3 className="w-full min-w-0 truncate text-[16px] leading-[20px] font-bold text-foreground">
            {member.name}
          </h3>
          <p className="w-full min-w-0 truncate text-[13px] leading-[18px] font-medium text-muted-foreground">
            {member.teamRole ? `${member.teamRole} · ${member.designation}` : member.designation}
          </p>
        </div>

        {member.socials && member.socials.length > 0 ? (
          <ul aria-label={`${member.name} social profiles`} className="flex shrink-0 items-center gap-[8px]">
            {member.socials.map((social) => (
              <li key={social.label}>
                <a
                  href={social.href}
                  target="_blank"
                  rel="noreferrer noopener"
                  aria-label={`${member.name} on ${social.label}`}
                  className="text-foreground inline-flex items-center justify-center rounded-full p-[4px] transition-colors duration-300 hover:text-brand focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
                >
                  <ChevronsRight aria-hidden="true" className="size-[18px]" />
                </a>
              </li>
            ))}
          </ul>
        ) : (
          <ChevronsRight
            aria-hidden="true"
            className="text-foreground size-[20px] shrink-0 transition-transform duration-300 ease-power3-in-out group-hover:translate-x-[3px]"
          />
        )}
      </div>
    </article>
  );
}
