import { cacheLife } from "next/cache";
import Link from "next/link";
import { legalLinks } from "@/config/legal";
import { type FooterLink, footerColumns, footerCompactLinks, footerTagline } from "@/config/site";
import { getCountries, getDestinations } from "@/features/destinations/api";
import { countrySlug, destinationHref } from "@/features/destinations/lib";
import { getAllTrips } from "@/features/tours/api";
import { Logo } from "./logo";

/*
 * Night footer (#0F1620): paper text, muted column heads, the Route g logo large
 * with a coral stop. Every page except sign-in / OTP. Below 720px it collapses to the compact
 * two-column footer from the canvas. The bottom row links Terms, Privacy and the
 * cancellation policy, as on the canvas. The theme switch is ours (dark mode),
 * not the canvas's.
 */

const footLink = "text-[15px] leading-[1.2] text-on-board no-underline hover:text-coral";

/**
 * Live destinations with trips, busiest first (up to four), for the Trips column.
 * Cached like the catalogue pages. If the API is down the column falls back to
 * "All trips" alone rather than failing the page.
 */
async function footerPlaces(): Promise<FooterLink[]> {
  "use cache";
  cacheLife("minutes");
  try {
    const [countries, trips] = await Promise.all([getCountries(), getAllTrips()]);
    const live = countries.filter((c) => c.status === "live");
    const places = (await Promise.all(live.map((c) => getDestinations(countrySlug(c))))).flat();
    const count = (slug: string) => trips.filter((t) => t.destination?.slug === slug).length;
    return places
      .filter((d) => count(d.slug) > 0)
      .toSorted((a, b) => count(b.slug) - count(a.slug))
      .slice(0, 4)
      .map((d) => ({ label: d.name, href: destinationHref(d) }));
  } catch {
    return [];
  }
}

export async function SiteFooter() {
  const places = await footerPlaces();
  const columns = footerColumns(places);
  const compact = footerCompactLinks(places);
  return (
    <footer className="on-board bg-board text-on-board">
      {/* Desktop */}
      <div className="page-container hidden pt-14 pb-8 md:block">
        <div className="grid grid-cols-[minmax(0,2fr)_repeat(3,minmax(0,1fr))] gap-8">
          <div className="flex flex-col gap-4">
            <Link href="/" aria-label="Ghumbo home" className="inline-flex min-h-11 items-center self-start">
              <Logo tone="stock" className="w-[300px]" />
            </Link>
            <p className="m-0 max-w-[32ch] text-[15px] leading-normal">
              {footerTagline.split(/(?<=\.) /).map((line) => (
                <span key={line} className="block">
                  {line}
                </span>
              ))}
            </p>
          </div>
          {columns.map((col) => (
            <nav key={col.title} aria-label={col.title}>
              <h2 className="m-0 mb-3 font-sans text-[13px] font-semibold leading-none text-board-label">
                {col.title}
              </h2>
              <div className="flex flex-col">
                {col.links.map((l) => (
                  <Link key={l.label} href={l.href} className={`inline-block py-2 ${footLink}`}>
                    {l.label}
                  </Link>
                ))}
              </div>
            </nav>
          ))}
        </div>
        <FooterBase />
      </div>

      {/* Mobile compact */}
      <div className="flex flex-col gap-4 px-4 pt-8 pb-6 md:hidden">
        <Link href="/" aria-label="Ghumbo home" className="inline-flex min-h-11 items-center self-start">
          <Logo tone="stock" className="w-[220px]" />
        </Link>
        <p className="m-0 text-[14px] leading-normal">{footerTagline}</p>
        <nav aria-label="Footer" className="grid grid-cols-2 gap-x-4">
          {compact.map((l) => (
            <Link key={l.label} href={l.href} className={`flex min-h-11 items-center ${footLink}`}>
              {l.label}
            </Link>
          ))}
        </nav>
        <FooterBase />
      </div>
    </footer>
  );
}

function FooterBase() {
  return (
    <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-board-rule pt-4 font-sans text-[13px] font-medium leading-none text-board-label md:mt-10 md:pt-5">
      <span>© 2026 Ghumbo</span>
      <span className="flex flex-wrap items-center gap-x-5 gap-y-1 md:ml-auto">
        {Object.values(legalLinks).map((l) => (
          <Link
            key={l.href}
            href={l.href}
            className="inline-flex min-h-11 items-center text-on-board underline underline-offset-4 hover:text-coral"
          >
            {l.short}
          </Link>
        ))}
      </span>
    </div>
  );
}
