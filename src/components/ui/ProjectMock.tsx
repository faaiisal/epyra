import type { Project } from "@/data/projects";
import { cn } from "@/lib/utils";

/**
 * Original abstract product mock collage (SVG stand-in for a screenshot).
 * Dark UI fragments at low opacity, so real screenshots can drop in later
 * via the same 497/399, object-cover frame.
 */
export function ProjectMock({
  variant,
  className,
}: {
  variant: Project["mock"];
  className?: string;
}) {
  const stroke = "stroke-white/25";
  const fill = "fill-white/10";

  return (
    <svg
      viewBox="0 0 497 399"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
      focusable="false"
      className={cn("absolute inset-0 h-full w-full", className)}
    >
      <rect width="497" height="399" fill="#1a1a1a" />
      {variant === "analytics" && (
        <g className={stroke}>
          <rect x="36" y="36" width="140" height="327" rx="6" fill="none" />
          <rect x="56" y="64" width="100" height="10" rx="5" className={fill} stroke="none" />
          <rect x="56" y="92" width="80" height="8" rx="4" className={fill} stroke="none" />
          <rect x="56" y="118" width="92" height="8" rx="4" className={fill} stroke="none" />
          <rect x="200" y="36" width="261" height="150" rx="6" fill="none" />
          <polyline points="220,150 270,110 310,128 360,84 410,100 442,64" fill="none" strokeWidth="2" />
          <rect x="200" y="206" width="261" height="157" rx="6" fill="none" />
          <g className={fill} stroke="none">
            <rect x="220" y="270" width="24" height="70" />
            <rect x="260" y="240" width="24" height="100" />
            <rect x="300" y="256" width="24" height="84" />
            <rect x="340" y="226" width="24" height="114" />
            <rect x="380" y="248" width="24" height="92" />
          </g>
        </g>
      )}
      {variant === "health" && (
        <g className={stroke}>
          <rect x="60" y="40" width="170" height="320" rx="18" fill="none" />
          <circle cx="145" cy="110" r="34" fill="none" />
          <rect x="95" y="170" width="100" height="10" rx="5" className={fill} stroke="none" />
          <rect x="105" y="196" width="80" height="8" rx="4" className={fill} stroke="none" />
          <rect x="90" y="230" width="110" height="44" rx="8" fill="none" />
          <rect x="90" y="290" width="110" height="44" rx="8" fill="none" />
          <rect x="262" y="60" width="180" height="120" rx="10" fill="none" />
          <polyline points="282,150 322,110 362,124 402,88 422,104" fill="none" strokeWidth="2" />
          <rect x="262" y="204" width="180" height="90" rx="10" fill="none" />
          <rect x="282" y="228" width="140" height="8" rx="4" className={fill} stroke="none" />
          <rect x="282" y="250" width="110" height="8" rx="4" className={fill} stroke="none" />
        </g>
      )}
      {variant === "fintech" && (
        <g className={stroke}>
          <rect x="36" y="36" width="425" height="70" rx="6" fill="none" />
          <rect x="56" y="56" width="120" height="12" rx="6" className={fill} stroke="none" />
          <rect x="56" y="80" width="80" height="8" rx="4" className={fill} stroke="none" />
          <g>
            {[0, 1, 2, 3].map((i) => (
              <rect key={i} x={36 + i * 112} y="126" width="100" height="90" rx="6" fill="none" />
            ))}
          </g>
          <rect x="36" y="236" width="425" height="127" rx="6" fill="none" />
          <g className={fill} stroke="none">
            <rect x="60" y="260" width="200" height="9" rx="4" />
            <rect x="60" y="286" width="160" height="9" rx="4" />
            <rect x="60" y="312" width="220" height="9" rx="4" />
            <rect x="60" y="338" width="140" height="9" rx="4" />
          </g>
          <circle cx="420" cy="300" r="26" fill="none" />
          <circle cx="420" cy="300" r="4" className={fill} stroke="none" />
        </g>
      )}
      {variant === "studio" && (
        <g className={stroke}>
          <rect x="36" y="36" width="200" height="150" rx="4" fill="none" />
          <polygon points="56,166 120,96 176,140 216,84" fill="none" strokeWidth="1.5" />
          <rect x="256" y="36" width="205" height="150" rx="4" fill="none" />
          <circle cx="358" cy="104" r="34" fill="none" />
          <line x1="256" y1="150" x2="330" y2="96" />
          <line x1="330" y1="96" x2="404" y2="140" />
          <line x1="404" y1="140" x2="461" y2="110" />
          <rect x="36" y="206" width="425" height="157" rx="4" fill="none" />
          <rect x="56" y="232" width="180" height="12" rx="6" className={fill} stroke="none" />
          <rect x="56" y="262" width="320" height="8" rx="4" className={fill} stroke="none" />
          <rect x="56" y="284" width="280" height="8" rx="4" className={fill} stroke="none" />
          <rect x="56" y="320" width="90" height="24" rx="12" fill="none" />
        </g>
      )}
    </svg>
  );
}
