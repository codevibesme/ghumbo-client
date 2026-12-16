import { C } from "./share-tokens";

/*
 * Share cards (1200×630) for trip and destination pages, in the same look as the
 * site-wide card in app/opengraph-image.tsx: logo, a red kicker, the name in
 * Archivo ExtraBold, and the cover photo on a ticket with its stub line.
 */
/** The logo's mark (bowl, stem, dotted route, pin); "humbo" is set as text beside it. */
export function Mark() {
  return (
    <svg width="58" height="81" viewBox="0 0 100 140">
      <circle cx="46" cy="46" r="24" fill="none" stroke={C.ink} strokeWidth="14" />
      <path d="M70 26 V80" stroke={C.ink} strokeWidth="14" strokeLinecap="round" />
      <path
        d="M70 80 C70 112 42 120 28 106 C16 93 30 78 44 87 C56 95 52 112 38 122"
        fill="none"
        stroke={C.ink}
        strokeWidth="7"
        strokeDasharray="2 10"
        strokeLinecap="round"
      />
      <circle cx="36" cy="124" r="11" fill={C.red} />
    </svg>
  );
}

/** Long names step down in size so they fit three lines beside the ticket. */
function titleSize(title: string) {
  if (title.length <= 22) return 76;
  if (title.length <= 40) return 62;
  if (title.length <= 58) return 52;
  return 44;
}

type ShareCardProps = {
  /** Red line above the name, e.g. "5D/4N from Kolkata · from ₹14,299". Rendered uppercase. */
  kicker: string;
  title: string;
  /** One line under the name, e.g. the tagline. Clamped to two lines. */
  line?: string;
  /** Cover photo URL (absolute). */
  photo?: string | null;
  /** Ticket stub under the photo: left (place) and right (date or count). */
  stub: [string, string];
  /** Bottom-left footer text. */
  footer: string;
};

/** The card itself; render it with shareCard() in share-image.ts. */
export function ShareCard({ kicker, title, line, photo, stub, footer }: ShareCardProps) {
  return (
    <div style={{ width: "100%", height: "100%", display: "flex", background: C.stock, color: C.ink, padding: 64, gap: 48 }}>
      <div style={{ flex: 1, display: "flex", flexDirection: "column", justifyContent: "space-between", minWidth: 0 }}>
        <div style={{ display: "flex", alignItems: "flex-start", gap: 6 }}>
          <Mark />
          <span style={{ fontFamily: "Archivo Display", fontWeight: 800, fontSize: 52, letterSpacing: -1.5, lineHeight: 1, marginTop: 8 }}>
            humbo
          </span>
        </div>

        <div style={{ display: "flex", flexDirection: "column" }}>
          <span style={{ fontFamily: "Archivo, Rupee", fontWeight: 500, fontSize: 24, letterSpacing: 2, color: C.red, textTransform: "uppercase" }}>
            {kicker}
          </span>
          <span
            style={{
              fontFamily: "Archivo Display",
              fontWeight: 800,
              fontSize: titleSize(title),
              lineHeight: 1,
              letterSpacing: -2,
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
          <div style={{ display: "flex", borderTop: `3px dashed ${C.tear}` }} />
          <div style={{ display: "flex", justifyContent: "space-between", fontFamily: "Archivo", fontWeight: 500, fontSize: 22, color: C.muted }}>
            <span>{footer}</span>
            <span>ghumbo.com</span>
          </div>
        </div>
      </div>

      {photo && (
        <div style={{ width: 380, display: "flex", flexDirection: "column", background: C.card, border: `2px solid ${C.ink}`, borderRadius: 10, padding: 12 }}>
          {/* next/og renders plain <img>; next/image doesn't apply here. */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={photo} alt="" width={352} height={436} style={{ width: 352, height: 436, objectFit: "cover", borderRadius: 4 }} />
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              gap: 12,
              paddingTop: 12,
              fontFamily: "Archivo",
              fontWeight: 500,
              fontSize: 19,
              letterSpacing: 1,
              textTransform: "uppercase",
            }}
          >
            <span style={{ maxWidth: 220, overflow: "hidden", whiteSpace: "nowrap", textOverflow: "ellipsis" }}>{stub[0]}</span>
            <span>{stub[1]}</span>
          </div>
        </div>
      )}
    </div>
  );
}
