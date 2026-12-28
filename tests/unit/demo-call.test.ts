import { describe, expect, it } from "vitest";
import { DEMO_CALL, DEMO_CALL_MAX_MINUTES, demoCallConfig, formatCallTime, mockCallDelays, parseDemoAgent, parseDemoAudio, parseDemoPhone } from "@/lib/demoCall";

describe("parseDemoPhone", () => {
  it("reads a Montréal number written in E.164 and shows it the Québec way", () => {
    expect(parseDemoPhone("+15145550100")).toEqual({ e164: "+15145550100", display: "(514) 555-0100" });
  });

  it("accepts the usual ways of writing a 450 or 438 number", () => {
    for (const raw of ["450-555-0123", "(450) 555-0123", "1 450 555 0123", " +1 (450) 555.0123 "]) {
      expect(parseDemoPhone(raw)).toEqual({ e164: "+14505550123", display: "(450) 555-0123" });
    }
    expect(parseDemoPhone("4385550199")?.display).toBe("(438) 555-0199");
  });

  it("gives null for an empty, partial, foreign or malformed number, so the page shows « bientôt » instead of a dead link", () => {
    for (const raw of [undefined, "", "   ", "555-0100", "+33 1 23 45 67 89", "+1 014 555 0100", "+1 514 155 0100", "514-555-01000", "tel:+15145550100", "514 555 0100 ext 2", "javascript:alert(1)"]) {
      expect(parseDemoPhone(raw)).toBeNull();
    }
  });
});

describe("parseDemoAudio", () => {
  it("keeps a site path to an audio file or an https URL", () => {
    expect(parseDemoAudio("/audio/demo-fr.mp3")).toBe("/audio/demo-fr.mp3");
    expect(parseDemoAudio("https://cdn.example.com/demo.m4a")).toBe("https://cdn.example.com/demo.m4a");
  });

  it("drops http, protocol-relative, script and non-audio values", () => {
    for (const raw of [undefined, "", "http://cdn.example.com/demo.mp3", "//evil.example/demo.mp3", "javascript:alert(1)", "/audio/demo.exe", "audio/demo.mp3", "/audio/../x.txt"]) {
      expect(parseDemoAudio(raw)).toBeNull();
    }
  });
});

describe("parseDemoAgent", () => {
  it("keeps a LiveKit agent id", () => {
    expect(parseDemoAgent(" CA_9PP9wSPGPDLB ")).toBe("CA_9PP9wSPGPDLB");
    expect(demoCallConfig({ NEXT_PUBLIC_AI_CALLS_DEMO_LIVEKIT_AGENT: "CA_9PP9wSPGPDLB" }).agent).toBe("CA_9PP9wSPGPDLB");
  });

  it("gives null for anything else, a key or markup above all, so nothing private or broken lands in the page", () => {
    for (const raw of [undefined, "", "CA_", "APIabc123", "lk_live_secret", 'CA_abc123" onload="x', "https://cloud.livekit.io/CA_abc123"]) {
      expect(parseDemoAgent(raw)).toBeNull();
    }
  });
});

describe("demoCallConfig", () => {
  it("has no number, no assistant and no recording when the build sets nothing (production today)", () => {
    expect(demoCallConfig({})).toEqual({ phone: null, agent: null, audio: { fr: null, en: null } });
  });

  it("reads each locale's recording on its own", () => {
    const config = demoCallConfig({ NEXT_PUBLIC_AI_CALLS_DEMO_PHONE: "+15145550100", NEXT_PUBLIC_AI_CALLS_DEMO_AUDIO_FR: "/audio/fr.mp3" });
    expect(config.phone?.e164).toBe("+15145550100");
    expect(config.audio).toEqual({ fr: "/audio/fr.mp3", en: null });
  });
});

