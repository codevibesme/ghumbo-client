import { business } from "@/config/legal";
import { supportEmail, supportPhone } from "@/config/site";

/*
 * Site-wide SEO facts (docs/seo-geo-guidelines.md). Every absolute URL, the
 * organisation's JSON-LD @id and the robots rules read from here.
 */

export const SITE_URL = "https://ghumbo.com";

/** `@id` of the TravelAgency node; trip and destination JSON-LD point to it. */
export const ORG_ID = `${SITE_URL}/#organization`;
export const WEBSITE_ID = `${SITE_URL}/#website`;

export const abs = (path: string) => `${SITE_URL}${path}`;


/**
 * Where every trip starts today. Site-wide copy and the TravelAgency node lead with it
 * for search ("weekend trips from Kolkata"); change it here when trips start elsewhere too.
 * Page-level copy reads the trips' own source hubs instead (originCity).
 */
export const HOME_CITY = "Kolkata";
export const HOME_REGION = "West Bengal";

/** The site-wide share card (app/opengraph-image.tsx). */
export const SITE_CARD = { url: "/opengraph-image", width: 1200, height: 630, alt: `Ghumbo: fully planned trips from ${HOME_CITY}` };

/**
 * Open Graph basics for a page: its canonical URL, the site-wide fields and the
 * site card. A page's openGraph object replaces the root layout's (the inherited
 * card included), so every page passes these through. Trip and destination pages
 * pass siteCard: false: an explicit image would override their own opengraph-image.
 */
export const ogBase = (path: string, { siteCard = true } = {}) => ({
  type: "website" as const,
  siteName: "Ghumbo",
  locale: "en_IN",
  url: abs(path),
  ...(siteCard && { images: [SITE_CARD] }),
});

/** Logo for search engines (Google wants a raster image, at least 112 px). */
const LOGO_URL = "https://cdn.ghumbo.com/email/ghumbo-logo-ink-email.png";

/**
 * Public profiles that are ours. Add YouTube and the Google Business Profile
 * as they go live; they help engines tie mentions back to Ghumbo.
 */
const SAME_AS = ["https://www.instagram.com/ghumbo.trips/", "https://www.facebook.com/ghumbo.trips"];

/** Private or form routes: not crawled by anyone (§2, §3). */
export const DISALLOWED_PATHS = [
  "/api/",
  "/auth/",
  "/sign-in",
  "/verify",
  "/my-trips",
  "/profile",
  "/trips/*/request",
  "/trips/*/book",
  "/trips/*/payment",
];

/** TravelAgency + WebSite, rendered once in the root layout (§5). No ratings here. */
export function siteLd() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "TravelAgency",
        "@id": ORG_ID,
        name: "Ghumbo",
        ...(business.name !== "Ghumbo" && { legalName: business.name }),
        url: SITE_URL,
        logo: LOGO_URL,
        image: LOGO_URL,
        description:
          `Fully planned, fixed-date weekend trips and tour packages from ${HOME_CITY}, for students and young professionals. Pick a date, pay online, just show up.`,
        email: supportEmail,
        ...(supportPhone && { telephone: supportPhone.e164 }),
        address: {
          "@type": "PostalAddress",
          streetAddress: business.address,
          addressLocality: HOME_CITY,
          addressRegion: HOME_REGION,
          addressCountry: "IN",
        },
        areaServed: [
          { "@type": "City", name: HOME_CITY },
          { "@type": "State", name: HOME_REGION },
        ],
        currenciesAccepted: "INR",
        ...(SAME_AS.length > 0 && { sameAs: SAME_AS }),
      },
      {
        "@type": "WebSite",
        "@id": WEBSITE_ID,
        url: SITE_URL,
        name: "Ghumbo",
        inLanguage: "en-IN",
        publisher: { "@id": ORG_ID },
      },
    ],
  };
}
