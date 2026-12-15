import { cn } from "@/lib/utils";

/** Original Epyra wordmark: geometric spark mark + lowercase bold word. */
export function Logo({ className }: { className?: string }) {
  return (
    <span className={cn("inline-flex items-center gap-[6px]", className)}>
      <svg
        width="21"
        height="21"
        viewBox="0 0 24 24"
        fill="currentColor"
        aria-hidden="true"
        className="shrink-0"
      >
        <path d="M12 1 22.5 12 12 23 1.5 12Z" opacity="0.28" />
        <path d="M12 6.5 17.5 12 12 17.5 6.5 12Z" />
      </svg>
      <span className="text-[24px] leading-[24px] font-bold tracking-[-0.03em]">
        epyra
      </span>
    </span>
  );
}
