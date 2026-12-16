import { getAllTrips } from "@/features/tours/api";
import { isListable, shortName } from "@/features/tours/mappers";
import type { AuthPhoto } from "./components/auth-art";

/**
 * The sign-in art: the cover of a live trip from the catalogue (a Ghumbo pick if
 * there is one, else the next departure out), so it never points at a hidden trip.
 * Shared by the auth layout (desktop panel) and the sign-in page (phone strip);
 * getAllTrips is cached, so it's one request. Null if the catalog is down.
 */
export async function authTrip() {
  try {
    const trips = (await getAllTrips()).filter(isListable);
    return trips.find((t) => t.isRecommended) ?? trips[0] ?? null;
  } catch {
    return null;
  }
}

export async function authPhoto(): Promise<AuthPhoto | null> {
  const trip = await authTrip();
  return trip ? { src: trip.asset.url, alt: trip.asset.label || trip.name } : null;
}

/** Caption under the photo: what it shows ("Victoria Memorial, Kolkata") and the trip's region. */
export async function authCaption() {
  const trip = await authTrip();
  return {
    place: trip ? trip.asset.label || shortName(trip.name) : "Fully planned trips",
    region: trip?.destination?.name ?? "",
  };
}
