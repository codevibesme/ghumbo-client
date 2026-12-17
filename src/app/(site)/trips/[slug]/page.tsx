import { Calendar, CalendarDays, ChevronDown, MapPin, Phone, Star, Users } from "lucide-react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import type { CSSProperties } from "react";
import { breadcrumbLd } from "@/components/seo/breadcrumb-ld";
import { JsonLd } from "@/components/seo/json-ld";
import { Badge } from "@/components/ui/badge";
import { Breadcrumb } from "@/components/ui/breadcrumb";
import { EmptyState } from "@/components/ui/empty-state";
import { SectionHeader } from "@/components/ui/section-header";
import { TearLine } from "@/components/ui/tear-line";
import { TextLink } from "@/components/ui/text-link";
import { buttonClasses } from "@/components/ui/variants";
import { ogBase, ORG_ID } from "@/config/seo";
import { supportPhone } from "@/config/site";
import { destinationHref, summary } from "@/features/destinations/lib";
import { getAllTrips, getReviews, getTripsByDestination } from "@/features/tours/api";
import {
  DepartureSelectionProvider,
  PeakNote,
  SelectedDayDate,
  SelectedDeparturePicker,
  SelectedFares,
  SelectedGroupPass,
  SelectedStickyBar,
} from "@/features/tours/components/departure-picker";
import { InclusionList } from "@/features/tours/components/inclusion-list";
import { ItineraryDay, TagLegend } from "@/features/tours/components/itinerary-day";
import { PhotoGallery } from "@/features/tours/components/photo-gallery";
import { RouteLine } from "@/features/tours/components/route-line";
import { TourCard } from "@/features/tours/components/tour-cards";
import { duration, mealsLine, toActivities, toTourSummaries } from "@/features/tours/mappers";
import { tripShare } from "@/features/seo/share-text";
import { type TripPageData, getTripPageData, shortName } from "@/features/tours/trip-data";
import type { Departure, TourSummary, Trip, TripNote, TripReview } from "@/features/tours/types";
import { FEW_SEATS, pad2 } from "@/lib/format";

const NUMBER_WORDS = ["", "One", "Two", "Three", "Four", "Five", "Six", "Seven", "Eight", "Nine", "Ten", "Eleven", "Twelve"];

export async function generateStaticParams() {
  const trips = await getAllTrips();
  return trips.map((t) => ({ slug: t.slug }));
}

export async function generateMetadata({ params }: PageProps<"/trips/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const data = await getTripPageData(slug);
  if (!data) return { title: "Trip not found" };
  const { trip } = data;
  const { length, price, fromCity, shortTitle } = tripShare(data);
  const lead = /[.!?]$/.test(trip.tagline) ? trip.tagline : `${trip.tagline}.`;
  const from = fromCity ? ` from ${fromCity}` : "";
  const description = trip.tagline
    ? `${lead} ${length}${from}${price ? `, from ${price} per person, taxes included` : ""}.`
    : trip.overview.slice(0, 157).replace(/\s\S*$/, "") + "…";
  return {
    title: tripTitle(trip.name, from, length, price),
    description,
    alternates: { canonical: `/trips/${trip.slug}` },
    // Chat apps cut long titles, so link previews get the short form; the image is opengraph-image.tsx.
    openGraph: { ...ogBase(`/trips/${trip.slug}`, { siteCard: false }), title: shortTitle, description },
  };
}

/**
 * Search results show about 60 characters (" · Ghumbo" comes after). Drop the price tail first,
 * then "tour from …", and only then cut the name; the description still carries the price.
 */
const TITLE_MAX = 56;
function tripTitle(name: string, from: string, length: string, price: string | null) {
  const tail = `${length}${price ? ` from ${price}` : ""}`;
  const tour = from ? ` tour${from}` : "";
  const short = shortName(name);
  const options = [`${name}${tour} · ${tail}`, `${name}${tour}`, name, `${short}${tour}`];
  return options.find((t) => t.length <= TITLE_MAX) ?? short;
}

// notFound() runs before anything streams, so an unknown slug is a real 404 (not a soft 404).
// That means awaiting params outside <Suspense>: every live slug is prerendered by
// generateStaticParams, so only unknown slugs block, and those should block on a 404.
export const instant = false;

