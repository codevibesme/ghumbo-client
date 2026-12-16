import { shareCard, SHARE_SIZE } from "@/features/seo/share-image";
import { headline, tripShare } from "@/features/seo/share-text";
import { getTripPageData } from "@/features/tours/trip-data";

/*
 * Trip share card: the trip's name, length and starting price beside its cover
 * photo, with the next departure on the ticket stub. Replaces the raw cover
 * photo, which chat apps cropped unpredictably and WhatsApp often dropped.
 */
export const contentType = "image/png";

export async function generateImageMetadata({ params }: { params: { slug: string } }) {
  const data = await getTripPageData(params.slug);
  const share = data ? tripShare(data) : null;
  return [
    {
      id: "card",
      size: SHARE_SIZE,
      contentType,
      alt: data && share ? `${data.trip.name}: ${share.kicker}. A fully planned trip with Ghumbo.` : "A fully planned Ghumbo trip",
    },
  ];
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const data = await getTripPageData((await params).slug);
  if (!data) return shareCard({ kicker: "Fully planned trips", title: "Ghumbo", stub: ["", ""], footer: "Pick a date, pay online, just show up" });
  const { trip, place } = data;
  const share = tripShare(data);
  return shareCard({
    kicker: share.kicker,
    // "Sundarbans Weekend", not the full name: the card has room for about three short lines.
    title: headline(trip.name),
    line: trip.tagline || undefined,
    photo: trip.assets.find((a) => a.type === "image")?.url,
    stub: [place?.destination?.name ?? "", share.next ? `Next ${share.next.start}` : "Dates soon"],
    footer: "Stays, transfers and tickets sorted",
  });
}
