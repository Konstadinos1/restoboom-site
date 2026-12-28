import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

type HeaderRule = { source: string; headers: { key: string; value: string }[] };
const config = JSON.parse(readFileSync(new URL("../../vercel.json", import.meta.url), "utf8")) as { headers?: HeaderRule[] };
const siteWide = new Map((config.headers ?? []).filter((r) => r.source === "/(.*)").flatMap((r) => r.headers.map((h) => [h.key.toLowerCase(), h.value] as const)));

describe("security headers on restoboom.com (Vercel)", () => {
  it("blocks MIME sniffing and framing (clickjacking)", () => {
    expect(siteWide.get("x-content-type-options")).toBe("nosniff");
    expect(siteWide.get("x-frame-options")).toBe("DENY");
    expect(siteWide.get("content-security-policy")).toContain("frame-ancestors 'none'");
  });

  it("does not leak full URLs (UTM, paths) to other sites", () => {
    expect(siteWide.get("referrer-policy")).toBe("strict-origin-when-cross-origin");
  });

  it("CSP does not restrict scripts or connections, so the 3D scene, the lead endpoint and a future analytics endpoint keep working", () => {
    const csp = siteWide.get("content-security-policy") ?? "";
    for (const directive of ["default-src", "script-src", "connect-src", "style-src", "img-src"]) expect(csp).not.toContain(directive);
  });

  it("denies device APIs the site never uses, and allows the microphone only for the site and LiveKit's voice demo", () => {
    const policy = siteWide.get("permissions-policy") ?? "";
    for (const feature of ["camera=()", "geolocation=()"]) expect(policy).toContain(feature);
    expect(policy).toContain('microphone=(self "https://cloud.livekit.io")');
    expect(policy).not.toMatch(/microphone=\(\*|microphone=\([^)]*\*/);
  });
});