export default async function TripPage({ params }: PageProps<"/trips/[slug]">) {
  const { slug } = await params;
  const data = await getTripPageData(slug);
  if (!data) notFound();
  return <TripView data={data} />;
}

async function TripView({ data }: { data: TripPageData }) {
  const { trip, place, ends, departures } = data;
  const destination = place?.destination;
  const bookHref = `/trips/${trip.slug}/book`;
  const [reviews, siblings] = await Promise.all([
    getReviews(trip.id),
    destination ? getTripsByDestination(destination.slug) : Promise.resolve([]),
  ]);
  const similar = toTourSummaries(siblings.filter((t) => t.id !== trip.id)).slice(0, 3);
  const first = departures.find((d) => d.seatsLeft > 0);
  const photos = trip.assets.filter((a) => a.type === "image");
  const activities = trip.itinerary.days.map(toActivities);
  const tags = { addOn: activities.flat().some((a) => a.addOn), payDirect: activities.flat().some((a) => a.payDirect) };
  const hasInclusions = trip.inclusions.length > 0 || trip.exclusions.length > 0;
  const hasPass = departures.length > 0;
  const leftSections = leftSectionCount(trip, Boolean(ends.from));
  const days = NUMBER_WORDS[trip.durationDays] ?? String(trip.durationDays);

  const crumbs = [
    { name: "Trips", path: "/trips" },
    ...(destination ? [{ name: destination.name, path: destinationHref(destination) }] : []),
    { name: shortName(trip.name), path: `/trips/${trip.slug}` },
  ];

  const left = "min-w-0 min-[960px]:col-start-1";

  return (
    <main className="flex-1 pb-24 md:pb-0">
      <JsonLd data={tripLd(data, reviews.data)} />
      <JsonLd data={breadcrumbLd(crumbs)} />
      {trip.faq.length > 0 && <JsonLd data={faqLd(trip.faq)} />}

      <TripHeader data={data} crumbs={crumbs} />

      <section aria-label="Photos" className="page-container">
        <PhotoGallery photos={photos} alt={trip.name} />
      </section>

      <DepartureSelectionProvider departures={departures} bookHref={bookHref}>
        <div className="page-container pt-10 md:pt-20">
          <div
            style={{ "--left-rows": leftSections } as CSSProperties}
            className="grid grid-cols-[minmax(0,1fr)] items-start gap-y-14 md:gap-y-20 min-[960px]:grid-cols-[minmax(0,1fr)_380px] min-[960px]:gap-x-12"
          >
            <section aria-labelledby="h-over" className={`${left} flex flex-col gap-6`}>
              <SectionHeader kicker="The trip" title={<span id="h-over">{`${days} ${trip.durationDays === 1 ? "day" : "days"} in ${shortName(trip.name)}, all planned`}</span>} />
              {/* The design's intro is two sentences; the full overview is in the JSON-LD description. */}
              <p className="m-0 max-w-[52ch] type-body-l">{summary(trip.overview)}</p>
              {ends.stops.length > 1 && (
                <div className="ticket-surface px-5 py-[18px]">
                  <RouteLine stops={ends.stops} />
                </div>
              )}
              <Highlights items={trip.highlights} />
            </section>

            <section id="departures" aria-labelledby="h-dep" className={`${left} flex scroll-mt-24 flex-col gap-6`}>
              <SectionHeader
                kicker={`${departures.length} fixed ${departures.length === 1 ? "date" : "dates"} · seats update live`}
                title={<span id="h-dep">Choose a departure</span>}
              />
              {hasPass ? (
                <div className="flex flex-col gap-4">
                  <SelectedDeparturePicker label={`Departures for ${shortName(trip.name)}`} />
                  <PeakNote />
                  <SelectedFares className="md:hidden" />
                  <p className="m-0 font-mono text-[12px] font-medium leading-[1.4] tracking-[0.04em] text-muted">
                    PER PERSON, TWIN SHARING · TAXES INCLUDED
                  </p>
                  {/* Seat squares only show on dates with few seats left, so the legend follows them. */}
                  {departures.some((d) => d.seatsLeft > 0 && d.seatsLeft <= FEW_SEATS) && <SeatLegend />}
                </div>
              ) : (
                <EmptyState icon={<CalendarDays size={24} aria-hidden />} title="No open dates right now">
                  New departures go up every season. Check back soon or browse other trips.
                </EmptyState>
              )}
            </section>

            {hasPass && (
              <div className="hidden w-full max-w-[480px] self-stretch md:block min-[960px]:col-start-2 min-[960px]:row-start-1 min-[960px]:row-end-[span_var(--left-rows)] min-[960px]:max-w-none">
                <div className="flex flex-col gap-4 min-[960px]:sticky min-[960px]:top-6">
                  <SelectedGroupPass from={ends.from ?? shortName(trip.name)} to={ends.to} />
                  <CallUs />
                </div>
              </div>
            )}

            <section aria-labelledby="h-days" className={`${left} flex flex-col gap-6`}>
              <SectionHeader
                kicker={`Itinerary · ${duration(trip.durationDays, trip.durationNights)}`}
                title={<span id="h-days">Day by day</span>}
              />
              <div className="flex flex-col gap-3">
                <p className="m-0 max-w-[68ch] type-body">Everything is included unless it carries a tag.</p>
                <HeadsUps items={trip.callouts} />
                <TagLegend addOn={tags.addOn} payDirect={tags.payDirect} />
              </div>
              <div className="flex flex-col gap-6">
                {trip.itinerary.days.map((day, i) => (
                  <ItineraryDay
                    key={day.day}
                    day={`Day ${pad2(day.day)}`}
                    title={day.title}
                    date={hasPass ? <SelectedDayDate day={day.day} /> : undefined}
                    activities={activities[i]}
                    meals={mealsLine(day)}
                    stay={day.accommodation ?? "No stay"}
                  />
                ))}
              </div>
            </section>

            {hasInclusions && (
              <section aria-labelledby="h-incl" className={`${left} flex flex-col gap-6`}>
                <SectionHeader kicker="Included / not included" title={<span id="h-incl">What’s in the ticket</span>} />
                <div className="ticket-surface grid gap-x-8 gap-y-4 px-5 pt-3.5 pb-2.5 md:grid-cols-2">
                  <InclusionList title="Included" kind="included" items={trip.inclusions.map((i) => ({ title: i.title, note: i.description }))} />
                  <InclusionList title="Not included" kind="excluded" items={trip.exclusions.map((i) => ({ title: i.title, note: i.description }))} />
                </div>
              </section>
            )}

            <MeetingPoint ends={ends} steps={trip.meetingInstructions} lastDay={trip.durationDays} className={left} />
            <WhatToPack items={trip.whatToPack} className={left} />
            <TripFaq faq={trip.faq} className={left} />

            <CallUs className={`${left} md:hidden`} />
            <Reviews reviews={reviews.data} next={first} className={left} />
          </div>
        </div>

        <SimilarTrips trips={similar} destinationName={destination?.name} />

        {hasPass && <SelectedStickyBar />}
      </DepartureSelectionProvider>
    </main>
  );
}

