import { ImageResponse } from "next/og";
import { HOME_CITY } from "@/config/seo";
import { getAllTrips } from "@/features/tours/api";
import { isListable } from "@/features/tours/mappers";
import { formatINR, formatTicketDate } from "@/lib/format";
import { RouteRule, Wordmark } from "@/features/seo/share-card";
import { C } from "@/features/seo/share-tokens";
import { ogFonts } from "@/lib/og-fonts";

/*
 * Default share card (home, listings, legal pages). It mirrors the home hero:
 * the Route g logo, the "Travel more. Plan less." headline in condensed Archivo
 * ExtraBold over a route line, and the featured trip's photo. Trip and destination
 * pages share their own cover photo instead.
 */
export const alt = `Ghumbo: Travel more. Plan less. Fully planned trips from ${HOME_CITY}.`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OpengraphImage() {
  const [fonts, trips] = await Promise.all([ogFonts(), getAllTrips()]);
  const listable = trips.filter(isListable);
  const hero = listable.find((t) => t.isRecommended) ?? listable[0];
  const priceFrom = listable.length ? Math.min(...listable.map((t) => t.startingPrice.amount)) : null;

  return new ImageResponse(
    <div style={{ width: "100%", height: "100%", display: "flex", background: C.stock, color: C.ink, padding: 64, gap: 48 }}>
      <div style={{ flex: 1, display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
        <Wordmark />

        <div style={{ display: "flex", flexDirection: "column" }}>
          <span style={{ fontFamily: "Archivo, Rupee", fontWeight: 500, fontSize: 26, color: C.muted }}>
            {`Just show up${priceFrom !== null ? ` · from ${formatINR(priceFrom)}` : ""}`}
          </span>
          <span
            style={{ fontFamily: "Archivo Display", fontWeight: 800, fontSize: 120, lineHeight: 0.86, letterSpacing: -1.5, marginTop: 14 }}
          >
            Travel more. Plan less.
          </span>
          <span style={{ fontFamily: "Archivo", fontWeight: 500, fontSize: 30, lineHeight: 1.25, color: C.muted, marginTop: 20 }}>
            Pick a trip. Pack a bag. We’ll handle the rest.
          </span>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
          <RouteRule />
          <div style={{ display: "flex", justifyContent: "space-between", gap: 16, fontFamily: "Archivo", fontWeight: 500, fontSize: 19, color: C.muted }}>
            <span>Fully planned trips from {HOME_CITY} · pay online, just show up</span>
            <span>ghumbo.com</span>
          </div>
        </div>
      </div>

      {hero && (
        <div style={{ width: 380, display: "flex", flexDirection: "column", gap: 14 }}>
          {/* biome-ignore lint: next/og renders plain <img>; next/image doesn't apply here. */}
          <img
            src={hero.asset.url}
            alt=""
            width={380}
            height={450}
            style={{ width: 380, height: 450, objectFit: "cover", borderRadius: 14 }}
          />
          <div style={{ display: "flex", justifyContent: "space-between", fontFamily: "Archivo", fontWeight: 500, fontSize: 20, color: C.muted }}>
            <span style={{ maxWidth: 230, overflow: "hidden", whiteSpace: "nowrap", textOverflow: "ellipsis", color: C.ink }}>
              {hero.destination?.name ?? hero.name}
            </span>
            <span>{formatTicketDate(hero.nextDeparture.startDate)}</span>
          </div>
        </div>
      )}
    </div>,
    { ...size, fonts },
  );
}
