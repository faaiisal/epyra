import type { HTMLAttributes, ReactNode } from "react";
import { cn } from "@/lib/utils";

export type CardTone = "surface" | "dark-surface" | "muted";

const TONES: Record<CardTone, string> = {
  surface: "bg-card text-card-foreground",
  "dark-surface": "bg-dark-surface text-dark-foreground",
  muted: "bg-muted text-foreground",
};

interface CardProps extends HTMLAttributes<HTMLDivElement> {
  children: ReactNode;
  tone?: CardTone;
  /** Overflow-hidden image treatments (service / spotlight cards). */
  clipped?: boolean;
}

/**
 * Inner card used inside panels: 18px radius, 24px padding on md+.
 */
export function Card({
  children,
  tone = "surface",
  clipped = false,
  className,
  ...rest
}: CardProps) {
  return (
    <div
      className={cn(
        "rounded-card px-[24px] py-[18px] md:p-[24px]",
        clipped && "overflow-hidden",
        TONES[tone],
        className,
      )}
      {...rest}
    >
      {children}
    </div>
  );
}