/**
 * Left-column sections the sticky pass runs beside:
 * overview, departures, itinerary, reviews, plus inclusions, meeting point, packing and FAQ when the trip has them.
 */
function leftSectionCount(trip: Trip, hasMeetingPoint: boolean) {
  const optional = [trip.inclusions.length > 0 || trip.exclusions.length > 0, hasMeetingPoint, trip.whatToPack.length > 0, trip.faq.length > 0];
  return 4 + optional.filter(Boolean).length;
}

function SeatLegend() {
  const item = "inline-flex items-center gap-2 text-[13px] leading-none text-muted";
  const sq = "h-3.5 w-2.5 rounded-[3px_3px_1px_1px]";
  return (
    <ul aria-hidden className="m-0 flex list-none flex-wrap gap-x-5 gap-y-2 p-0">
      <li className={item}>
        <span className={`${sq} bg-seat-amber`} /> Open seat
      </li>
      <li className={item}>
        <span className={`${sq} bg-tear`} /> Taken
      </li>
    </ul>
  );
}

function TripHeader({
  data: { trip, ends, place },
  crumbs,
}: {
  data: TripPageData;
  crumbs: { name: string; path: string }[];
}) {
  const destination = place?.destination;
  return (
    <section className="page-container flex flex-col gap-6 pt-8 pb-6">
      <Breadcrumb items={crumbs.map((c, i) => ({ label: c.name, href: i < crumbs.length - 1 ? c.path : undefined }))} />
      <div className="flex flex-col gap-2">
        <div className="flex flex-wrap items-center gap-3">
          <span className="type-label text-red">
            {[ends.from && ends.to ? `${ends.from} → ${ends.to}` : null, destination?.name].filter(Boolean).join(" · ")}
          </span>
          {trip.isRecommended && <Badge tone="pick">Ghumbo pick</Badge>}
        </div>
        <h1 className="m-0 text-[clamp(36px,4.5vw,56px)] font-extrabold leading-none tracking-[-0.02em] [font-stretch:125%]">
          {trip.name}
        </h1>
      </div>
      <ul className="m-0 flex list-none flex-wrap gap-x-7 gap-y-3 p-0 type-label text-ink">
        <li className="flex items-center gap-2">
          <Calendar size={20} strokeWidth={1.75} aria-hidden className="text-link" /> {trip.durationDays} days,{" "}
          {trip.durationNights} nights
        </li>
        {ends.from && (
          <li className="flex items-center gap-2">
            <MapPin size={20} strokeWidth={1.75} aria-hidden className="text-link" /> From {ends.from}
          </li>
        )}
        <li className="flex items-center gap-2">
          <Users size={20} strokeWidth={1.75} aria-hidden className="text-link" /> Fully planned
        </li>
      </ul>
    </section>
  );
}

