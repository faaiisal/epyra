import Link from "next/link";
import { ArrowIcon } from "@/components/ui/ArrowIcon";
import { cn } from "@/lib/utils";

/**
 * Fixed 36px announcement strip above the header. Collapses (translates
 * away) together with the header when `away` is true.
 */
export function AnnouncementBanner({ away = false }: { away?: boolean }) {
  return (
    <Link
      href="/#contact"
      aria-hidden={away || undefined}
      tabIndex={away ? -1 : undefined}
      className={cn(
        "group bg-dark text-dark-foreground fixed inset-x-0 top-0 z-[1000] flex h-(--banner-height) items-center justify-center gap-[6px] px-global text-[13px] leading-[18px] font-semibold transition-transform duration-1000 ease-smooth-in-out",
        away && "-translate-y-full",
      )}
    >
      <span className="truncate">Get your product audited — free, no strings attached</span>
      <ArrowIcon className="size-[14px] shrink-0 transition-transform duration-300 ease-power3-in-out group-hover:translate-x-[3px]" />
    </Link>
  );
}
