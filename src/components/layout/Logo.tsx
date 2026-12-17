import Image from "next/image";
import { cn } from "@/lib/utils";

/**
 * Logic Unite horizontal lockup: monochrome "LU" mark (900×991, transparent)
 * + live "Logic Unite" wordmark text. The image is decorative — the text
 * next to it carries the name for assistive tech.
 * `tone="dark"` = black mark for light backgrounds;
 * `tone="light"` = white mark for dark backgrounds.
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
    <span className={cn("inline-flex items-center gap-[8px]", className)}>
      <Image
        src={
          tone === "dark"
            ? "/Brand/logic-unite-mark-dark.png"
            : "/Brand/logic-unite-mark-lite.png"
        }
        alt=""
        aria-hidden="true"
        width={900}
        height={991}
        priority={priority}
        className="h-[30px] w-auto shrink-0"
      />
      <span className="text-[21px] leading-none font-bold tracking-[-0.02em]">
        Logic Unite
      </span>
    </span>
  );
}
