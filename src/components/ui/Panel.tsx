import type { HTMLAttributes, ReactNode } from "react";
import { cn } from "@/lib/utils";

export type PanelTone = "light" | "dark";

interface PanelProps extends HTMLAttributes<HTMLDivElement> {
  children: ReactNode;
  /** `dark` = #232323 surface; `light` = white card on the gray canvas. */
  tone?: PanelTone;
  /**
   * Inset rounded panel (md+) vs full-bleed. The reference is full-bleed on
   * mobile and becomes a rounded inset card from md up.
   */
  inset?: boolean;
  /**
   * Emit `data-header="dark"` so the floating header flips its text color
   * while this panel is under it.
   */
  headerTheme?: boolean;
}

/**
 * The site's signature surface: a large rounded panel that alternates
 * white / near-black down the page.
 */
export function Panel({
  children,
  tone = "light",
  inset = true,
  headerTheme,
  className,
  ...rest
}: PanelProps) {
  return (
    <div
      data-header={headerTheme ? (tone === "dark" ? "dark" : "light") : undefined}
      className={cn(
        inset && "md:rounded-panel",
        tone === "dark"
          ? "bg-dark text-dark-foreground"
          : "bg-card text-card-foreground",
        className,
      )}
      {...rest}
    >
      {children}
    </div>
  );
}
