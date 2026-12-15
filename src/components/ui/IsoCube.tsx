/**
 * Original isometric layered-cube illustration for the hero:
 * solid top face with a white diamond cutout, outlined layers beneath,
 * and a faint dashed center axis. Pure SVG, themeable via currentColor.
 */
export function IsoCube({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 320 268"
      fill="none"
      aria-hidden="true"
      focusable="false"
      className={className}
    >
      {/* dashed center axis */}
      <line
        x1="160"
        y1="2"
        x2="160"
        y2="262"
        stroke="currentColor"
        strokeOpacity="0.28"
        strokeDasharray="2 7"
      />
      {/* lower outlined layers */}
      <g stroke="currentColor" strokeWidth="1.25">
        <polygon points="160,86 292,162 160,238 28,162" opacity="0.35" />
        <polygon
          points="160,62 292,138 292,150 160,226 28,150 28,138"
          fill="white"
          opacity="0.9"
        />
        <polygon points="160,74 292,150 160,226 28,150" opacity="0.55" />
      </g>
      {/* solid top face */}
      <polygon points="160,26 294,103 160,180 26,103" fill="currentColor" />
      {/* inset diamond outline + white cutout */}
      <polygon
        points="160,58 238,103 160,148 82,103"
        stroke="white"
        strokeOpacity="0.35"
        strokeWidth="1.25"
      />
      <polygon points="160,84 196,105 160,126 124,105" fill="white" />
      {/* vertex dots */}
      <g fill="white">
        <circle cx="160" cy="40" r="2.5" />
        <circle cx="276" cy="103" r="2.5" />
        <circle cx="44" cy="103" r="2.5" />
      </g>
    </svg>
  );
}
