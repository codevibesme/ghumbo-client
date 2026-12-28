import { cn } from "@/lib/cn";

/*
 * Route g (push reskin, chosen 17 Dec 2026): the g's descender loops back and
 * becomes the line "humbo" sits on, ending at a red stop: a trip in one stroke.
 * Red stop on light grounds, coral on night. Minimum 96px wide (use LogoMark
 * below that). Never stretch, rotate, outline, recolour or set in caps. In
 * sentences write "Ghumbo"; the lowercase form belongs to the logo only.
 */

type LogoProps = {
  /** "ink" follows the theme (ink on paper/white). "stock" is for night, ink
   *  fills or photos: paper strokes + coral stop. */
  tone?: "ink" | "stock";
  /** Kept for API compatibility; the Route g has no ground-filled parts. */
  ground?: string;
  className?: string;
};

const LOOP = "M47 10 V40 C47 52 41 58 32 58 C24 58 20 53 24 49 C28 46 40 47 52 47";

function colours(tone: "ink" | "stock") {
  return tone === "ink"
    ? { stroke: "var(--g-ink)", stop: "var(--g-red)" }
    : { stroke: "var(--g-on-board)", stop: "var(--g-coral)" };
}

export function Logo({ tone = "ink", className }: LogoProps) {
  const { stroke, stop } = colours(tone);
  return (
    <svg viewBox="0 0 460 112" aria-hidden className={cn("h-auto w-40", className)}>
      <g transform="translate(-18 10) scale(1.5)">
        <circle cx="34" cy="23" r="13" fill="none" stroke={stroke} strokeWidth="8" />
        <path
          d={`${LOOP} H290`}
          fill="none"
          stroke={stroke}
          strokeWidth="8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <circle cx="298" cy="47" r="6" fill={stop} />
      </g>
      <text
        x="66"
        y="68"
        fill={stroke}
        fontSize="96"
        fontWeight="700"
        letterSpacing="-2.9"
        style={{ fontFamily: "var(--font-archivo), sans-serif", fontStretch: "112%" }}
      >
        humbo
      </text>
    </svg>
  );
}

/** The mark alone (app icon, avatars): the g, its loop and the stop. */
export function LogoMark({ className, tone = "ink" }: { className?: string; tone?: "ink" | "stock" }) {
  const { stroke, stop } = colours(tone);
  return (
    <svg viewBox="0 0 64 64" aria-hidden className={cn("h-auto w-11", className)}>
      <g transform="translate(-6 -3)">
        <circle cx="34" cy="23" r="13" fill="none" stroke={stroke} strokeWidth="8" />
        <path
          d={`${LOOP} H54`}
          fill="none"
          stroke={stroke}
          strokeWidth="8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <circle cx="61" cy="47" r="6" fill={stop} />
      </g>
    </svg>
  );
}
