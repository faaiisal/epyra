import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

/**
 * Uppercase mono eyebrow/label used in editorial layouts
 * (hero eyebrow, principle lines, footer group headings).
 */
export function MonoLabel({
  children,
  tone = "muted",
  className,
}: {
  children: ReactNode;
  tone?: "muted" | "default" | "dark-muted";
  className?: string;
}) {
  return (
    <span
      className={cn(
        "font-mono text-[11px] leading-[1.6] tracking-[0.14em] uppercase",
        tone === "muted" && "text-muted-foreground",
        tone === "default" && "text-foreground",
        tone === "dark-muted" && "text-dark-muted",
        className,
      )}
    >
      {children}
    </span>
  );
}
