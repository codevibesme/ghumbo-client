import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { TearLine } from "@/components/ui/tear-line";
import { buttonClasses } from "@/components/ui/variants";
import type { Departure } from "@/features/tours/types";
import { cn } from "@/lib/cn";
import { startYear } from "@/features/tours/mappers";
import { FEW_SEATS, formatINR, seatCaption } from "@/lib/format";
import { StationRoute } from "./route-line";

/**
 * Your pass (GroupPass in code): the price panel beside the picker. White card,
 * "Your pass" label, the two ends on a route (from ○——● to), depart / return in
 * mono, one perforation, fare, a seat note only when seats run low, one primary CTA.
 */
export function GroupPass({
  from,
  to,
  departure,
  bookHref,
  changeHref,
  ground,
  className,
}: {
  from: string;
  to: string;
  departure: Departure;
  bookHref: string;
  /** "Change date" link target (the departure chooser), when the pass sits away from it. */
  changeHref?: string;
  /** Surface behind the pass (fills the notches). */
  ground?: string;
  className?: string;
}) {
  const field = "flex min-w-0 flex-col gap-1.5";
  const sub = "text-[13px] leading-none text-muted";
  const end = (name: string) =>
    cn("block font-extrabold leading-none [font-stretch:72%]", name.length > 12 ? "text-[20px]" : "text-[26px]");
  return (
    <aside aria-label="Your pass" className={cn("ticket-surface flex flex-col", className)}>
      <div className="flex flex-col gap-3 px-5 pt-5 pb-4">
        <span className="type-label">Your pass</span>
        <StationRoute
          from={
            <>
              <span className="sr-only">From </span>
              <span className={end(from)}>{from}</span>
            </>
          }
          to={
            <>
              <span className="sr-only">to </span>
              <span className={end(to)}>{to}</span>
            </>
          }
        />
      </div>
      <div className="grid grid-cols-2 gap-x-4 gap-y-3.5 border-t border-rule px-5 pt-4 pb-3.5">
        <div className={field}>
          <span className="type-stub text-muted">Leaves</span>
          <span className="whitespace-nowrap font-mono text-[14px] font-medium leading-[1.2]">
            {departure.start} {startYear(departure)}
          </span>
          {departure.departTime && (
            <span className={sub}>
              Pickup <span className="font-mono">{departure.departTime}</span>
            </span>
          )}
        </div>
        <div className={field}>
          <span className="type-stub text-muted">Back</span>
          <span className="whitespace-nowrap font-mono text-[14px] font-medium leading-[1.2]">{departure.end}</span>
          {departure.returnTime && (
            <span className={sub}>
              Drop <span className="font-mono">{departure.returnTime}</span>
            </span>
          )}
        </div>
      </div>
      {changeHref && (
        <div className="px-5 pb-2">
          <a
            href={changeHref}
            className="inline-flex min-h-11 items-center text-[15px] font-semibold leading-none text-link underline decoration-[1.5px] underline-offset-4 hover:text-red"
          >
            Change date
          </a>
        </div>
      )}
      <TearLine ground={ground} />
      <div className="flex flex-col gap-2 px-5 py-4">
        <div className="flex items-baseline justify-between gap-3">
          <span className="text-[15px] leading-[1.3]">Per person, twin sharing</span>
          <span className="text-[26px] font-extrabold leading-none tracking-[-0.02em]">{formatINR(departure.price)}</span>
        </div>
        {(departure.seatsLeft <= FEW_SEATS || departure.peak) && (
          <div className="flex flex-wrap gap-x-3 gap-y-1">
            {departure.seatsLeft <= FEW_SEATS && (
              <span className="text-[14px] font-semibold text-red">{seatCaption(departure.seatsLeft)}</span>
            )}
            {departure.peak && <Badge tone="peak">Peak dates</Badge>}
          </div>
        )}
      </div>
      <div className="flex flex-col gap-2.5 px-5 pb-5">
        <Link href={bookHref} className={buttonClasses({ fullWidth: true })}>
          Grab my seat →
        </Link>
        <span className="text-center text-[13px] leading-[1.4] text-muted">Pay online · seats held for 10 minutes</span>
      </div>
    </aside>
  );
}
