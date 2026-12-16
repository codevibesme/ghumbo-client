import { ImageResponse } from "next/og";
import { createElement, type ComponentProps } from "react";
import { ogFonts } from "@/lib/og-fonts";
import { ShareCard } from "./share-card";
import { SHARE_SIZE } from "./share-tokens";

export { SHARE_SIZE };

/** Renders a 1200×630 share card (see ShareCard) as a PNG for an opengraph-image route. */
export async function shareCard(props: ComponentProps<typeof ShareCard>) {
  const fonts = await ogFonts();
  return new ImageResponse(createElement(ShareCard, props), { ...SHARE_SIZE, fonts });
}
