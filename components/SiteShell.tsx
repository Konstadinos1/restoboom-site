import type { ReactNode } from "react";
import { bricolage, instrumentSans } from "@/lib/fonts";
import { experimentBootScript } from "@/lib/experiments";
import type { Locale } from "@/lib/i18n";
import { organizationJsonLd } from "@/lib/seo";
import SiteHeader from "./SiteHeader";
import SiteFooter from "./SiteFooter";
import AnalyticsRuntime from "./AnalyticsRuntime";
import ConsentBanner from "./ConsentBanner";
import JsonLd from "./JsonLd";

/**
 * Shared <html> shell for both locale root layouts (FR at /, EN at /en/).
 * The inline script is a static constant authored here — no user input reaches it.
 */
export default function SiteShell({ locale, children }: { locale: Locale; children: ReactNode }) {
  return (
    <html lang={locale === "fr" ? "fr-CA" : "en-CA"} className={`${bricolage.variable} ${instrumentSans.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: experimentBootScript() }} />
        <JsonLd data={organizationJsonLd(locale)} />
      </head>
      <body>
        <SiteHeader locale={locale} />
        <main id="main" tabIndex={-1} className="outline-none">
          {children}
        </main>
        <SiteFooter locale={locale} />
        <ConsentBanner locale={locale} />
        <AnalyticsRuntime />
      </body>
    </html>
  );
}
