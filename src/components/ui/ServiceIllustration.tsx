import type { ServiceIllustrationKey } from "@/data/services";
import { cn } from "@/lib/utils";

/**
 * Original isometric line-art illustrations for service cards.
 * Thin strokes at low opacity over dark surfaces; decorative only.
 */
export function ServiceIllustration({
  variant,
  className,
}: {
  variant: ServiceIllustrationKey;
  className?: string;
}) {
  const common = {
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.25,
    "aria-hidden": true,
    focusable: false,
  } as const;

  return (
    <svg viewBox="0 0 344 176" preserveAspectRatio="xMidYMid meet" className={cn("h-full w-full", className)} {...common}>
      {variant === "branding" && (
        <g>
          <polygon points="172,28 296,96 172,164 48,96" opacity="0.5" />
          <polygon points="172,44 268,96 172,148 76,96" opacity="0.75" />
          <polygon points="172,60 240,96 172,132 104,96" fill="currentColor" fillOpacity="0.12" />
          <polygon points="172,82 196,96 172,110 148,96" fill="currentColor" opacity="0.9" stroke="none" />
          <polygon points="258,44 286,60 258,76 230,60" opacity="0.45" />
          <polygon points="258,84 278,96 258,108 238,96" opacity="0.45" />
          <circle cx="172" cy="28" r="2.5" fill="currentColor" stroke="none" />
          <circle cx="296" cy="96" r="2.5" fill="currentColor" stroke="none" />
          <circle cx="48" cy="96" r="2.5" fill="currentColor" stroke="none" />
        </g>
      )}
      {variant === "product" && (
        <g>
          <polygon points="110,40 190,84 110,128 30,84" opacity="0.45" />
          <rect x="118" y="52" width="86" height="104" transform="skewY(26)" opacity="0.7" />
          <rect x="150" y="36" width="96" height="118" transform="skewY(26)" opacity="0.9" />
          <rect x="166" y="52" width="64" height="16" transform="skewY(26)" fill="currentColor" fillOpacity="0.18" />
          <g opacity="0.6">
            <rect x="166" y="80" width="20" height="20" transform="skewY(26)" />
            <rect x="192" y="80" width="20" height="20" transform="skewY(26)" />
            <rect x="166" y="106" width="20" height="20" transform="skewY(26)" />
            <rect x="192" y="106" width="20" height="20" transform="skewY(26)" />
          </g>
          <polygon points="258,30 306,58 258,86 210,58" opacity="0.5" />
        </g>
      )}
      {variant === "engineering" && (
        <g>
          <polygon points="172,34 262,86 172,138 82,86" />
          <polygon points="172,50 240,86 172,122 104,86" opacity="0.6" />
          <polygon points="172,66 218,86 172,106 126,86" fill="currentColor" fillOpacity="0.14" />
          <polyline points="104,86 82,112 172,160 262,112 240,86" opacity="0.5" />
          <polygon points="82,112 172,160 262,112 262,124 172,172 82,124" opacity="0.35" />
          <polygon points="70,52 98,68 70,84 42,68" opacity="0.55" />
          <polygon points="274,52 302,68 274,84 246,68" opacity="0.55" />
          <circle cx="172" cy="86" r="3" fill="currentColor" stroke="none" opacity="0.9" />
        </g>
      )}
      {variant === "landing" && (
        <g>
          <polygon points="60,138 172,74 284,138 172,202" opacity="0" />
          <path d="M52 148 C110 116, 150 158, 196 118 S 272 84, 300 104" opacity="0.85" />
          <path d="M52 160 C110 128, 150 170, 196 130 S 272 96, 300 116" opacity="0.4" />
          <g opacity="0.75">
            <rect x="96" y="118" width="14" height="34" transform="skewY(-18)" />
            <rect x="120" y="104" width="14" height="48" transform="skewY(-18)" />
            <rect x="144" y="92" width="14" height="60" transform="skewY(-18)" />
          </g>
          <polygon points="52,148 172,84 300,148 172,212" opacity="0.3" />
          <circle cx="196" cy="118" r="3" fill="currentColor" stroke="none" />
        </g>
      )}
      {variant === "websites" && (
        <g>
          {[0, 1, 2, 3, 4].map((i) => (
            <g key={i} opacity={0.45 + i * 0.12} transform={`translate(${i * 26} ${-i * 10})`}>
              <polygon points="120,60 196,100 120,140 44,100" />
              <line x1="120" y1="60" x2="120" y2="140" opacity="0.35" />
              <line x1="70" y1="82" x2="170" y2="82" opacity="0.35" />
              <line x1="84" y1="96" x2="156" y2="96" opacity="0.35" />
            </g>
          ))}
          <circle cx="232" cy="66" r="3" fill="currentColor" stroke="none" />
        </g>
      )}
    </svg>
  );
}
