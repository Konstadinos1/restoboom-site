import { describe, expect, it } from "vitest";
import { captureUtm, forgetUtm, formatNanpPhone, leadFieldErrors, leadSchema, MAX_ORDERING_SYSTEM_LENGTH, normalizeNanpPhone, parseUtm, PILOT_SOURCE, pilotApplicationSchema, WEEKLY_CALL_BUCKETS } from "@/lib/lead";

const valid = { name: "Julie Tremblay", email: "Julie@Resto.ca", restaurant: "Resto du Coin", locale: "fr" as const, consent: true as const };

describe("normalizeNanpPhone", () => {
  it.each([
    ["(514) 555-0123", "+15145550123"],
    ["450-555-0199", "+14505550199"],
    ["438 555 0100", "+14385550100"],
    ["1 (514) 555-0123", "+15145550123"],
    ["+1 514.555.0123", "+15145550123"],
  ])("normalizes quebec number %s to E.164", (input, expected) => {
    expect(normalizeNanpPhone(input)).toBe(expected);
  });

  it.each(["555-0123", "(014) 555-0123", "(514) 155-0123", "2 514 555 0123", "", "abc"])("rejects invalid number %s", (input) => {
    expect(normalizeNanpPhone(input)).toBeNull();
  });

  it("formats E.164 back to the quebec display convention", () => {
    expect(formatNanpPhone("+15145550123")).toBe("(514) 555-0123");
  });
});

describe("leadSchema", () => {
  it("accepts a minimal valid lead and normalizes email + optional fields", () => {
    const out = leadSchema.parse(valid);
    expect(out.email).toBe("julie@resto.ca");
    expect(out.phone).toBeNull();
    expect(out.website_url).toBeNull();
    expect(out.locations).toBeNull();
  });

  it("stores a quebec phone as E.164", () => {
    expect(leadSchema.parse({ ...valid, phone: "(450) 555-0199" }).phone).toBe("+14505550199");
  });

  it("flags an invalid phone with a specific code", () => {
    const r = leadSchema.safeParse({ ...valid, phone: "12345" });
    expect(r.success).toBe(false);
    if (!r.success) expect(leadFieldErrors(r.error).phone).toBe("invalid_phone");
  });

  it("requires consent (CASL)", () => {
    const r = leadSchema.safeParse({ ...valid, consent: false });
    expect(r.success).toBe(false);
    if (!r.success) expect(Object.keys(leadFieldErrors(r.error))).toContain("consent");
  });

  it("rejects whitespace-only required fields", () => {
    const r = leadSchema.safeParse({ ...valid, name: "   ", restaurant: "" });
    expect(r.success).toBe(false);
    if (!r.success) expect(Object.keys(leadFieldErrors(r.error)).sort()).toEqual(["name", "restaurant"]);
  });

  it("rejects malformed email and non-http URLs", () => {
    const r = leadSchema.safeParse({ ...valid, email: "julie@", website_url: "javascript:alert(1)" });
    expect(r.success).toBe(false);
    if (!r.success) {
      const errs = leadFieldErrors(r.error);
      expect(errs.email).toBeDefined();
      expect(errs.website_url).toBe("invalid_url");
    }
  });

  it("rejects an unknown location bucket and a filled honeypot", () => {
    expect(leadSchema.safeParse({ ...valid, locations: "50" }).success).toBe(false);
    expect(leadSchema.safeParse({ ...valid, company_website: "spam.example" }).success).toBe(false);
  });

  it("accepts its own output again, as the Edge Function re-validates what the form sends", () => {
    const sent = leadSchema.parse({ name: "Julie", email: "julie@resto.ca", restaurant: "Resto", website_url: "", locale: "fr", consent: true });
    expect(sent.website_url).toBeNull();
    expect(sent.utm_source).toBeNull();
    const received = leadSchema.safeParse(JSON.parse(JSON.stringify(sent)));
    expect(received.success).toBe(true);
    expect(received.data).toEqual(sent);
  });

  it("enforces the maximum text length boundary", () => {
    expect(leadSchema.safeParse({ ...valid, name: "a".repeat(200) }).success).toBe(true);
    expect(leadSchema.safeParse({ ...valid, name: "a".repeat(201) }).success).toBe(false);
  });
});

