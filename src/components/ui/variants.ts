import { cn } from "@/lib/cn";

/*
 * Class builders shared by components and by elements that borrow their look
 * (e.g. a <Link> styled as a button). Kept out of the .tsx component files so
 * Fast Refresh can preserve component state.
 */

/* ------------------------------------------------------------------ */
/* Buttons                                                             */
/* Archivo 700, pill radius, no outlines (a transparent 1.5px border  */
/* keeps heights equal). L (52px) for page CTAs and forms, M (44px)    */
/* in headers, cards, dialogs and filters.                             */
/* ------------------------------------------------------------------ */

const buttonVariants = {
  primary:
    "bg-passport text-on-passport border-passport hover:bg-passport-hover hover:border-passport-hover",
  secondary: "bg-passport-tint text-ink border-transparent hover:bg-rule",
  destructive: "bg-passport-tint text-red border-transparent hover:bg-rule",
  /** Final confirm of a destructive action ("Delete account"). */
  danger: "bg-red-fill text-on-red border-red-fill hover:brightness-110",
  /** Paper fill for use on the departure board / dark footer. */
  board: "bg-on-board text-board border-on-board hover:brightness-95",
} as const;

const buttonSizes = {
  l: "h-[52px] px-6 text-[16px]",
  m: "h-11 px-[18px] text-[15px]",
} as const;

export type ButtonVariant = keyof typeof buttonVariants;
export type ButtonSize = keyof typeof buttonSizes;

export function buttonClasses({
  variant = "primary",
  size = "l",
  fullWidth,
  className,
}: {
  variant?: ButtonVariant;
  size?: ButtonSize;
  fullWidth?: boolean;
  className?: string;
} = {}) {
  return cn(
    "inline-flex shrink-0 cursor-pointer items-center justify-center gap-2.5 whitespace-nowrap rounded-full border-[1.5px]",
    "font-sans font-bold leading-none no-underline transition-colors",
    "disabled:cursor-not-allowed disabled:border-rule disabled:bg-rule disabled:text-muted disabled:hover:brightness-100",
    "aria-disabled:pointer-events-none aria-disabled:border-rule aria-disabled:bg-rule aria-disabled:text-muted",
    buttonVariants[variant],
    buttonSizes[size],
    fullWidth && "w-full",
    className,
  );
}

/* ------------------------------------------------------------------ */
/* Tertiary text link · Archivo 15, underlined, 44px hit area         */
/* ------------------------------------------------------------------ */

export function textLinkClasses({ tone = "default" }: { tone?: "default" | "board" } = {}) {
  return cn(
    "inline-flex min-h-11 items-center font-sans text-[15px] font-semibold leading-none",
    "underline decoration-[1.5px] underline-offset-4 transition-colors",
    tone === "board" ? "text-on-board hover:text-coral" : "text-link hover:text-red",
  );
}

/* ------------------------------------------------------------------ */
/* Radio cards · hairline field border; selected = 2.5px ink. Pair the */
/* border swap with a padding swap so content doesn't shift.           */
/* ------------------------------------------------------------------ */

export const radioCardClasses = cn(
  "w-full cursor-pointer rounded-ticket border-[1.5px] border-line bg-card text-left text-ink",
  "data-[state=checked]:border-[2.5px] data-[state=checked]:border-passport",
  "disabled:cursor-not-allowed disabled:opacity-60",
);

/* ------------------------------------------------------------------ */
/* Form controls · 52px, 1px hairline, 4px radius, white, Archivo 16; */
/* error swaps to a 2px red border via aria-invalid. The one place    */
/* boxes keep an outline: people need to see where to type.           */
/* ------------------------------------------------------------------ */

export const controlClasses = cn(
  "h-[52px] w-full rounded-field border border-line bg-card px-4",
  "font-sans text-[16px] leading-[1.2] text-ink placeholder:text-placeholder",
  "aria-invalid:border-2 aria-invalid:border-red",
  "disabled:cursor-not-allowed disabled:bg-sunk disabled:text-muted",
);