/** The best moments, under the route line: "DAY 2 · 04:45" beside one line. */
function Highlights({ items }: { items: TripNote[] }) {
  if (items.length === 0) return null;
  return (
    <ol aria-label="Highlights" className="ticket-surface m-0 list-none px-4 pt-0 pb-1 md:px-5">
      {items.map((h, i) => (
        <li
          key={`${h.title}|${h.description}`}
          className={`grid grid-cols-[minmax(0,1fr)] gap-1 py-3.5 md:grid-cols-[128px_minmax(0,1fr)] md:gap-4 ${i > 0 ? "border-t-[1.5px] border-rule" : ""}`}
        >
          <span className="whitespace-nowrap font-mono text-[14px] font-semibold uppercase leading-[1.45]">{h.title}</span>
          <span className="text-[16px] leading-[1.45]">{h.description}</span>
        </li>
      ))}
    </ol>
  );
}

/** Things that vary (closures, swapped days, weather), as the design's note under "Day by day". */
function HeadsUps({ items }: { items: TripNote[] }) {
  if (items.length === 0) return null;
  return (
    <ul aria-label="Heads-up" className="m-0 flex max-w-[68ch] list-none flex-col gap-2 p-0">
      {items.map((c) => (
        <li key={`${c.title}|${c.description}`} className="type-body">
          <strong className="font-semibold">{c.title.replace(/[.:]$/, "")}.</strong> {c.description}
        </li>
      ))}
    </ul>
  );
}

function WhatToPack({ items, className }: { items: TripNote[]; className?: string }) {
  if (items.length === 0) return null;
  return (
    <section aria-labelledby="h-pack" className={`flex flex-col gap-6 ${className}`}>
      <SectionHeader kicker={`${items.length} ${items.length === 1 ? "thing" : "things"}`} title={<span id="h-pack">What to pack</span>} />
      <ul className="ticket-surface m-0 grid list-none grid-cols-[minmax(0,1fr)] gap-x-8 px-4 pt-0 pb-1.5 md:grid-cols-2 md:px-5">
        {items.map((item, i) => (
          <li
            key={`${item.title}|${item.description}`}
            className={`grid grid-cols-[32px_minmax(0,1fr)] gap-3 py-3 md:py-3.5 ${i > 0 ? "border-t-[1.5px] border-rule" : ""} ${i === 1 ? "md:border-t-0" : ""}`}
          >
            <span className="font-mono text-[14px] font-semibold leading-[1.35] text-red">{pad2(i + 1)}</span>
            <span className="flex flex-col gap-0.5">
              <span className="text-[15px] font-semibold leading-[1.35]">{item.title}</span>
              <span className="type-small text-muted">{item.description}</span>
            </span>
          </li>
        ))}
      </ul>
    </section>
  );
}

