"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { NAV_LINKS } from "@/data/nav";
import { Button } from "@/components/ui/Button";
import { useScrolledAway } from "@/lib/hooks/useScrolledAway";
import { useSectionHeaderTheme } from "@/lib/hooks/useSectionHeaderTheme";
import { cn } from "@/lib/utils";
import { AnnouncementBanner } from "./AnnouncementBanner";
import { Logo } from "./Logo";
import { MobileMenu } from "./MobileMenu";

/**
 * Floating header: transparent over the canvas, auto-hides on scroll down,
 * flips to light text over dark `data-header="dark"` panels, and collapses
 * to a pill CTA + hamburger below lg with a fullscreen mobile menu.
 */
export function Navbar() {
  const away = useScrolledAway();
  const darkTheme = useSectionHeaderTheme();
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const hidden = away && !menuOpen;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const linkClass = cn(
    "text-[13px] leading-[22px] font-medium transition-colors duration-500 ease-smooth-in-out hover:text-foreground",
    darkTheme ? "text-dark-foreground/70 hover:text-dark-foreground" : "text-muted-foreground",
  );

  return (
    <>
      <AnnouncementBanner away={hidden} />

      <header
        className={cn(
          "fixed inset-x-0 top-(--banner-height) z-[999] transition-transform duration-500 ease-smooth-in-out",
          hidden && "-translate-y-[calc(100%+var(--banner-height))]",
        )}
      >
        <div
          className={cn(
            "px-global transition-colors duration-500 ease-smooth-in-out",
            scrolled && !darkTheme && !menuOpen && "bg-card/85 backdrop-blur-md",
          )}
        >
          <div
            className={cn(
              "mx-auto flex max-w-global items-center justify-between py-[18px] whitespace-nowrap transition-colors duration-500 lg:py-[9px]",
            )}
          >
            <div className="flex items-center gap-[2px]">
              <Link
                href="/"
                aria-label="Epyra home"
                className={cn(
                  "transition-colors duration-500",
                  darkTheme ? "text-dark-foreground" : "text-foreground",
                )}
              >
                <Logo />
              </Link>

              <nav aria-label="Primary" className="hidden items-center gap-[16px] px-[15px] py-[16px] lg:flex">
                {NAV_LINKS.map((link) => (
                  <Link key={link.href} href={link.href} className={linkClass}>
                    {link.label}
                  </Link>
                ))}
              </nav>
            </div>

            <div className="hidden items-center gap-[20px] lg:flex">
              <Link
                href="/#work"
                className={cn(
                  "text-[13px] leading-[18px] font-bold tracking-[-0.008em] transition-colors duration-500",
                  darkTheme ? "text-dark-foreground" : "text-foreground",
                )}
              >
                See our work
              </Link>
              <Button href="/#contact" variant="brand" size="sm" arrow>
                Start a project
              </Button>
            </div>

            {/* Mobile: pill CTA + hamburger */}
            <div className="flex items-center gap-[var(--padding-global)] lg:hidden">
              <Button href="/#contact" variant="brand" size="sm">
                Start a project
              </Button>
              <button
                type="button"
                aria-label={menuOpen ? "Close menu" : "Open menu"}
                aria-expanded={menuOpen}
                aria-controls="header-menu"
                onClick={() => setMenuOpen((v) => !v)}
                className={cn(
                  "-m-[15px] cursor-pointer p-[15px] transition-colors duration-500",
                  darkTheme && !menuOpen ? "text-dark-foreground" : "text-foreground",
                )}
              >
                <span aria-hidden="true" className="relative block size-[26px]">
                  <span
                    className={cn(
                      "absolute top-1/2 left-1/2 h-[2.5px] w-[17.32px] -translate-x-1/2 bg-current transition-transform duration-300 ease-power3-in-out [transition-delay:200ms,0ms]",
                      menuOpen ? "-translate-y-1/2 rotate-45" : "-translate-y-[3.74px] rotate-0",
                    )}
                  />
                  <span
                    className={cn(
                      "absolute top-1/2 left-1/2 h-[2.5px] w-[17.32px] -translate-x-1/2 bg-current transition-transform duration-300 ease-power3-in-out [transition-delay:200ms,0ms]",
                      menuOpen ? "-translate-y-1/2 -rotate-45" : "translate-y-[2.49px] rotate-0",
                    )}
                  />
                </span>
              </button>
            </div>
          </div>
        </div>
      </header>

      <MobileMenu open={menuOpen} onClose={() => setMenuOpen(false)} />
    </>
  );
}
