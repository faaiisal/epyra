import type { HTMLAttributes } from "react";
import { cn } from "@/lib/utils";

type BadgeVariant = "default" | "secondary" | "muted" | "solid" | "outline";

const VARIANTS: Record<BadgeVariant, string> = {
  default: "bg-primary text-primary-foreground",
  secondary: "bg-secondary text-secondary-foreground",
  /** Muted category label on dark surfaces. */
  muted: "bg-dark/40 text-dark-foreground",
  /** Solid capability label on dark surfaces. */
  solid: "bg-dark text-dark-foreground",
  outline: "border border-border text-foreground",
};

interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
  variant?: BadgeVariant;
}

/**
 * shadcn-style Badge, remapped to Logic Unite tokens.
 * `muted` vs `solid` reproduce the reference's two tag weights on dark cards.
 */
function Badge({ className, variant = "default", ...props }: BadgeProps) {
  return (
    <span
      data-slot="badge"
      className={cn(
        "inline-flex items-center justify-center rounded-full px-[12px] py-[7.5px] text-[10.5px] leading-[10.5px] font-bold whitespace-nowrap uppercase transition-colors",
        VARIANTS[variant],
        className,
      )}
      {...props}
    />
  );
}

export { Badge };
export type { BadgeVariant };
