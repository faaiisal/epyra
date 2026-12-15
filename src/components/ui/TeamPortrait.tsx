import { cn } from "@/lib/utils";

type HairStyle = "short" | "curly" | "bald" | "cap" | "long" | "bun";

interface Features {
  hair: HairStyle;
  glasses: boolean;
  beard: boolean;
  mustache: boolean;
}

/** Deterministic feature set per seed so every placeholder looks distinct. */
function featuresFor(seed: number): Features {
  const hairs: HairStyle[] = ["short", "curly", "bald", "cap", "long", "bun"];
  return {
    hair: hairs[seed % hairs.length],
    glasses: seed % 3 === 1,
    beard: seed % 2 === 0,
    mustache: seed % 4 === 3,
  };
}

const INK = "#141414";
const SKIN = "#e7e7e7";
const SKIN_SHADE = "#cfcfcf";

/**
 * Original monochrome SVG bust portrait (placeholder artwork).
 * Parametric variants: hair style, glasses, facial hair.
 * Decorative — the member's name/role carry the meaning for AT.
 */
export function TeamPortrait({
  seed,
  className,
}: {
  seed: number;
  className?: string;
}) {
  const f = featuresFor(seed);

  return (
    <svg
      viewBox="0 0 104 104"
      aria-hidden="true"
      focusable="false"
      className={cn("h-full w-full", className)}
    >
      <rect width="104" height="104" fill="#ffffff" />

      {/* clothing / shoulders */}
      <path
        d="M8 104 C12 82 28 72 52 72 C76 72 92 82 96 104 Z"
        fill={INK}
      />
      <path d="M44 74 L52 84 L60 74 L56 70 L48 70 Z" fill={SKIN_SHADE} />

      {/* neck */}
      <rect x="45" y="58" width="14" height="16" fill={SKIN_SHADE} />

      {/* ears */}
      <circle cx="30" cy="46" r="5" fill={SKIN} stroke={INK} strokeWidth="1.4" />
      <circle cx="74" cy="46" r="5" fill={SKIN} stroke={INK} strokeWidth="1.4" />

      {/* head */}
      <ellipse cx="52" cy="42" rx="22" ry="25" fill={SKIN} stroke={INK} strokeWidth="1.6" />

      {/* long hair behind shoulders */}
      {f.hair === "long" && (
        <path
          d="M28 30 C24 52 26 70 30 80 L40 80 C34 62 34 44 38 30 Z M76 30 C80 52 78 70 74 80 L64 80 C70 62 70 44 66 30 Z"
          fill={INK}
        />
      )}

      {/* hair styles on top of head */}
      {f.hair === "short" && (
        <path d="M30 40 C28 18 42 12 52 12 C64 12 76 20 74 40 C66 28 58 26 50 28 C40 30 34 32 30 40 Z" fill={INK} />
      )}
      {f.hair === "curly" && (
        <g fill={INK}>
          <circle cx="36" cy="26" r="7" />
          <circle cx="46" cy="18" r="8" />
          <circle cx="58" cy="18" r="8" />
          <circle cx="68" cy="26" r="7" />
          <circle cx="34" cy="36" r="6" />
          <circle cx="70" cy="36" r="6" />
          <circle cx="52" cy="24" r="8" />
        </g>
      )}
      {f.hair === "bald" && (
        <path d="M36 30 C44 18 60 18 68 30" fill="none" stroke={INK} strokeWidth="1.6" opacity="0.55" />
      )}
      {f.hair === "cap" && (
        <g>
          <path d="M29 34 C30 16 42 10 52 10 C64 10 75 17 75 34 L29 34 Z" fill={INK} />
          <path d="M29 34 L75 34 L82 40 L22 40 Z" fill={INK} />
          <circle cx="52" cy="11" r="3" fill={INK} />
        </g>
      )}
      {f.hair === "long" && (
        <path d="M30 44 C28 20 42 12 52 12 C64 12 76 20 74 44 C66 30 58 27 50 29 C40 31 33 35 30 44 Z" fill={INK} />
      )}
      {f.hair === "bun" && (
        <g>
          <circle cx="52" cy="12" r="7" fill={INK} />
          <path d="M30 38 C30 20 42 15 52 15 C64 15 74 22 74 38 C66 28 58 26 50 28 C40 30 34 33 30 38 Z" fill={INK} />
        </g>
      )}

      {/* beard / mustache */}
      {f.beard && (
        <path
          d="M34 48 C36 64 44 72 52 72 C60 72 68 64 70 48 C64 58 58 60 52 60 C46 60 40 58 34 48 Z"
          fill={INK}
          opacity="0.92"
        />
      )}
      {f.mustache && !f.beard && (
        <path d="M42 58 C47 55 52 56 52 58 C52 56 57 55 62 58 C58 62 46 62 42 58 Z" fill={INK} />
      )}

      {/* brows */}
      <path d="M38 40 L47 39" stroke={INK} strokeWidth="2" strokeLinecap="round" />
      <path d="M57 39 L66 40" stroke={INK} strokeWidth="2" strokeLinecap="round" />

      {/* eyes / glasses */}
      {f.glasses ? (
        <g stroke={INK} strokeWidth="1.6" fill="none">
          <rect x="36" y="42" width="13" height="10" rx="3" />
          <rect x="55" y="42" width="13" height="10" rx="3" />
          <line x1="49" y1="46" x2="55" y2="46" />
          <circle cx="42.5" cy="47" r="1.6" fill={INK} stroke="none" />
          <circle cx="61.5" cy="47" r="1.6" fill={INK} stroke="none" />
        </g>
      ) : (
        <g fill={INK}>
          <circle cx="42" cy="47" r="2" />
          <circle cx="62" cy="47" r="2" />
        </g>
      )}

      {/* nose + mouth */}
      <path d="M52 48 L50 55 L54 56" fill="none" stroke={INK} strokeWidth="1.4" strokeLinecap="round" />
      {!f.beard && !f.mustache && (
        <path d="M46 62 C50 65 54 65 58 62" fill="none" stroke={INK} strokeWidth="1.6" strokeLinecap="round" />
      )}
      {f.beard && (
        <path d="M47 63 C50 65 54 65 57 63" fill="none" stroke="white" strokeWidth="1.6" strokeLinecap="round" />
      )}
    </svg>
  );
}
