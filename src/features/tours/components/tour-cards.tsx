import Image from "next/image";
import Link from "next/link";
import { Badge, SeatBadge } from "@/components/ui/badge";
import { Stamp } from "@/components/ui/stamp";
import type { TourSummary } from "@/features/tours/types";
import { cn } from "@/lib/cn";
import { formatINR } from "@/lib/format";
import { RouteLine } from "./route-line";

/*
 * Trip cards (push reskin). The whole card is one link. No frame, no tear: photo
 * (rounded, 16:10), condensed title, the trip's route as a strip (from, via, to,
 * ending in the red stop), then next date and price. Card rules:
 *  - next departure = first open date, "Fri 13 Nov" (mono)
 *  - price = adult twin-sharing price of that date, "From, per person"
 *  - a seat note only at 6 or fewer (SeatBadge), plus Peak if that date is peak
 *  - Ghumbo pick as a quiet label on the photo
 *  - sold out: greyscale photo + flat "Sold out" label
 */

/** "NJP → Darjeeling · 4D / 3N" → "4D / 3N" (the stops are drawn as the strip). */
function durationOf(route: string) {
  const parts = route.split(" · ");
  return parts.length > 1 ? parts.slice(1).join(" · ") : route;
}

/** At most three labelled stops on a card: from, one via (+ how many more), to. */
function cardStops(stops: string[]) {
  if (stops.length <= 3) return stops;
  return [stops[0], `${stops[1]} +${stops.length - 3}`, stops[stops.length - 1]];
}

function CardRoute({ tour, className }: { tour: TourSummary; className?: string }) {
  if (tour.stops && tour.stops.length > 1) {
    return <RouteLine stops={cardStops(tour.stops)} ground="var(--g-stock)" className={className} />;
  }
  return <span className={cn("type-small text-muted", className)}>{tour.route}</span>;
}

/** Grid card: 16:10 photo, title, route strip, date + price. Home, destination and trips grids. */
export function TourCard({ tour, className }: { tour: TourSummary; className?: string; ground?: string }) {
  const soldOut = tour.seatsLeft <= 0;
  return (
    <Link href={tour.href} className={cn("group flex min-w-0 flex-col gap-4 text-ink no-underline", className)}>
      <div className="relative aspect-16/10 overflow-hidden rounded-ticket bg-sunk">
        <Image
          src={tour.image.src}
          alt={tour.image.alt}
          fill
          sizes="(min-width: 720px) 384px, 100vw"
          className={cn("object-cover transition-transform duration-300 group-hover:scale-[1.02]", soldOut && "grayscale")}
        />
        {tour.pick && !soldOut && (
          <span className="absolute top-3 left-3 rounded-full bg-stamp-backing px-3 py-1.5 text-[13px] font-semibold">
            Ghumbo pick
          </span>
        )}
        {soldOut && (
          <span className="absolute inset-0 flex items-center justify-center">
            <Stamp size="m">Sold out</Stamp>
          </span>
        )}
      </div>
      <div className="flex flex-1 flex-col gap-3">
        <h3 className="m-0 text-[28px] font-extrabold leading-[0.98] [font-stretch:72%] group-hover:underline group-hover:decoration-2 group-hover:underline-offset-4">
          {tour.title}
        </h3>
        {tour.blurb && <p className="m-0 type-small text-muted">{tour.blurb}</p>}
        <CardRoute tour={tour} className="mt-1" />
      </div>
      <div className="flex items-end justify-between gap-3 border-t border-rule pt-3">
        <span className="flex flex-col gap-1">
          <span className="type-stub text-muted">Next out · {durationOf(tour.route)}</span>
          <span className="type-data">{tour.nextDeparture}</span>
          <span className="flex gap-3 empty:hidden">
            <SeatBadge left={tour.seatsLeft} />
            {tour.peak && !soldOut && <Badge tone="peak">Peak</Badge>}
          </span>
        </span>
        <span className="flex flex-col items-end gap-1">
          <span className="type-stub text-muted">From, per person</span>
          <span className={cn("type-price-m", soldOut && "text-muted")}>{formatINR(tour.price)}</span>
        </span>
      </div>
    </Link>
  );
}

/** Desktop compact row: photo | title + route | date + price. Needs ≥ 720px. */
export function TourListCard({ tour, className }: { tour: TourSummary; className?: string; ground?: string }) {
  return (
    <Link
      href={tour.href}
      className={cn(
        "ticket-surface group flex min-h-[176px] min-w-0 gap-6 p-3 text-ink no-underline transition-colors hover:bg-sunk",
        className,
      )}
    >
      <span className="relative w-[220px] shrink-0 overflow-hidden rounded-[10px] bg-sunk">
        <Image src={tour.image.src} alt={tour.image.alt} fill sizes="220px" className="object-cover" />
      </span>
      <div className="flex min-w-0 flex-1 flex-col gap-2 py-2">
        <span className="flex flex-wrap items-center gap-3">
          <span className="type-stub text-muted">{durationOf(tour.route)}</span>
          {tour.pick && <Badge tone="pick">Ghumbo pick</Badge>}
          {tour.peak && <Badge tone="peak">Peak</Badge>}
        </span>
        <h3 className="m-0 type-h3">{tour.title}</h3>
        {tour.blurb && <p className="m-0 type-small text-muted">{tour.blurb}</p>}
        <CardRoute tour={tour} className="mt-auto max-w-[520px] pt-2" />
      </div>
      <div className="flex w-[180px] shrink-0 flex-col gap-1 border-l border-rule py-2 pr-3 pl-6">
        <span className="type-stub text-muted">Next out</span>
        <span className="type-data">{tour.nextDeparture}</span>
        <span className="mt-3 type-stub text-muted">From, per person</span>
        <span className="type-price-m">{formatINR(tour.price)}</span>
        <span className="mt-auto flex gap-1.5 pt-2 empty:hidden">
          <SeatBadge left={tour.seatsLeft} />
        </span>
      </div>
    </Link>
  );
}

/** Phone list card: thumb + title + route, then date/seats + price. */
export function TourCompactCard({ tour, className }: { tour: TourSummary; className?: string; ground?: string }) {
  return (
    <Link
      href={tour.href}
      className={cn("ticket-surface flex flex-col gap-3 p-3 text-ink no-underline transition-colors hover:bg-sunk", className)}
    >
      <div className="flex gap-3.5">
        <span className="relative size-[88px] shrink-0 overflow-hidden rounded-[10px] bg-sunk">
          <Image src={tour.image.src} alt={tour.image.alt} fill sizes="88px" className="object-cover" />
        </span>
        <span className="flex min-w-0 flex-col gap-1.5">
          <span className="type-stub text-muted">{durationOf(tour.route)}</span>
          <span className="text-[22px] font-extrabold leading-none [font-stretch:72%]">{tour.title}</span>
        </span>
      </div>
      {tour.stops && tour.stops.length > 1 && <RouteLine stops={cardStops(tour.stops)} />}
      <div className="flex items-center justify-between gap-2 border-t border-rule pt-3">
        <span className="flex flex-col gap-1.5">
          <span className="font-mono text-[14px] leading-none">{tour.nextDeparture}</span>
          <span className="flex gap-3 empty:hidden">
            <SeatBadge left={tour.seatsLeft} />
            {tour.peak && <Badge tone="peak">Peak</Badge>}
          </span>
        </span>
        <span className="flex flex-col items-end gap-1">
          <span className="type-stub text-muted">From</span>
          <span className="text-[22px] font-extrabold leading-none">{formatINR(tour.price)}</span>
        </span>
      </div>
    </Link>
  );
}
