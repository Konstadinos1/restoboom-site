// Writes public/404.html: GitHub Pages serves it for any missing URL, so it is plain static HTML
// (no Next.js) with absolute production paths. Colours and fonts are the site's own
// (tests/unit/not-found-page.test.ts checks them against app/globals.css). `npm run build` copies it into out/.
// Usage: npm run not-found
import { writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { PRODUCTION_BASE_PATH } from "../lib/basePath.mjs";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const at = (path) => `${PRODUCTION_BASE_PATH}${path}`;

const NOT_FOUND_COLORS = { navy: "#15213b", inkSoft: "#33405c", ketchup: "#d3261a", ketchupDeep: "#a91d13", mustard: "#f4b400" };
const C = NOT_FOUND_COLORS;

const css = `
@font-face{font-family:Bricolage;src:url(${at("/fonts/bricolage-grotesque-latin-opsz-wght.woff2")}) format("woff2");font-weight:200 800;font-display:swap}
@font-face{font-family:Instrument;src:url(${at("/fonts/instrument-sans-latin-wght.woff2")}) format("woff2");font-weight:400 700;font-display:swap}
*{box-sizing:border-box}html,body{margin:0}
body{min-height:100vh;background:#fff;color:${C.navy};font:17px/1.55 Instrument,system-ui,-apple-system,"Segoe UI",sans-serif;-webkit-font-smoothing:antialiased}
.wrap{max-width:1200px;margin:0 auto;padding:0 2.5rem}
header .wrap{display:flex;align-items:center;min-height:5.5rem}
.logo{font:800 1.75rem/1 Bricolage,system-ui,sans-serif;letter-spacing:-.02em;color:${C.navy};text-decoration:none}
main .wrap{padding-top:3.5rem;padding-bottom:6rem}
.digits{margin:0;font:800 clamp(6rem,4rem + 10vw,11rem)/.85 Bricolage,system-ui,sans-serif;letter-spacing:-.05em;color:${C.ketchup}}
h1{margin:1.5rem 0 0;max-width:13em;font:800 clamp(2.2rem,1.5rem + 2.9vw,3.5rem)/1.02 Bricolage,system-ui,sans-serif;letter-spacing:-.03em;text-wrap:balance}
.lede{margin:1.4rem 0 0;max-width:34em;font-size:1.2rem;color:${C.inkSoft}}
.row{display:flex;flex-wrap:wrap;gap:.9rem;margin-top:2.25rem}
.btn{display:inline-flex;align-items:center;min-height:3rem;padding:.85rem 1.6rem;border-radius:999px;font-weight:700;text-decoration:none;transition:background-color .15s,color .15s}
.primary{background:${C.ketchup};color:#fff}.primary:hover{background:${C.ketchupDeep}}
.outline{border:2px solid ${C.navy};color:${C.navy};font-weight:600}.outline:hover{background:${C.navy};color:#fff}
:focus-visible{outline:3px solid ${C.ketchup};outline-offset:3px;border-radius:6px}
::selection{background:${C.mustard};color:${C.navy}}
@media (max-width:767px){.wrap{padding:0 1.25rem}main .wrap{padding-top:2rem}}`;

const html = `<!doctype html>
<html lang="fr-CA">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <meta name="robots" content="noindex" />
    <meta name="theme-color" content="#ffffff" />
    <title>Page introuvable — RestoBoom</title>
    <link rel="icon" href="${at("/favicon.svg")}" type="image/svg+xml" />
    <style>${css}
    </style>
  </head>
  <body>
    <header><div class="wrap"><a class="logo" href="${at("/")}">RestoBoom</a></div></header>
    <main>
      <div class="wrap">
        <p class="digits" aria-hidden="true">404</p>
        <h1>Cette page a changé d'adresse.</h1>
        <p class="lede">La page que vous cherchez n'existe pas (ou plus). <span lang="en">This page doesn't exist (anymore).</span></p>
        <div class="row">
          <a class="btn primary" href="${at("/")}">Retour à l'accueil</a>
          <a class="btn outline" href="${at("/diagnostic/")}">Diagnostic gratuit</a>
          <a class="btn outline" href="${at("/en/")}" lang="en">English</a>
        </div>
      </div>
    </main>
  </body>
</html>
`;

writeFileSync(join(root, "public/404.html"), html);
console.log("Wrote public/404.html");
