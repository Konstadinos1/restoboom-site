// Renders brand PNGs (OG cards, app icons) from HTML with Playwright, in the site's own fonts and colours.
// Usage: node scripts/generate-images.mjs   (outputs into public/)
import { chromium } from "@playwright/test";
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const font = (f) => `url(data:font/woff2;base64,${readFileSync(join(root, "app/fonts", f)).toString("base64")}) format("woff2")`;
const favicon = readFileSync(join(root, "public/favicon.svg"), "utf8");
const FONT_CSS = `
@font-face{font-family:B;src:${font("bricolage-grotesque-latin-opsz-wght.woff2")};font-weight:200 800}
@font-face{font-family:I;src:${font("instrument-sans-latin-wght.woff2")};font-weight:400 700}`;

const OG = {
  fr: {
    h: "Du contenu qui donne envie de commander.",
    sub: "Stratégie et vidéos courtes pour pizzerias, casse-croûtes et restos au volant.",
    band: "Restos rapides du Québec. Français québécois d'abord.",
    reply: "Parfait, on l'approuve&nbsp;!",
    text: "Votre clip est monté&nbsp;: votre plat vedette, de la cuisine au comptoir.",
  },
  en: {
    h: "Content that makes people want to order.",
    sub: "Strategy and short-form video for pizzerias, casse-croûtes and drive-throughs.",
    band: "Québec quick-service restaurants. French first.",
    reply: "Looks great, approved!",
    text: "Your clip is edited: your signature dish, from kitchen to counter.",
  },
};

const ogHtml = (t) => `<!doctype html><html><head><style>${FONT_CSS}
*{margin:0;box-sizing:border-box}body{width:1200px;height:630px;background:#fff;color:#1f1411;font-family:I;position:relative;overflow:hidden}
.logo{position:absolute;left:72px;top:56px;font:800 40px/1 B;letter-spacing:-.02em}
.c{position:absolute;left:72px;top:140px;width:690px}
h1{font:800 76px/.98 B;letter-spacing:-.035em}
p{margin-top:26px;font-size:28px;color:#4d3e3a}
.band{position:absolute;left:0;right:0;bottom:0;height:92px;background:#d3261a;color:#fff;font-size:26px;font-weight:600;display:flex;align-items:center;padding:0 72px}
.phone{position:absolute;right:84px;top:58px;width:300px;height:520px;border-radius:40px;background:#1f1411;padding:12px;transform:rotate(3deg)}
.screen{height:100%;border-radius:30px;background:#faf4f1;padding:26px 16px;display:flex;flex-direction:column;gap:12px}
.b{max-width:86%;padding:12px 14px;font-size:19px;line-height:1.35;border-radius:18px 18px 18px 6px;background:#fff;border:1px solid #ebe1dd}
.o{align-self:flex-end;border:0;border-radius:18px 18px 6px 18px;background:#d3261a;color:#fff}
</style></head><body><div class="logo">RestoBoom</div>
<div class="c"><h1>${t.h}</h1><p>${t.sub}</p></div>
<div class="phone"><div class="screen"><div class="b">${t.text}</div><div class="b o">${t.reply}</div></div></div>
<div class="band">${t.band}</div></body></html>`;

const iconHtml = (size) => `<!doctype html><html><head><style>*{margin:0}body{width:${size}px;height:${size}px;background:#d3261a}svg{width:100%;height:100%;display:block}</style></head><body>${favicon}</body></html>`;

const browser = await chromium.launch({ executablePath: process.env.PW_CHROMIUM_PATH || undefined });
try {
  const page = await browser.newPage();
  for (const [locale, t] of Object.entries(OG)) {
    await page.setViewportSize({ width: 1200, height: 630 });
    await page.setContent(ogHtml(t));
    await page.evaluate(() => document.fonts.ready);
    await page.screenshot({ path: join(root, `public/og-${locale}.png`) });
  }
  for (const [name, size] of [["icon-192.png", 192], ["icon-512.png", 512], ["apple-touch-icon.png", 180]]) {
    await page.setViewportSize({ width: size, height: size });
    await page.setContent(iconHtml(size));
    await page.screenshot({ path: join(root, "public", name) });
  }
  console.log("Generated OG images and icons in public/");
} finally {
  await browser.close();
}
