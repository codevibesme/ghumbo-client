import type { Metadata, Viewport } from "next";
import { Archivo, IBM_Plex_Mono } from "next/font/google";
import { Providers } from "@/components/providers";
import { JsonLd } from "@/components/seo/json-ld";
import { siteLd, HOME_CITY } from "@/config/seo";

import "./globals.css";

// Archivo with its width axis: headings run condensed (68–72% stretch).
const archivo = Archivo({
  variable: "--font-archivo",
  subsets: ["latin"],
  axes: ["wdth"],
});

const plexMono = IBM_Plex_Mono({
  variable: "--font-plex-mono",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://ghumbo.com"),
  title: {
    default: `Ghumbo · Weekend trips & tour packages from ${HOME_CITY}`,
    template: "%s · Ghumbo",
  },
  description:
    `Travel more. Plan less. Fully planned weekend trips and tour packages from ${HOME_CITY}, on fixed dates: stays, trains, transfers and the 4 am alarm, all sorted.`,
  applicationName: "Ghumbo",
  openGraph: { type: "website", siteName: "Ghumbo", locale: "en_IN" },
  twitter: { card: "summary_large_image" },
  robots: { index: true, follow: true, "max-image-preview": "large" },
};

export const viewport: Viewport = {
  // Light only for now; the dark tokens stay in globals.css for later.
  themeColor: "#f5f4f0",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    // Always light: data-theme="light" overrides the OS preference. To bring dark mode back, drop it and render
    // ThemeScript (features/theme) in <head> again.
    <html lang="en-IN" data-theme="light" className={`${archivo.variable} ${plexMono.variable}`}>
      <body className="flex min-h-dvh flex-col">
        <JsonLd data={siteLd()} />
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
