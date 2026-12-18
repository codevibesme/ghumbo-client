import type { ComponentProps } from "react";
import { cn } from "@/lib/cn";
import { type SeatState, seatLabel, seatState } from "@/lib/format";

/*
 * Status is plain text with a small dot (push reskin): no tinted pills, no caps.
 * Red only for urgency (last seat) and errors. Seat counts show only at FEW_SEATS
 * or fewer; above that SeatBadge renders nothing.
 */

const tones = {
  /** Booked, Live destination */
  open: "text-green before:bg-green",
  /** Seats 2–6, Confirming */
  few: "text-red before:bg-red",
  /** One seat left */
  last: "text-red before:bg-red",
  /** Sold out, Closed */
  muted: "text-muted before:bg-dash-muted",
  /** Peak dates */
  peak: "text-red before:bg-red",
  /** Ghumbo pick */
  pick: "text-ink before:bg-ink",
  /** Opening 2027, We called you */
  outline: "text-ink before:bg-ink",
  /** Request received, Add-on */
  tint: "text-ink before:bg-dash-muted",
  /** Pay direct (meals you buy yourself) */
  dashed: "text-muted before:hidden",
} as const;

export type BadgeTone = keyof typeof tones;

type BadgeProps = ComponentProps<"span"> & { tone?: BadgeTone };

export function Badge({ tone = "outline", className, ...props }: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex h-6 w-fit shrink-0 items-center gap-1.5 whitespace-nowrap",
        "font-sans text-[14px] font-semibold leading-none",
        "before:size-1.5 before:shrink-0 before:rounded-full before:content-['']",
        tones[tone],
        className,
      )}
      {...props}
    />
  );
}

const seatTone: Record<SeatState, BadgeTone> = {
  open: "open",
  few: "few",
  last: "last",
  soldOut: "muted",
};

/** "Only 4 left" / "Last seat" / "Sold out"; nothing while seats are plentiful. */
export function SeatBadge({ left, className }: { left: number; className?: string }) {
  if (seatState(left) === "open") return null;
  return (
    <Badge tone={seatTone[seatState(left)]} className={className}>
      {seatLabel(left)}
    </Badge>
  );
}

export type InquiryStatus = "received" | "called" | "confirming" | "booked" | "closed";

const statusMeta: Record<InquiryStatus, { label: string; tone: BadgeTone }> = {
  received: { label: "Request received", tone: "tint" },
  called: { label: "We called you", tone: "outline" },
  confirming: { label: "Confirming", tone: "few" },
  booked: { label: "Booked", tone: "open" },
  closed: { label: "Closed", tone: "muted" },
};

export function StatusBadge({ status, className }: { status: InquiryStatus; className?: string }) {
  const { label, tone } = statusMeta[status];
  return (
    <Badge tone={tone} className={className}>
      {label}
    </Badge>
  );
}
