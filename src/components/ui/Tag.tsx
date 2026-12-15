import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface TagProps {
  children: ReactNode;
  tone?: "dark" | "light";
  selected?: boolean;
  /** `chip` = square uppercase tool label used on dark service cards. */
  variant?: "pill" | "chip";
  className?: string;
}

/** Small label used under services and project cards. */
export function Tag({
  children,
  tone = "dark",
  selected = false,
  variant = "pill",
  className,
}: TagProps) {
  return (
    <span
      aria-pressed={selected || undefined}
      className={cn(
        variant === "chip"
          ? "inline-flex items-center rounded-[3px] bg-dark-hover px-[8px] py-[4px] text-[10px] leading-[14px] font-semibold tracking-[0.08em] text-dark-foreground uppercase whitespace-nowrap"
          : "inline-flex items-center rounded-full px-[10px] py-[4px] text-[12px] leading-[18px] font-medium whitespace-nowrap",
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
