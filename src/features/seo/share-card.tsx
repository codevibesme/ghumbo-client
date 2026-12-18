import { C } from "./share-tokens";

/*
 * Share cards (1200×630) for trip and destination pages, in the same look as the
 * site-wide card in app/opengraph-image.tsx: the Route g logo, a kicker, the name
 * in condensed Archivo ExtraBold over a route line, and the cover photo.
 */

const LOOP = "M47 10 V40 C47 52 41 58 32 58 C24 58 20 53 24 49 C28 46 40 47 52 47";

/**
 * The Route g logo (components/layout/logo.tsx), redrawn for next/og: the renderer
 * can't set SVG text, so "humbo" is a span laid over the g's line.
 */
export function Wordmark({ width = 260 }: { width?: number }) {
  const s = width / 460;
  return (
    <div style={{ display: "flex", position: "relative", width, height: 112 * s }}>
      <svg width={width} height={112 * s} viewBox="0 0 460 112">
        <g transform="translate(-18 10) scale(1.5)">
          <circle cx="34" cy="23" r="13" fill="none" stroke={C.ink} strokeWidth="8" />
          <path d={`${LOOP} H290`} fill="none" stroke={C.ink} strokeWidth="8" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="298" cy="47" r="6" fill={C.red} />
        </g>
      </svg>
      <span
        style={{
          position: "absolute",
          left: 66 * s,
          top: -11 * s,
          fontFamily: "Archivo Logo",
          fontWeight: 700,
          fontSize: 96 * s,
          lineHeight: 1,
          letterSpacing: -2.9 * s,
          color: C.ink,
        }}
      >
        humbo
      </span>
    </div>
  );
}

/** A journey line: open stop, ink line, red stop at the end. */
export function RouteRule() {
  return (
    <div style={{ display: "flex", alignItems: "center" }}>
      <div style={{ width: 16, height: 16, borderRadius: 999, border: `4px solid ${C.ink}`, background: C.stock }} />
      <div style={{ flex: 1, height: 4, background: C.ink }} />
      <div style={{ width: 18, height: 18, borderRadius: 999, background: C.red }} />
    </div>
  );
}

/** Long names step down in size so they fit three lines beside the photo. */
function titleSize(title: string) {
  if (title.length <= 22) return 104;
  if (title.length <= 40) return 86;
  if (title.length <= 58) return 72;
  return 60;
}

type ShareCardProps = {
  /** Line above the name, e.g. "5D/4N from Kolkata · from ₹14,299". */
  kicker: string;
  title: string;
  /** One line under the name, e.g. the tagline. Clamped to two lines. */
  line?: string;
  /** Cover photo URL (absolute). */
  photo?: string | null;
  /** Caption under the photo: left (place) and right (date or count). */
  stub: [string, string];
  /** Bottom-left footer text. */
  footer: string;
};

/** The card itself; render it with shareCard() in share-image.ts. */
export function ShareCard({ kicker, title, line, photo, stub, footer }: ShareCardProps) {
  return (
    <div style={{ width: "100%", height: "100%", display: "flex", background: C.stock, color: C.ink, padding: 64, gap: 48 }}>
      <div style={{ flex: 1, display: "flex", flexDirection: "column", justifyContent: "space-between", minWidth: 0 }}>
        <Wordmark />

        <div style={{ display: "flex", flexDirection: "column" }}>
          <span style={{ fontFamily: "Archivo, Rupee", fontWeight: 500, fontSize: 26, color: C.muted }}>{kicker}</span>
          <span
            style={{
              fontFamily: "Archivo Display",
              fontWeight: 800,
              fontSize: titleSize(title),
              lineHeight: 0.9,
              letterSpacing: -1,
              marginTop: 14,
              display: "block",
              lineClamp: 3,
            }}
          >
            {title}
          </span>
          {line && (
            <span style={{ fontFamily: "Archivo", fontWeight: 500, fontSize: 24, lineHeight: 1.3, color: C.muted, marginTop: 18, display: "block", lineClamp: 2 }}>
              {line}
            </span>
          )}
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
          <RouteRule />
          <div style={{ display: "flex", justifyContent: "space-between", gap: 16, fontFamily: "Archivo", fontWeight: 500, fontSize: 19, color: C.muted }}>
            <span>{footer}</span>
            <span>ghumbo.com</span>
          </div>
        </div>
      </div>

      {photo && (
        <div style={{ width: 380, display: "flex", flexDirection: "column", gap: 14 }}>
          {/* next/og renders plain <img>; next/image doesn't apply here. */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={photo} alt="" width={380} height={450} style={{ width: 380, height: 450, objectFit: "cover", borderRadius: 14 }} />
          <div style={{ display: "flex", justifyContent: "space-between", gap: 12, fontFamily: "Archivo", fontWeight: 500, fontSize: 20, color: C.muted }}>
            <span style={{ maxWidth: 230, overflow: "hidden", whiteSpace: "nowrap", textOverflow: "ellipsis", color: C.ink }}>{stub[0]}</span>
            <span>{stub[1]}</span>
          </div>
        </div>
      )}
    </div>
  );
}
