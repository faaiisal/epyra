import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface TagProps {
  children: ReactNode;
  tone?: "dark" | "light";
  selected?: boolean;
  className?: string;
}

/** Small pill label used under services and project cards. */
export function Tag({
  children,
  tone = "dark",
  selected = false,
  className,
}: TagProps) {
  return (
    <span
      aria-pressed={selected || undefined}
      className={cn(
        "inline-flex items-center rounded-full px-[10px] py-[4px] text-[12px] leading-[18px] font-medium whitespace-nowrap",
        selected
          ? "bg-brand text-brand-foreground"
          : tone === "dark"
            ? "bg-dark-surface text-dark-foreground"
            : "bg-muted text-foreground",
        className,
      )}
    >
      {children}
    </span>
  );
}

export function TagList({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div className={cn("flex flex-wrap items-center gap-x-[4.5px] gap-y-[8px]", className)}>
      {children}
    </div>
  );
}
