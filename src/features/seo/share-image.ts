import { ImageResponse } from "next/og";
import { cacheLife } from "next/cache";
import { createElement, type ComponentProps } from "react";
import { ogFonts } from "@/lib/og-fonts";
import { ShareCard } from "./share-card";
import { SHARE_SIZE } from "./share-tokens";

export { SHARE_SIZE };

/** Renders a 1200×630 share card (see ShareCard) as a PNG for an opengraph-image route. */
export async function shareCard(props: ComponentProps<typeof ShareCard>) {
  // Every fetch here is cached, so the card routes can be prerendered: under
  // cacheComponents an uncached fetch in a prerendered route fails at request time.
  const [fonts, photo] = await Promise.all([ogFonts(), props.photo ? photoDataUrl(props.photo) : null]);
  return new ImageResponse(createElement(ShareCard, { ...props, photo }), { ...SHARE_SIZE, fonts });
}

/**
 * The cover photo as a data URL, fetched inside a cache (the renderer would
 * otherwise fetch it uncached). Uses the 640px catalog thumbnail when there is
 * one: the ticket shows the photo at 352px. Null if the photo can't be fetched.
 */
async function photoDataUrl(url: string) {
  "use cache";
  cacheLife("days");
  const thumb = url.replace(/\.jpg$/, "-640.jpg");
  for (const src of thumb === url ? [url] : [thumb, url]) {
    const res = await fetch(src).catch(() => null);
    if (res?.ok) {
      const type = res.headers.get("content-type") ?? "image/jpeg";
      return `data:${type};base64,${Buffer.from(await res.arrayBuffer()).toString("base64")}`;
    }
  }
  return null;
}
