import type { Metadata, Viewport } from "next";
import "../globals.css";
import { assetPath, BRAND_NAME } from "@/lib/site";

/** /admin is the owner's back office: never indexed, never in the sitemap, French only. */
export const metadata: Metadata = {
  title: `Administration — ${BRAND_NAME}`,
  robots: { index: false, follow: false, nocache: true },
  icons: { icon: [{ url: assetPath("/favicon.svg"), type: "image/svg+xml" }] },
  referrer: "no-referrer",
};

export const viewport: Viewport = { themeColor: "#FAF4F1", colorScheme: "light" };

// Colours are set here, not inherited from the site CSS, so the back office stays the same whatever the public pages do.
const ADMIN_FONT = 'system-ui, -apple-system, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif';

export default function AdminRootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr-CA">
      <body style={{ fontFamily: ADMIN_FONT, background: "#FAF4F1", color: "#1F1411", fontSize: 16 }}>{children}</body>
    </html>
  );
}
