// Fails if a build made without NEXT_PUBLIC_CONCIERGE ships the website concierge.
// Run after `npm run build` (production settings): the chat button must be absent from every page.
import { readdir, readFile } from "node:fs/promises";
import { join } from "node:path";

const OUT_DIR = "out";
const MARKER = "concierge-launcher";

async function htmlFiles(dir) {
  const entries = await readdir(dir, { withFileTypes: true });
  const nested = await Promise.all(entries.map((e) => (e.isDirectory() ? htmlFiles(join(dir, e.name)) : e.name.endsWith(".html") ? [join(dir, e.name)] : [])));
  return nested.flat();
}

const files = await htmlFiles(OUT_DIR);
const leaking = [];
for (const file of files) if ((await readFile(file, "utf8")).includes(MARKER)) leaking.push(file);
if (files.length === 0) {
  console.error(`No HTML found in ${OUT_DIR}/. Run the production build first.`);
  process.exit(1);
}
if (leaking.length > 0) {
  console.error(`The concierge is on in a production build:\n${leaking.join("\n")}`);
  process.exit(1);
}
console.log(`Concierge off: checked ${files.length} pages.`);
