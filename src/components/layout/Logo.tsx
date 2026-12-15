import Image from "next/image";
import { cn } from "@/lib/utils";

/**
 * Epyra brand lockup (mark + EPYRA wordmark, 1732×468).
 * `tone="dark"` = navy logo for light backgrounds;
 * `tone="light"` = white logo for dark backgrounds.
 */
export function Logo({
  tone = "dark",
  className,
  priority = false,
}: {
  tone?: "dark" | "light";
  className?: string;
  priority?: boolean;
}) {
  return (
    <Image
      src={
        tone === "dark"
          ? "/Brand/epyra-dark-logo.png"
          : "/Brand/epyra-lite-logo.png"
      }
      alt="Epyra"
      width={1732}
      height={468}
      priority={priority}
      className={cn("h-[26px] w-auto shrink-0", className)}
    />
  );
}
