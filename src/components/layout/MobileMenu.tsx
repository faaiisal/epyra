"use client";

import { AnimatePresence, motion } from "framer-motion";
import Link from "next/link";
import { useEffect } from "react";
import { NAV_LINKS } from "@/data/nav";
import { Button } from "@/components/ui/Button";

interface MobileMenuProps {
  open: boolean;
  onClose: () => void;
}

/**
 * Fullscreen mobile menu (< lg). Reveals with a clip-path wipe; links rise
 * out of overflow-hidden masks in stagger. Closes on Escape / link click,
 * locks body scroll while open, and is unmounted (inert) when closed.
 */
export function MobileMenu({ open, onClose }: MobileMenuProps) {
  useEffect(() => {
    if (!open) return;
    // Move focus into the dialog so keyboard/AT users land inside it.
    const firstLink = document.querySelector<HTMLElement>(
      "#header-menu nav a[href]",
    );
    firstLink?.focus({ preventScroll: true });
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      document.removeEventListener("keydown", onKey);
    };
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          id="header-menu"
          role="dialog"
          aria-modal="true"
          aria-label="Menu"
          initial={{ clipPath: "inset(0% 0% 100% 0%)" }}
          animate={{ clipPath: "inset(0% 0% 0% 0%)" }}
          exit={{ clipPath: "inset(0% 0% 100% 0%)" }}
          transition={{ duration: 0.55, ease: [0.76, 0, 0.24, 1] }}
          className="bg-background fixed inset-0 z-[998] flex flex-col justify-between overflow-y-auto overscroll-contain px-[11px] pt-[96px] pb-[12px] lg:hidden"
        >
          <nav
            aria-label="Mobile"
            className="flex flex-1 flex-col items-center justify-center gap-[28px]"
          >
            {NAV_LINKS.map((link, i) => (
              <span key={link.href} className="-my-[0.1em] block overflow-hidden py-[0.1em]">
                <motion.span
                  className="block"
                  initial={{ y: "110%" }}
                  animate={{ y: 0 }}
                  exit={{ y: "110%" }}
                  transition={{ delay: 0.15 + i * 0.07, duration: 0.5, ease: [0.25, 1, 0.5, 1] }}
                >
                  <Link
                    href={link.href}
                    onClick={onClose}
                    className="text-h2 font-bold text-foreground"
                  >
                    {link.label}
                  </Link>
                </motion.span>
              </span>
            ))}
          </nav>

          <div className="flex flex-col gap-[10px]">
            {[
              <Button
                key="work"
                href="/#work"
                variant="card"
                size="lg"
                className="w-full"
                onClick={onClose}
              >
                See our work
              </Button>,
              <Button
                key="start"
                href="/#contact"
                variant="brand"
                size="lg"
                className="w-full"
                onClick={onClose}
              >
                Start a project
              </Button>,
            ].map((btn, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 16 }}
                transition={{ delay: 0.35 + i * 0.08, duration: 0.4 }}
              >
                {btn}
              </motion.div>
            ))}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
