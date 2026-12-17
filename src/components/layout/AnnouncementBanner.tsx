import Link from "next/link";
import { ArrowIcon } from "@/components/ui/ArrowIcon";

/**
 * 36px announcement strip above the sticky header. Sits in normal flow,
 * so it scrolls away while the header sticks to the top.
 */
export function AnnouncementBanner() {
  return (
    <Link
      href="/#contact"
      className="group bg-dark text-dark-foreground relative z-[1000] flex h-(--banner-height) items-center justify-center gap-[6px] px-global text-[13px] leading-[18px] font-semibold"
    >
      <span className="truncate sm:hidden">Get your product audited — free</span>
      <span className="hidden truncate sm:inline">Get your product audited — free, no strings attached</span>
      <ArrowIcon className="size-[14px] shrink-0 transition-transform duration-300 ease-power3-in-out group-hover:translate-x-[3px]" />
    </Link>
  );
}