function TripFaq({ faq, className }: { faq: Trip["faq"]; className?: string }) {
  if (faq.length === 0) return null;
  return (
    <section aria-labelledby="h-faq" className={`flex flex-col gap-6 ${className}`}>
      <SectionHeader kicker="FAQ" title={<span id="h-faq">Good questions</span>} />
      {/* <details> keeps every answer in the server HTML (AGENTS.md SEO rule). */}
      <div className="border-b-2 border-dashed border-tear">
        {faq.map((f, i) => (
          <details key={f.question} open={i === 0} className="group border-t-2 border-dashed border-tear">
            <summary className="flex min-h-16 cursor-pointer list-none items-center justify-between gap-4 py-4 text-[18px] font-bold leading-[1.3] [font-stretch:110%] [&::-webkit-details-marker]:hidden">
              <h3 className="m-0 [font:inherit]">{f.question}</h3>
              <ChevronDown size={20} aria-hidden className="shrink-0 transition-transform group-open:rotate-180" />
            </summary>
            <p className="m-0 max-w-[68ch] pb-5 type-body">{f.answer}</p>
          </details>
        ))}
      </div>
    </section>
  );
}

function MeetingPoint({ ends, steps, lastDay, className }: { ends: TripPageData["ends"]; steps: TripNote[]; lastDay: number; className?: string }) {
  if (!ends.from) return null;
  return (
    <section aria-labelledby="h-meet" className={`flex flex-col gap-6 ${className}`}>
      <SectionHeader kicker="Meeting point & end point" title={<span id="h-meet">Where we meet</span>} />
      {/* One ticket, start and end either side of a tear (stacked on phones), as on the design. */}
      <div className="flex flex-col gap-4">
        <div className="ticket-surface flex flex-col md:flex-row">
          <div className="flex min-w-0 flex-1 flex-col gap-2 p-5">
            <span className="type-label text-link">Start · Day 1{ends.pickupTime && ` · pickup ${ends.pickupTime}`}</span>
            <h3 className="m-0 text-[18px] font-bold leading-[1.3] [font-stretch:110%]">{ends.fromLong ?? ends.from}</h3>
          </div>
          {ends.dropLocation && (
            <>
              <TearLine className="md:hidden" />
              <TearLine orientation="vertical" className="hidden md:block" />
              <div className="flex min-w-0 flex-1 flex-col gap-2 p-5">
                <span className="type-label text-red">
                  End · Day {lastDay}
                  {ends.dropTime && ` · drop ${ends.dropTime}`}
                </span>
                <h3 className="m-0 text-[18px] font-bold leading-[1.3] [font-stretch:110%]">{ends.dropLocation}</h3>
              </div>
            </>
          )}
        </div>
        {/* The meeting steps, numbered like the packing list, under the ticket. */}
        {steps.length > 0 && (
          <ol aria-label="Meeting instructions" className="ticket-surface m-0 list-none px-4 pt-0 pb-1.5 md:px-5">
            {steps.map((step, i) => (
              <li
                key={`${step.title}|${step.description}`}
                className={`grid grid-cols-[32px_minmax(0,1fr)] gap-3 py-3 md:py-3.5 ${i > 0 ? "border-t-[1.5px] border-rule" : ""}`}
              >
                <span className="font-mono text-[14px] font-semibold leading-[1.35] text-red">{pad2(i + 1)}</span>
                <span className="flex flex-col gap-0.5">
                  <span className="text-[15px] font-semibold leading-[1.35]">{step.title.replace(/[.:]$/, "")}</span>
                  <span className="type-small text-muted">{step.description}</span>
                </span>
              </li>
            ))}
          </ol>
        )}
      </div>
    </section>
  );
}

/** "Questions before you book? Call …": under the pass on desktop, before Reviews on phones. */
function CallUs({ className }: { className?: string }) {
  if (!supportPhone) return null;
  return (
    <div className={`flex items-start gap-3 rounded-ticket border-2 border-dashed border-tear px-4 py-4 md:px-5 ${className ?? ""}`}>
      <Phone size={20} strokeWidth={1.75} aria-hidden className="mt-0.5 shrink-0 text-link" />
      <p className="m-0 text-[14px] leading-[1.45]">
        Questions before you book? Call{" "}
        <a href={supportPhone.href} className="whitespace-nowrap font-semibold text-link underline underline-offset-[3px]">
          {supportPhone.display}
        </a>
        .
      </p>
    </div>
  );
}

