import localFont from "next/font/local";

/**
 * Bricolage Grotesque for headlines and prices, Instrument Sans for everything else (both SIL OFL 1.1,
 * latin subset, variable). Self-hosted: no third-party font requests. "swap" keeps text visible
 * immediately; next/font sizes the fallback to the real metrics, so the swap barely moves anything.
 */
export const bricolage = localFont({
  src: [{ path: "../app/fonts/bricolage-grotesque-latin-opsz-wght.woff2", weight: "200 800", style: "normal" }],
  variable: "--font-bricolage",
  display: "swap",
  adjustFontFallback: "Arial",
});

export const instrumentSans = localFont({
  src: [{ path: "../app/fonts/instrument-sans-latin-wght.woff2", weight: "400 700", style: "normal" }],
  variable: "--font-instrument",
  display: "swap",
  adjustFontFallback: "Arial",
});
