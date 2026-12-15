import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

type ContainerWidth = "global" | "narrow" | "hero" | "cta" | "text" | "none";

const WIDTHS: Record<ContainerWidth, string> = {
  global: "max-w-global", // 1224px — header bar, services grid
  narrow: "max-w-[954.5px]", // team
  hero: "max-w-[988.5px]",
  cta: "max-w-[1078px]",
  text: "max-w-[540px]", // faq column
  none: "",
};

interface ContainerProps {
  children: ReactNode;
  className?: string;
  /** Max-width preset. `gutter` adds the global page padding. */
  width?: ContainerWidth;
  gutter?: boolean;
  as?: "div" | "section";
  id?: string;
}

/**
 * Responsive page container. Centered by default; widths are the
 * section-specific measures from the design system.
 */
export function Container({
  children,
  className,
  width = "global",
  gutter = true,
  as: Tag = "div",
  id,
}: ContainerProps) {
  return (
    <Tag
      id={id}
      className={cn(
        "mx-auto w-full",
        WIDTHS[width],
        gutter && "px-global",
        className,
      )}
    >
      {children}
    </Tag>
  );
}