function Reviews({ reviews, next, className }: { reviews: TripReview[]; next: Departure | undefined; className?: string }) {
  return (
    <section className={`flex flex-col gap-6 ${className}`}>
      <SectionHeader kicker="From travellers" title="Reviews" />
      {reviews.length > 0 ? (
        <ul className="m-0 grid list-none gap-6 p-0 md:grid-cols-2">
          {reviews.map((r) => (
            <ReviewCard key={r.id} review={r} />
          ))}
        </ul>
      ) : (
        <EmptyState
          icon={<Star size={24} strokeWidth={1.75} aria-hidden />}
          title="No reviews yet"
          action={
            next ? (
              <a href="#departures" className={buttonClasses({ variant: "secondary", size: "m" })}>
                See departures
              </a>
            ) : undefined
          }
        >
          {next
            ? `This trip’s first departure leaves ${next.start}. Reviews open when they’re back, and only travellers can write one.`
            : "Reviews open after the first departure is back, and only travellers can write one."}
        </EmptyState>
      )}
    </section>
  );
}

function SimilarTrips({ trips, destinationName }: { trips: TourSummary[]; destinationName?: string }) {
  if (trips.length === 0) return null;
  return (
    <section className="page-container flex flex-col gap-6 pt-14 pb-16 md:pt-20 md:pb-24">
      <SectionHeader
        // The canvas says "More from the hills" for its hill trip; siblings here come from the
        // whole destination (hills, coast, city), so the destination name is the honest label.
        kicker={`More from ${destinationName ?? "India"}`}
        title="You might also like"
        action={<TextLink href="/trips">All trips →</TextLink>}
      />
      <div className="grid gap-6 md:grid-cols-3">
        {trips.map((t) => (
          <TourCard key={t.href} tour={t} />
        ))}
      </div>
    </section>
  );
}

function ReviewCard({ review }: { review: TripReview }) {
  return (
    <li className="ticket-surface flex flex-col gap-3 px-5 py-[18px]">
      <span className="font-mono text-[14px] font-semibold text-red" role="img" aria-label={`${review.rating} out of 5`}>
        {"★".repeat(review.rating)}
        <span className="text-tear">{"★".repeat(5 - review.rating)}</span>
      </span>
      {review.feedback && <p className="m-0 type-body">{review.feedback}</p>}
      <span className="type-stub text-muted">Verified traveller · {new Date(review.createdAt).toLocaleDateString("en-IN", { month: "short", year: "numeric" })}</span>
    </li>
  );
}

/** FAQPage for the trip's own questions (docs/seo-geo-guidelines.md §5). */
function faqLd(faq: Trip["faq"]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faq.map((f) => ({ "@type": "Question", name: f.question, acceptedAnswer: { "@type": "Answer", text: f.answer } })),
  };
}

/** TouristTrip + Product with one Offer per open departure (docs/seo-geo-guidelines.md §5). */
function tripLd({ trip, departures, rawDepartures }: TripPageData, reviews: TripReview[]) {
  const rated = reviews.length > 0;
  return {
    "@context": "https://schema.org",
    "@type": ["TouristTrip", "Product"],
    name: trip.name,
    description: trip.overview,
    image: trip.assets.map((a) => a.url),
    url: `https://ghumbo.com/trips/${trip.slug}`,
    provider: { "@id": ORG_ID },
    brand: { "@type": "Brand", name: "Ghumbo" },
    itinerary: {
      "@type": "ItemList",
      itemListElement: trip.itinerary.days.map((d) => ({ "@type": "ListItem", position: d.day, name: d.title })),
    },
    offers: departures.map((d, i) => ({
      "@type": "Offer",
      price: d.price,
      priceCurrency: "INR",
      availability:
        d.seatsLeft <= 0
          ? "https://schema.org/SoldOut"
          : d.seatsLeft <= FEW_SEATS
            ? "https://schema.org/LimitedAvailability"
            : "https://schema.org/InStock",
      availabilityStarts: rawDepartures[i].startDate,
      availabilityEnds: rawDepartures[i].endDate,
      // The count is public only once few seats remain, same as the page.
      ...(d.seatsLeft <= FEW_SEATS ? { inventoryLevel: { "@type": "QuantitativeValue", value: d.seatsLeft } } : {}),
      url: `https://ghumbo.com/trips/${trip.slug}`,
      seller: { "@id": ORG_ID },
    })),
    ...(rated && {
      aggregateRating: {
        "@type": "AggregateRating",
        ratingValue: (reviews.reduce((s, r) => s + r.rating, 0) / reviews.length).toFixed(1),
        reviewCount: reviews.length,
      },
    }),
  };
}
