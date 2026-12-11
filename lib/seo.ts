import type { Metadata } from "next";
import { absoluteUrl, BRAND_NAME, CONTACT_EMAIL, ROUTE_PAIRS, SITE_URL } from "./site";
import type { Locale } from "./i18n";

const OG_IMAGE = { fr: "/og-fr.png", en: "/og-en.png" } as const;
const OG_SIZE = { width: 1200, height: 630 };

/** canonical + hreflang (fr-CA, en-CA, x-default → French, Quebec French primacy). */
export function pageAlternates(locale: Locale, path: string): Metadata["alternates"] {
  const pair = ROUTE_PAIRS.find((p) => p[locale] === path);
  if (!pair) throw new Error(`Unknown route for alternates: ${locale} ${path}`);
  return {
    canonical: absoluteUrl(path),
    languages: { "fr-CA": absoluteUrl(pair.fr), "en-CA": absoluteUrl(pair.en), "x-default": absoluteUrl(pair.fr) },
  };
}

/** Full per-page metadata: title, description, alternates, Open Graph, Twitter. */
export function pageMetadata(opts: { locale: Locale; path: string; title: string; description: string; absoluteTitle?: boolean }): Metadata {
  const image = { url: absoluteUrl(OG_IMAGE[opts.locale]), ...OG_SIZE, alt: opts.title };
  return {
    title: opts.absoluteTitle ? { absolute: opts.title } : opts.title,
    description: opts.description,
    alternates: pageAlternates(opts.locale, opts.path),
    openGraph: {
      type: "website",
      siteName: BRAND_NAME,
      locale: opts.locale === "fr" ? "fr_CA" : "en_CA",
      alternateLocale: opts.locale === "fr" ? ["en_CA"] : ["fr_CA"],
      url: absoluteUrl(opts.path),
      title: opts.title,
      description: opts.description,
      images: [image],
    },
    twitter: { card: "summary_large_image", title: opts.title, description: opts.description, images: [image.url] },
  };
}

type JsonLd = Record<string, unknown>;

export function organizationJsonLd(locale: Locale): JsonLd {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": `${SITE_URL}/#organization`,
    name: BRAND_NAME,
    url: absoluteUrl(locale === "fr" ? "/" : "/en/"),
    logo: absoluteUrl("/icon-512.png"),
    email: CONTACT_EMAIL,
    areaServed: { "@type": "AdministrativeArea", name: "Québec, Canada" },
    knowsLanguage: ["fr-CA", "en-CA"],
  };
}

/** Where the 2027 plan films first (Laval, Greater Montréal); the market is Québec quick-service restaurants. */
const SERVICE_AREAS = ["Laval", "Montréal"] as const;

/** The marketing service, with no price or offer: packages are quote-based until the owner publishes rates. */
export function serviceJsonLd(locale: Locale, name: string, description: string): JsonLd {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name,
    serviceType: locale === "fr" ? "Stratégie marketing et production de vidéos courtes" : "Marketing strategy and short-form video production",
    audience: { "@type": "BusinessAudience", audienceType: locale === "fr" ? "Pizzerias, casse-croûtes et restos avec service au volant" : "Pizzerias, casse-croûtes and drive-through restaurants" },
    areaServed: SERVICE_AREAS.map((city) => ({ "@type": "City", name: city })),
    availableLanguage: ["fr-CA", "en-CA"],
    inLanguage: locale === "fr" ? "fr-CA" : "en-CA",
    description,
    provider: { "@id": `${SITE_URL}/#organization` },
  };
}

export function faqJsonLd(items: readonly { q: string; a: string }[]): JsonLd {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((i) => ({ "@type": "Question", name: i.q, acceptedAnswer: { "@type": "Answer", text: i.a } })),
  };
}

/** JSON for a <script type="application/ld+json">: escape "<" so content can never close the tag. */
export function serializeJsonLd(data: JsonLd | JsonLd[]): string {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}
