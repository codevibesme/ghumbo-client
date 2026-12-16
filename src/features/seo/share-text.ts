import { duration, originCity } from "@/features/tours/mappers";
import type { TripPageData } from "@/features/tours/trip-data";
import { formatINR } from "@/lib/format";

/*
 * The words a trip's share card and link preview use, shared by the page's
 * metadata and its opengraph-image so the two always agree.
 */

/** "Sundarbans Weekend: Creeks, Canopy Walk and Bonbibi" → "Sundarbans Weekend" (chat previews cut long titles). */
export const headline = (name: string) => name.split(":")[0].trim();

export function tripShare({ trip, departures }: TripPageData) {
  const length = duration(trip.durationDays, trip.durationNights).replaceAll(" ", "");
  const priceFrom = departures.length ? Math.min(...departures.map((d) => d.price)) : null;
  const next = departures.find((d) => d.seatsLeft > 0) ?? departures[0] ?? null;
  // "from Kolkata" only when the trip leaves the city it starts in (not for the Kolkata city trips).
  const origin = originCity([trip]);
  const fromCity = origin && trip.destinationHub?.city !== origin ? origin : null;
  const price = priceFrom !== null ? formatINR(priceFrom) : null;
  return {
    length,
    price,
    next,
    fromCity,
    /** "Sundarbans Weekend · 2D/1N from ₹7,499" */
    shortTitle: `${headline(trip.name)} · ${length}${price ? ` from ${price}` : ""}`,
    /** "5D/4N from Kolkata · from ₹14,299" */
    kicker: [`${length}${fromCity ? ` from ${fromCity}` : ""}`, price && `from ${price}`].filter(Boolean).join(" · "),
  };
}
