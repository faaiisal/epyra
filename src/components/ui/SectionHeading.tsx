import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface SectionHeadingProps {
  title: ReactNode;
  /** Optional supporting line, constrained to the reference's 22.5em measure. */
  description?: ReactNode;
  /** `dark` = heading block inside a dark panel. */
  tone?: "light" | "dark";
  align?: "center" | "left";
  className?: string;
}

/**
 * h2 + optional lead, in the reference's centered flex column
 * (12px gap, md:gap-[42px] handled by the parent section).
 */
export function SectionHeading({
  title,
  description,
  tone = "light",
  align = "center",
  className,
}: SectionHeadingProps) {
  const centered = align === "center";
  return (
    <div
      className={cn(
        "flex flex-col gap-[12px]",
        centered ? "items-center text-center" : "items-start text-left",
        className,
      )}
    >
      <h2 className={tone === "dark" ? "text-dark-foreground" : undefined}>
        {title}
      </h2>
      {description ? (
        <div
          className={cn(
            "max-w-[22.5em] text-lead",
            tone === "dark" ? "text-dark-muted" : "text-muted-foreground",
          )}
        >
          <p>{description}</p>
        </div>
      ) : null}
    </div>
  );
}
