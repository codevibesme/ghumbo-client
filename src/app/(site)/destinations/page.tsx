import { cacheLife } from "next/cache";
import type { Metadata } from "next";
import { JsonLd } from "@/components/seo/json-ld";
import { Breadcrumb } from "@/components/ui/breadcrumb";
import { SectionHeader } from "@/components/ui/section-header";
import { TextLink } from "@/components/ui/text-link";
import { abs, HOME_CITY, ogBase } from "@/config/seo";
import { getCountries, getDestinations } from "@/features/destinations/api";
import { countryHref, countrySlug, destinationHref } from "@/features/destinations/lib";
import { PlaceCards } from "./_components/place-cards";

export const metadata: Metadata = {
  title: `Destinations from ${HOME_CITY}`,
  description: `Where Ghumbo's fully planned trips from ${HOME_CITY} go, with every trip, date and price for each place.`,
  alternates: { canonical: "/destinations" },
  openGraph: ogBase("/destinations"),
};

// Every live country with its destinations. One country today, so this reads like B03 without the board.
export default async function DestinationsPage() {
  "use cache";
  cacheLife("minutes");
  const countries = (await getCountries()).filter((c) => c.status === "live");
  const sections = await Promise.all(
    countries.map(async (c) => ({
      country: c,
      live: await getDestinations(countrySlug(c)),
    })),
  );

  const places = sections.flatMap((s) => s.live);
  return (
    <main className="page-container flex flex-1 flex-col gap-10 pt-8 pb-16">
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "ItemList",
          name: `Destinations from ${HOME_CITY}`,
          itemListElement: places.map((d, i) => ({ "@type": "ListItem", position: i + 1, url: abs(destinationHref(d)), name: d.name })),
        }}
      />
      <div className="flex flex-col gap-3">
        <Breadcrumb items={[{ label: "Home", href: "/" }, { label: "Destinations" }]} />
        <h1 className="m-0 type-h1">Destinations</h1>
        <p className="m-0 max-w-[60ch] type-body-l text-muted">
          We open one destination at a time, and only when the stays, drivers and coordinators are ready.
        </p>
      </div>
      {sections.map(({ country, live }) => (
        <section key={country.id} className="flex flex-col gap-6">
          <SectionHeader title={country.name} action={<TextLink href={countryHref(country)}>About {country.name} →</TextLink>} />
          <PlaceCards live={live} />
        </section>
      ))}
    </main>
  );
}
