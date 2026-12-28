import { Check, X } from "lucide-react";
import type { ComponentProps } from "react";
import { cn } from "@/lib/cn";

/* ------------------------------------------------------------------ */
/* Filter chips · pills without outlines, 44px mobile / 40px desktop   */
/* ------------------------------------------------------------------ */

const chipBase = cn(
  "inline-flex h-11 shrink-0 cursor-pointer items-center gap-2 whitespace-nowrap rounded-full px-4 md:h-10",
  "font-sans text-[14px] font-semibold leading-none",
);

type ChipProps = Omit<ComponentProps<"button">, "type"> & { active?: boolean };

/** Toggle filter. Active = ink fill with a check. */
export function Chip({ active = false, className, children, ...props }: ChipProps) {
  return (
    <button
      type="button"
      aria-pressed={active}
      className={cn(
        chipBase,
        active ? "bg-passport text-on-passport" : "bg-passport-tint text-ink hover:bg-rule",
        className,
      )}
      {...props}
    >
      {active && <Check size={16} aria-hidden />}
      {children}
    </button>
  );
}

/** Applied filter with a remove ×. `label` is used for the accessible name. */
export function RemovableChip({
  label,
  className,
  ...props
}: Omit<ComponentProps<"button">, "type" | "children"> & { label: string }) {
  return (
    <button
      type="button"
      aria-label={`Remove filter: ${label}`}
      className={cn(chipBase, "bg-passport pr-3 text-on-passport", className)}
      {...props}
    >
      {label}
      <X size={16} aria-hidden />
    </button>
  );
}
