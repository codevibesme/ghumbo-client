import { getDestinations } from "@/features/destinations/api";
import { countrySlug, firstSentence, tripStats } from "@/features/destinations/lib";
import { resolvePlace } from "@/features/destinations/place";
import { shareCard, SHARE_SIZE } from "@/features/seo/share-image";
import { getAllTrips, getTripsByDestination } from "@/features/tours/api";
import { originCity } from "@/features/tours/mappers";
import { formatINR } from "@/lib/format";

/*
 * Destination (and country) share card: the place, how many trips leave for it
 * and from what price, beside its cover photo. Same look as the trip cards.
 */
export const contentType = "image/png";

const plural = (n: number, word: string) => `${n} ${word}${n === 1 ? "" : "s"}`;

export async function generateImageMetadata({ params }: { params: { slug: string } }) {
  const place = await resolvePlace(params.slug);
  const name = place?.kind === "destination" ? place.destination.name : place?.country.name;
  return [{ id: "card", size: SHARE_SIZE, contentType, alt: name ? `Fully planned ${name} trips with Ghumbo` : "Fully planned trips with Ghumbo" }];
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const place = await resolvePlace((await params).slug);
  const footer = "Stays, transfers and tickets sorted";

  if (place?.kind === "destination") {
    const trips = await getTripsByDestination(place.destination.slug);
    const stats = tripStats(trips);
    const origin = originCity(trips);
    return shareCard({
      kicker: [`${plural(stats.count, "trip")}${origin ? ` from ${origin}` : ""}`, stats.priceFrom !== null && `from ${formatINR(stats.priceFrom)}`]
        .filter(Boolean)
        .join(" · "),
      title: `${place.destination.name} trips`,
      line: firstSentence(place.destination.overview),
      photo: place.destination.assets[0]?.url,
      stub: [place.destination.name, place.destination.bestTime ? `Best ${place.destination.bestTime}` : ""],
      footer,
    });
  }

  if (place?.kind === "country") {
    const [live, all] = await Promise.all([getDestinations(countrySlug(place.country)), getAllTrips()]);
    const origin = originCity(all);
    // Busiest place first, as on the home page, so the cover is the place with most trips.
    const count = (slug: string) => all.filter((t) => t.destination?.slug === slug).length;
    const places = live.toSorted((a, b) => count(b.slug) - count(a.slug));
    const cover = places[0]?.assets[0]?.url;
    return shareCard({
      kicker: `${plural(places.length, "destination")}${origin ? ` from ${origin}` : ""}`,
      title: `${place.country.name} trips`,
      line: places.map((d) => d.name).join(" · "),
      photo: cover,
      stub: [places[0]?.name ?? "", plural(all.length, "trip")],
      footer,
    });
  }

  return shareCard({ kicker: "Fully planned trips", title: "Ghumbo", stub: ["", ""], footer });
}
