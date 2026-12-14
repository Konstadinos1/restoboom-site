/**
 * Single source of truth for site-wide constants. Everything that builds an
 * absolute URL (canonical, sitemap, JSON-LD, OG) must go through here so the
 * domain and the basePath only change in one place.
 */
import { isNoIndexBuild, resolveBasePath } from "./basePath.mjs";

/** The production domain. The GitHub Pages copy and previews canonicalize here, so they never compete with it. */
export const PRODUCTION_SITE_URL = "https://restoboom.com";
/** Where this build is served: "" at restoboom.com, /restoboom-site on GitHub Pages, deeper for a preview. */
export const BASE_PATH = resolveBasePath(process.env.NEXT_PUBLIC_BASE_PATH);
/** Canonical, sitemap, JSON-LD and OG URLs always name production. */
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || PRODUCTION_SITE_URL).replace(/\/$/, "");
/** Pull-request previews: every page gets robots noindex. */
export const NOINDEX = isNoIndexBuild(process.env.NEXT_PUBLIC_NOINDEX);
export const CONTACT_EMAIL = process.env.NEXT_PUBLIC_CONTACT_EMAIL || "bonjour@restoboom.com";
export const BRAND_NAME = "RestoBoom";

export type RoutePair = { fr: string; en: string; priority: number };

/** Every indexable page, as FR ↔ EN pairs. Paths end with "/" (trailingSlash: true). */
export const ROUTE_PAIRS: readonly RoutePair[] = [
  { fr: "/", en: "/en/", priority: 1 },
  { fr: "/tarifs/", en: "/en/pricing/", priority: 0.9 },
  { fr: "/diagnostic/", en: "/en/diagnostic/", priority: 0.9 },
  { fr: "/appels-ia/", en: "/en/ai-calls/", priority: 0.7 },
  { fr: "/sur-mesure/", en: "/en/custom/", priority: 0.6 },
  { fr: "/confidentialite/", en: "/en/privacy/", priority: 0.3 },
  { fr: "/conditions/", en: "/en/terms/", priority: 0.3 },
];

/** Absolute URL for a site path, basePath included. */
export function absoluteUrl(path: string): string {
  const normalized = path.startsWith("/") ? path : `/${path}`;
  return `${SITE_URL}${normalized}`;
}

/** Path of a file in /public, prefixed with basePath (plain <img>/<link> don't get it automatically). */
export function assetPath(path: string): string {
  return `${BASE_PATH}${path.startsWith("/") ? path : `/${path}`}`;
}
