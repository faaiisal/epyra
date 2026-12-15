"use client";

import { animate, useInView, useReducedMotion } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { useHasMounted } from "@/hooks/useHasMounted";
import type { Stat } from "@/data/stats";
import { cn } from "@/lib/utils";

/**
 * Animated stat number: counts up from 0 to `value` once when it enters
 * the viewport (1.6s, power3Out). Reduced-motion shows the final value.
 * `tabular-nums` + fixed height prevent layout shift while counting.
 */
export function StatCounter({ stat, className }: { stat: Stat; className?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const reduce = useReducedMotion();
  const hasMounted = useHasMounted();
  const [display, setDisplay] = useState(0);
  const shown = hasMounted && reduce ? stat.value : display;

  useEffect(() => {
    if (reduce || !inView) return;
    const controls = animate(0, stat.value, {
      duration: 1.6,
      ease: [0.25, 1, 0.5, 1],
      onUpdate: (v) => setDisplay(Math.round(v)),
    });
    return () => controls.stop();
  }, [inView, reduce, stat.value]);

  return (
    <span
      ref={ref}
      className={cn(
        "text-stat flex h-[0.88em] items-center justify-center tabular-nums [font-feature-settings:'salt'_1]",
        className,
      )}
      aria-label={`${stat.prefix ?? ""}${stat.value}${stat.suffix ?? ""} — ${stat.label}`}
    >
      <span aria-hidden="true">
        {stat.prefix}
        {shown}
        {stat.suffix}
      </span>
    </span>
  );
}
