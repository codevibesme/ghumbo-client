import { getCountry, getDestination, getDestinationById } from "./api";
import { countrySlug } from "./lib";

/**
 * What /destinations/[slug] shows: a live destination, or a country (their names
 * don't collide). Coming-soon destinations resolve to null, so they 404.
 * Shared by the page and its share card.
 */
export async function resolvePlace(slug: string) {
  const destination = await getDestination(slug);
  if (destination?.status === "live") return { kind: "destination" as const, destination, country: (await getDestinationById(destination.id))?.country };
  const country = await getCountry(slug);
  if (country && countrySlug(country) === slug) return { kind: "country" as const, country };
  return null;
}
