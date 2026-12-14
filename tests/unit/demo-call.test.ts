import { describe, expect, it } from "vitest";
import { DEMO_CALL, DEMO_CALL_MAX_MINUTES, demoCallConfig, parseDemoAudio, parseDemoPhone } from "@/lib/demoCall";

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

describe("demoCallConfig", () => {
  it("has no number and no recording when the build sets nothing (production today)", () => {
    expect(demoCallConfig({})).toEqual({ phone: null, audio: { fr: null, en: null } });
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

  it("uses none of the wording the owner ruled out", () => {
    const all = JSON.stringify([DEMO_CALL.fr, DEMO_CALL.en]);
    expect(all).not.toMatch(/service au volant|pilote|pilot|garanti|guarantee|enregistr\w* (?:de |des )?appels? (?:sont|est)|calls are recorded/i);
  });
});
