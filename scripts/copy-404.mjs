// Copies public/404.html into out/ for the basePath this build was made for. The file is written
// with production paths (scripts/generate-404.mjs); a domain-root or preview build must not point
// its 404 at /restoboom-site/ files it doesn't serve. Runs as the last step of `npm run build`.
import { readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { rebaseStaticHtml, resolveBasePath } from "../lib/basePath.mjs";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const html = readFileSync(join(root, "public", "404.html"), "utf8");
writeFileSync(join(root, "out", "404.html"), rebaseStaticHtml(html, resolveBasePath(process.env.NEXT_PUBLIC_BASE_PATH)));
