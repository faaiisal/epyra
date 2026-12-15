import { cn } from "@/lib/utils";

/**
 * Directional arrow with square caps/joins (2.25 stroke on an 18×18 grid),
 * matching the reference's glyph rather than Lucide's round default.
 * `direction="diagonal"` renders the 45° variant used by text links.
 */
export function ArrowIcon({
  className,
  direction = "right",
}: {
  className?: string;
  direction?: "right" | "diagonal";
}) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="1em"
      height="1em"
      viewBox="0 0 18 18"
      fill="none"
      stroke="currentColor"
      strokeWidth={2.25}
      strokeLinecap="square"
      strokeLinejoin="round"
      aria-hidden="true"
      className={cn(
        "size-[1.07em] shrink-0",
        direction === "diagonal" && "-rotate-45",
        className,
      )}
    >
      <path d="M3.75 9h9M9 14.25 14.25 9 9 3.75" />
    </svg>
  );
}
