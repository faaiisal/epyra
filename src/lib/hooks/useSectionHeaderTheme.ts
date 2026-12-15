"use client";

import { useEffect, useState } from "react";

/**
 * True when a `[data-header="dark"]` panel currently sits beneath the
 * fixed header, so the header can flip to light text over dark surfaces.
 */
export function useSectionHeaderTheme(offset = 72): boolean {
  const [dark, setDark] = useState(false);

  useEffect(() => {
    const check = () => {
      const panels = document.querySelectorAll<HTMLElement>(
        '[data-header="dark"]',
      );
      const active = Array.from(panels).some((el) => {
        const rect = el.getBoundingClientRect();
        return rect.top <= offset && rect.bottom > offset;
      });
      setDark(active);
    };
    check();
    window.addEventListener("scroll", check, { passive: true });
    window.addEventListener("resize", check);
    return () => {
      window.removeEventListener("scroll", check);
      window.removeEventListener("resize", check);
    };
  }, [offset]);

  return dark;
}
