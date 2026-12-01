// Plain JavaScript on purpose: next.config.mjs imports this too, and it can't load TypeScript.

/** Where the site lives on GitHub Pages; pull-request previews build under preview/pr-N below it. */
export const PRODUCTION_BASE_PATH = "/restoboom-site";
/** The value a build served at a domain's root (restoboom.com on Vercel) sets: no basePath at all. */
const ROOT_BASE_PATH = "/";

const BASE_PATH_PATTERN = /^(\/[a-z0-9][a-z0-9._-]*)+$/i;

/**
 * The Next.js basePath for this build: production unless NEXT_PUBLIC_BASE_PATH
 * names another one (the preview workflow sets it) or "/" for a domain root.
 * @param {string | undefined} value the raw environment value
 * @returns {string}
 */
export function resolveBasePath(value) {
  if (!value) return PRODUCTION_BASE_PATH;
  if (value === ROOT_BASE_PATH) return "";
  if (!BASE_PATH_PATTERN.test(value)) {
    throw new Error(`Invalid NEXT_PUBLIC_BASE_PATH "${value}": use /segment/segment, no trailing slash`);
  }
  return value;
}

/**
 * Preview builds must not be indexed: NEXT_PUBLIC_NOINDEX=1 adds robots noindex to every page.
 * @param {string | undefined} value the raw environment value
 * @returns {boolean}
 */
export function isNoIndexBuild(value) {
  return value === "1";
}

/**
 * Moves static HTML written with production paths (public/404.html) to another basePath.
 * Only URLs are rewritten: a production path right after a quote or "(" (attributes, CSS url()).
 * @param {string} html
 * @param {string} basePath the resolved basePath of the build ("" at a domain root)
 * @returns {string}
 */
export function rebaseStaticHtml(html, basePath) {
  if (basePath === PRODUCTION_BASE_PATH) return html;
  return html.replace(new RegExp(`(["'(])${PRODUCTION_BASE_PATH}/`, "g"), `$1${basePath}/`);
}
