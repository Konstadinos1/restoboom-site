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

export const viewport: Viewport = { themeColor: "#F5F6F8", colorScheme: "light" };

const ADMIN_FONT = 'system-ui, -apple-system, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif';

export default function AdminRootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr-CA">
      <body style={{ fontFamily: ADMIN_FONT, background: "#F5F6F8", fontSize: 16 }}>{children}</body>
    </html>
  );
}
