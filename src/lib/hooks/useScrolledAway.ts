"use client";

import { useEffect, useState } from "react";

/**
 * True while the user scrolls down past the threshold (header hides);
 * false again as soon as they scroll up or return near the top.
 */
export function useScrolledAway(threshold = 160): boolean {
  const [away, setAway] = useState(false);

  useEffect(() => {
    let lastY = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      if (y > threshold && y > lastY) setAway(true);
      else if (y < lastY || y <= threshold) setAway(false);
      lastY = y;
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [threshold]);

  return away;
}