describe("demo copy", () => {
  it("says early, in both languages, that the pizzeria is made up and that it's a RestoBoom demo", () => {
    expect(DEMO_CALL.fr.lines[0]).toMatchObject({ who: "assistant" });
    expect(DEMO_CALL.fr.lines[0].text).toMatch(/démo de RestoBoom.*inventée/);
    expect(DEMO_CALL.en.lines[0].text).toMatch(/RestoBoom's demo assistant.*made up/);
  });

  it("sends the allergy question to staff and never says a dish is safe", () => {
    for (const locale of ["fr", "en"] as const) {
      const last = DEMO_CALL[locale].lines.at(-1);
      expect(last?.who).toBe("assistant");
      expect(last?.text).toMatch(locale === "fr" ? /je ne confirme jamais qu'un plat est sans danger/ : /I never confirm that a dish is safe/);
    }
  });

  it("states the call limit and that no real order is taken", () => {
    expect(DEMO_CALL.fr.callNote).toContain(`${DEMO_CALL_MAX_MINUTES} minutes`);
    expect(DEMO_CALL.fr.callNote).toContain("aucune vraie commande");
    expect(DEMO_CALL.en.callNote).toContain("no real order is taken");
    expect(DEMO_CALL.fr.call("(514) 555-0100")).toBe("Appeler le (514) 555-0100");
  });

  it("says before the visitor talks that it's an AI, a demo, made up, no real order, and that LiveKit records the conversation", () => {
    for (const phrase of ["Démo de RestoBoom", "assistant IA", "n'existe pas", "aucune vraie commande", "enregistrée par LiveKit", "renseignement personnel"]) {
      expect(DEMO_CALL.fr.talk.note.replace(/\u00a0/g, " ")).toContain(phrase);
    }
    for (const phrase of ["RestoBoom demo", "AI assistant", "doesn't exist", "no real order", "recorded by LiveKit", "personal information"]) {
      expect(DEMO_CALL.en.talk.note).toContain(phrase);
    }
  });

  it("uses none of the wording the owner ruled out", () => {
    const all = JSON.stringify([DEMO_CALL.fr, DEMO_CALL.en]);
    expect(all).not.toMatch(/service au volant|pilote|pilot|garanti|guarantee|enregistr\w* (?:de |des )?appels? (?:sont|est)|calls are recorded/i);
  });
});

describe("mock call timing", () => {
  it("plays each locale's call in about 30 seconds", () => {
    for (const locale of ["fr", "en"] as const) {
      const total = mockCallDelays(DEMO_CALL[locale].lines).reduce((a, b) => a + b, 0);
      expect(total).toBeGreaterThan(20_000);
      expect(total).toBeLessThan(36_000);
    }
  });

  it("waits longer after a longer line", () => {
    const delays = mockCallDelays([{ who: "assistant", text: "Allô" }, { who: "caller", text: "x".repeat(100) }, { who: "assistant", text: "ok" }]);
    expect(delays[0]).toBeLessThan(delays[1]);
    expect(delays[2]).toBeGreaterThan(delays[1]);
  });

  it("formats the call timer as m:ss", () => {
    expect(formatCallTime(0)).toBe("0:00");
    expect(formatCallTime(9_999)).toBe("0:09");
    expect(formatCallTime(61_000)).toBe("1:01");
    expect(formatCallTime(-5)).toBe("0:00");
  });

  it("offers five tap-to-ask questions per locale, and the order question never takes an order", () => {
    expect(DEMO_CALL.fr.mock.asks).toHaveLength(5);
    expect(DEMO_CALL.en.mock.asks).toHaveLength(5);
    expect(DEMO_CALL.fr.mock.asks.find((a) => a.q.startsWith("J'aimerais commander"))?.a).toContain("pas de vraie commande");
    expect(DEMO_CALL.en.mock.asks.find((a) => a.q.startsWith("I'd like to order"))?.a).toContain("don't take real orders");
    expect(DEMO_CALL.fr.mock.asks.find((a) => a.q.startsWith("J'aimerais commander"))?.a).toContain("je prendrais votre commande");
    expect(DEMO_CALL.en.mock.asks.find((a) => a.q.startsWith("I'd like to order"))?.a).toContain("I'd take your order");
  });
});
