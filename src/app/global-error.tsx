"use client";

import { useEffect } from "react";

// Last resort when the root layout itself fails. It replaces the whole
// document, so it can't rely on globals.css, fonts or the theme script.
export default function GlobalError({ error, retry }: { error: Error & { digest?: string }; retry: () => void }) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <html lang="en-IN">
      <head>
        <title>Something went wrong · Ghumbo</title>
        <meta name="robots" content="noindex" />
        <meta name="color-scheme" content="light" />
      </head>
      <body
        style={{
          margin: 0,
          minHeight: "100dvh",
          display: "grid",
          placeItems: "center",
          fontFamily: "system-ui, -apple-system, Segoe UI, sans-serif",
          background: "#F5F4F0",
          color: "#121B26",
        }}
      >
        <main style={{ maxWidth: 480, padding: 24 }}>
          <p style={{ margin: 0, fontSize: 15, color: "#4B5462" }}>Ghumbo · error</p>
          <h1 style={{ margin: "12px 0", fontSize: 44, lineHeight: 0.95, fontWeight: 800, fontStretch: "condensed", letterSpacing: "-0.01em" }}>
            Something went wrong<span style={{ color: "#B83A2C" }}>.</span>
          </h1>
          <p style={{ margin: "0 0 20px", lineHeight: 1.5 }}>Try again in a moment.</p>
          <button
            type="button"
            onClick={() => retry()}
            style={{
              font: "inherit",
              padding: "12px 20px",
              fontWeight: 600,
              borderRadius: 999,
              border: 0,
              background: "#121B26",
              color: "#F5F4F0",
              cursor: "pointer",
            }}
          >
            Try again
          </button>
          {error.digest && <p style={{ marginTop: 20, fontSize: 13, opacity: 0.7 }}>Reference {error.digest}</p>}
        </main>
      </body>
    </html>
  );
}