describe("UTM attribution", () => {
  const memoryStorage = () => {
    const m = new Map<string, string>();
    return { getItem: (k: string) => m.get(k) ?? null, setItem: (k: string, v: string) => void m.set(k, v) };
  };

  it("parses only known utm keys", () => {
    expect(parseUtm("?utm_source=google&utm_medium=cpc&foo=bar")).toEqual({ utm_source: "google", utm_medium: "cpc" });
  });

  it("keeps first-touch params for later pages in the session", () => {
    const s = memoryStorage();
    captureUtm(s, "?utm_campaign=laval-fall");
    expect(captureUtm(s, "")).toEqual({ utm_campaign: "laval-fall" });
  });

  it("without consent keeps the params in memory only, never in storage (Law 25)", () => {
    forgetUtm();
    const s = memoryStorage();
    expect(captureUtm(null, "?utm_source=google")).toEqual({ utm_source: "google" });
    expect(captureUtm(s, "")).toEqual({ utm_source: "google" });
    expect(s.getItem("rb_utm")).toBeNull();
  });

  it("survives corrupted storage", () => {
    forgetUtm();
    const s = memoryStorage();
    s.setItem("rb_utm", "{not json");
    expect(captureUtm(s, "")).toEqual({});
  });
});

describe("pilotApplicationSchema (« Appels IA » application)", () => {
  const pilot = { ...valid, source: PILOT_SOURCE, locations: "2-5" as const, pilot_weekly_calls: "300-700" as const, pilot_ordering_system: "  Caisse Lightspeed  " };

  it("accepts a complete application and trims the ordering system", () => {
    const out = pilotApplicationSchema.parse(pilot);
    expect(out).toMatchObject({ source: "appels-ia-pilot", locations: "2-5", pilot_weekly_calls: "300-700", pilot_ordering_system: "Caisse Lightspeed" });
  });

  it("requires the three pilot answers: calls a week, locations and ordering system", () => {
    const result = pilotApplicationSchema.safeParse({ ...valid, source: PILOT_SOURCE });
    expect(result.success).toBe(false);
    if (!result.success) expect(Object.keys(leadFieldErrors(result.error)).sort()).toEqual(["locations", "pilot_ordering_system", "pilot_weekly_calls"]);
  });

  it("rejects a blank ordering system, an unknown call bucket and an over-long answer", () => {
    expect(pilotApplicationSchema.safeParse({ ...pilot, pilot_ordering_system: "   " }).success).toBe(false);
    expect(pilotApplicationSchema.safeParse({ ...pilot, pilot_weekly_calls: "a lot" }).success).toBe(false);
    expect(pilotApplicationSchema.safeParse({ ...pilot, pilot_ordering_system: "x".repeat(MAX_ORDERING_SYSTEM_LENGTH + 1) }).success).toBe(false);
  });

  it("only takes the pilot source, so a diagnostic request can't pass as an application", () => {
    expect(pilotApplicationSchema.safeParse({ ...pilot, source: "marketing-site" }).success).toBe(false);
  });

  it("offers every call bucket, including 'I don't know'", () => {
    expect(WEEKLY_CALL_BUCKETS).toEqual(["lt100", "100-300", "300-700", "700+", "unknown"]);
  });
});

describe("leadSchema with the pilot answers (what the Edge Function validates)", () => {
  it("keeps a diagnostic request valid with no pilot answers, stored as null", () => {
    const out = leadSchema.parse(valid);
    expect(out.pilot_weekly_calls).toBeNull();
    expect(out.pilot_ordering_system).toBeNull();
  });

  it("re-validates an already parsed application unchanged (browser output → Edge Function input)", () => {
    const parsed = pilotApplicationSchema.parse({ ...valid, source: PILOT_SOURCE, locations: "6+", pilot_weekly_calls: "700+", pilot_ordering_system: "Papier" });
    expect(leadSchema.parse(parsed)).toMatchObject({ pilot_weekly_calls: "700+", pilot_ordering_system: "Papier", source: PILOT_SOURCE });
  });
});
