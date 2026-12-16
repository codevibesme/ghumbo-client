export type NavKey = "trips" | "destinations" | "how-it-works" | "my-trips";

/** Main nav: exactly Trips · Destinations · How it works (no Departures item). */
export const mainNav: { key: NavKey; label: string; href: string }[] = [
  { key: "trips", label: "Trips", href: "/trips" },
  { key: "destinations", label: "Destinations", href: "/destinations" },
  { key: "how-it-works", label: "How it works", href: "/how-it-works" },
];

export const footerTagline = "Just show up. Fully planned trips across India.";

/** From NEXT_PUBLIC_GHUMBO_SUPPORT_EMAIL (the backend's GHUMBO_SUPPORT_EMAIL); support@ghumbo.com if unset. */
export const supportEmail = process.env.NEXT_PUBLIC_GHUMBO_SUPPORT_EMAIL?.trim() || "support@ghumbo.com";


/**
 * Support phone from NEXT_PUBLIC_GHUMBO_PHONE (the backend's GHUMBO_PHONE).
 * Stored as E.164 ("+919830012345"); spaces are tolerated. `display` is
 * "+91 98300 12345", `href` a tel: link. Null when unset, so callers drop the
 * sentence rather than show a placeholder.
 */
export const supportPhone = (() => {
  const digits = (process.env.NEXT_PUBLIC_GHUMBO_PHONE ?? "").replace(/\D/g, "");
  if (!digits) return null;
  const e164 = `+${digits}`;
  const m = /^\+91(\d{5})(\d{5})$/.exec(e164);
  return { e164, display: m ? `+91 ${m[1]} ${m[2]}` : e164, href: `tel:${e164}` };
})();

export type FooterLink = { label: string; href: string };

const allTrips: FooterLink = { label: "All trips", href: "/trips" };
const howItWorks: FooterLink = { label: "How it works", href: "/how-it-works" };
const faq: FooterLink = { label: "FAQ", href: "/how-it-works#faq" };
const email: FooterLink = { label: supportEmail, href: `mailto:${supportEmail}` };

/**
 * Footer link columns (desktop). The Trips column starts with the live
 * destinations, read from the catalogue by <SiteFooter>, so hiding or opening a
 * place never leaves a dead link. The design also lists About / Contact /
 * Terms / Privacy (pages not planned).
 */
export function footerColumns(places: FooterLink[]) {
  return [
    { title: "Trips", links: [...places, allTrips] },
    { title: "Company", links: [howItWorks] },
    { title: "Help", links: [faq, email] },
  ];
}

/** Compact footer order on phones (two columns, read across): the two busiest places sit beside FAQ and email. */
export function footerCompactLinks(places: FooterLink[]) {
  const [first, second] = places;
  return [allTrips, howItWorks, first, faq, second, email].filter((l): l is FooterLink => Boolean(l));
}
