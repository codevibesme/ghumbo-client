import "server-only";
import { cacheLife } from "next/cache";

/*
 * Archivo for next/og share cards. ImageResponse can't read the site's
 * next/font files or variable axes, and takes TTF/OTF/WOFF but not WOFF2, so
 * fetch static instances from Google Fonts with a legacy user agent (which
 * gets WOFF). Runs at build time; the cards are static.
 */
const LEGACY_UA = "Mozilla/5.0 (Windows NT 6.1) AppleWebKit/534.30 (KHTML, like Gecko) Safari/534.30";

async function googleFont(family: string, text?: string) {
  const query = `family=${family}${text ? `&text=${encodeURIComponent(text)}` : ""}`;
  const cssRes = await fetch(`https://fonts.googleapis.com/css2?${query}`, { headers: { "user-agent": LEGACY_UA } });
  if (!cssRes.ok) throw new Error(`Google Fonts CSS ${cssRes.status} for ${family}`);
  const css = await cssRes.text();
  // Google splits a family into per-script subsets; take "latin", or the only one for a text= subset.
  const block = css.split("/* latin */")[1] ?? css;
  const url = /src: url\((.+?)\) format\('(?:woff|truetype|opentype)'\)/.exec(block)?.[1];
  if (!url) throw new Error(`No font file for ${family}`);
  const fontRes = await fetch(url);
  if (!fontRes.ok) throw new Error(`Font file ${fontRes.status} for ${family}`);
  return fontRes.arrayBuffer();
}

/**
 * Display: ExtraBold at 68% width (the push headings). Body: Medium.
 * Archivo has no ₹: use fontFamily "Archivo, Rupee" where prices appear
 * (a one-glyph Noto Sans subset).
 * Every text node must set the matching fontWeight, or the renderer falls back.
 */
export async function ogFonts() {
  // Cached so share-image routes can be prerendered (cacheComponents forbids uncached fetches there).
  "use cache";
  cacheLife("max");
  const [display, logo, body, rupee] = await Promise.all([
    googleFont("Archivo:wdth,wght@68,800"),
    // The Route g logo's "humbo": Bold at 112% width, just those letters.
    googleFont("Archivo:wdth,wght@112,700", "humbo"),
    googleFont("Archivo:wght@500"),
    googleFont("Noto+Sans:wght@500", "₹"),
  ]);
  return [
    { name: "Archivo Display", data: display, weight: 800 as const, style: "normal" as const },
    { name: "Archivo Logo", data: logo, weight: 700 as const, style: "normal" as const },
    { name: "Archivo", data: body, weight: 500 as const, style: "normal" as const },
    { name: "Rupee", data: rupee, weight: 500 as const, style: "normal" as const },
  ];
}
