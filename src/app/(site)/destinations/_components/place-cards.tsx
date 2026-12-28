import { getAllTrips } from "@/features/tours/api";
import { DestinationTicket } from "@/features/destinations/components/destination-card";
import {
  dayRange,
  destinationHref,
  destinationHubs,
  firstSentence,
  hubsLabel,
  placeFacts,
  tripStats,
} from "@/features/destinations/lib";
import type { Destination } from "@/features/destinations/types";
import { formatINR } from "@/lib/format";

/** Live destinations as cards. Shared by /destinations and country pages. */
export async function PlaceCards({ live }: { live: Destination[] }) {
  const all = await getAllTrips();
  const withTrips = live.map((d) => ({ d, trips: all.filter((t) => t.destination?.slug === d.slug) }));
  return (
    <div className="grid grid-cols-[repeat(auto-fill,minmax(min(320px,100%),1fr))] gap-x-8 gap-y-12">
      {withTrips.map(({ d, trips }) => {
        const stats = tripStats(trips);
        const range = dayRange(stats);
        const word = stats.count === 1 ? "trip" : "trips";
        const cover = d.assets[0];
        return (
          <DestinationTicket
            key={d.id}
            href={destinationHref(d)}
            name={d.name}
            blurb={firstSentence(d.overview)}
            badge={`Live · ${stats.count} ${word}`}
            image={cover ? { src: cover.url, alt: cover.label ?? d.name } : null}
            facts={placeFacts(d.bestTime, range, hubsLabel(destinationHubs(trips), 3))}
            priceLabel={`${stats.count} ${word} · from, per person`}
            price={stats.priceFrom !== null ? formatINR(stats.priceFrom) : "Dates soon"}
            cta={`See ${d.name} trips`}
          />
        );
      })}
    </div>
  );
}
