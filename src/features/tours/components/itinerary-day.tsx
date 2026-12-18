import type { ReactNode } from "react";
import { Badge } from "@/components/ui/badge";
import type { Activity } from "@/features/tours/types";
import { cn } from "@/lib/cn";

/*
 * One day of the itinerary, drawn to sit on a RouteSpine (no card, no outline):
 * day label + date, condensed title, timed rows on hairlines, then meals and
 * stay. Times in Plex Mono 24h. Only optional paid extras get "Add-on"; meals
 * you buy yourself get "Pay direct". Included items carry no tag.
 */

export function ItineraryDay({
  day,
  title,
  date,
  activities,
  meals,
  stay,
  className,
}: {
  /** "Day 02" */
  day: string;
  title: string;
  /** "Sun 27 Dec" */
  date?: ReactNode;
  activities: Activity[];
  meals?: string;
  stay?: string;
  /** Kept for callers that still pass it; the day has no notches any more. */
  ground?: string;
  className?: string;
}) {
  return (
    <article className={cn("flex flex-col", className)}>
      <header className="flex flex-col gap-2 pb-3">
        <span className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
          <span className="type-label">{day}</span>
          {date && <span className="whitespace-nowrap font-mono text-[14px] leading-none text-muted">{date}</span>}
        </span>
        <h3 className="m-0 type-h3">{title}</h3>
      </header>
      <ol className="m-0 list-none p-0">
        {activities.map((a) => (
          <li
            key={`${a.time}-${a.title}`}
            className="grid grid-cols-[52px_minmax(0,1fr)] items-start gap-x-3 gap-y-2 border-t border-rule py-3 md:grid-cols-[64px_minmax(0,1fr)_auto] md:gap-4"
          >
            <span className="font-mono text-[14px] leading-[1.4] text-muted">{a.time}</span>
            <span className="flex flex-col gap-1">
              <span className="text-[16px] font-semibold leading-[1.35]">{a.title}</span>
              {a.note && <span className="type-small text-muted">{a.note}</span>}
            </span>
            {(a.addOn || a.payDirect) && (
              <span className="col-start-2 md:col-start-auto md:justify-self-end">
                {a.addOn && <Badge tone="tint">Add-on{a.addOn === true ? "" : ` · ${a.addOn}`}</Badge>}
                {a.payDirect && <Badge tone="dashed">Pay direct{a.payDirect === true ? "" : ` · ${a.payDirect}`}</Badge>}
              </span>
            )}
          </li>
        ))}
      </ol>
      {(meals || stay) && (
        <>
          <div className={cn("grid gap-4 border-t border-rule pt-3", meals && stay && "grid-cols-[1fr_2fr]")}>
            {meals && (
              <span className="flex flex-col gap-1.5">
                <span className="type-stub text-muted">Meals</span>
                <span className="text-[15px] leading-[1.4]">{meals}</span>
              </span>
            )}
            {stay && (
              <span className="flex flex-col gap-1.5">
                <span className="type-stub text-muted">Stay</span>
                <span className="text-[15px] leading-[1.4]">{stay}</span>
              </span>
            )}
          </div>
        </>
      )}
    </article>
  );
}

/** Explains the two activity tags above the day cards; shows only the tags this itinerary uses. */
export function TagLegend({ addOn, payDirect, className }: { addOn?: boolean; payDirect?: boolean; className?: string }) {
  if (!addOn && !payDirect) return null;
  const item = "inline-flex items-center gap-2 text-[14px] leading-[1.45] text-muted";
  return (
    <ul className={cn("m-0 flex list-none flex-wrap items-center gap-x-5 gap-y-2 p-0", className)}>
      {addOn && (
        <li className={item}>
          <Badge tone="tint">Add-on</Badge> Optional, we can arrange it
        </li>
      )}
      {payDirect && (
        <li className={item}>
          <Badge tone="dashed">Pay direct</Badge> Paid at the venue
        </li>
      )}
    </ul>
  );
}
