import { describe, expect, it } from "vitest";
import { frenchNonBreakingSpaces, HOME, PACKAGES, QUOTE_LABEL } from "@/lib/content";

// "garanti" as a claim is banned; the copy may still say it can't guarantee ("garantir", "Garantissez-vous").
const BANNED = /puissant|innovant|solution complète|seamless|robust|powerful|innovative|#1|best-in-class|guaranteed|\bgaranti(?:e|s|es)?\b/i;
/** The retired texting-platform pitch and its prices: none of it may come back into the marketing copy. */
const RETIRED_PITCH = /texto|\bSMS\b|appel manqué|missed call|15 secondes|15 seconds|LCAP|CASL|diagnostic gratuit|free diagnostic|\b149\b|\b449\b|1[\s\u00a0\u202f,]?299|réception automatisée|front desk/i;
const STAT = /\b\d{2,3}\s?%|\bx\d+\b|\d+\s?(clients|restaurants|customers)\b/i;

describe("copy deck rules", () => {
  it("FR and EN mirror each other section by section", () => {
    const { fr, en } = HOME;
    expect(en.platform.modules.length).toBe(fr.platform.modules.length);
    expect(en.steps.items.length).toBe(fr.steps.items.length);
    expect(en.compliance.items.length).toBe(fr.compliance.items.length);
    expect(en.faq.items.length).toBe(fr.faq.items.length);
    expect(en.samples.items.length).toBe(fr.samples.items.length);
    expect(Object.keys(en.hero.thread)).toEqual(Object.keys(fr.hero.thread));
  });

  it("uses no banned adjectives and no unsourced stats", () => {
    const all = JSON.stringify(HOME);
    expect(all).not.toMatch(BANNED);
    expect(all).not.toMatch(STAT);
  });

  it("keeps meta descriptions within the ~160 char snippet budget", () => {
    for (const c of Object.values(HOME)) expect(c.meta.description.length).toBeLessThanOrEqual(170);
  });
});

describe("Québec QSR offer", () => {
  it("never brings back the texting-platform pitch or its prices", () => {
    expect(JSON.stringify(HOME)).not.toMatch(RETIRED_PITCH);
    expect(JSON.stringify(PACKAGES)).not.toMatch(RETIRED_PITCH);
  });

  it("publishes no price: every package is quote-based and no dollar amount appears", () => {
    const all = JSON.stringify([HOME, PACKAGES, QUOTE_LABEL]);
    expect(all).not.toMatch(/\d\s?\$|\$\s?\d/);
    expect(QUOTE_LABEL).toEqual({ fr: "Sur soumission", en: "On quote" });
  });

  it("offers the two launch packages plus a custom quote, with the monthly one featured", () => {
    expect(PACKAGES.map((p) => p.id)).toEqual(["one-time", "monthly", "custom"]);
    expect(PACKAGES.filter((p) => p.featured).map((p) => p.id)).toEqual(["monthly"]);
    expect(PACKAGES.map((p) => p.name.fr)).toEqual(["Stratégie + tournage", "Stratégie + contenu mensuel", "Sur mesure"]);
  });

  it("labels the hero phone and the samples as illustrations, never as clients", () => {
    expect(HOME.fr.hero.thread.caption).toBe("Exemple illustratif, pas un client réel");
    expect(HOME.en.hero.thread.caption).toBe("Illustrative example, not a real client");
    expect(HOME.fr.samples.note).toContain("pas des clients réels");
    expect(HOME.en.samples.note).toContain("not real clients");
  });

  it("speaks to Québec fast food in both languages, not pizzerias alone", () => {
    for (const fmt of ["pizzerias", "casse-croûtes"]) {
      expect(HOME.fr.meta.description).toContain(fmt);
      expect(HOME.en.meta.description).toContain(fmt);
    }
    expect(HOME.fr.meta.description).toContain("restauration rapide");
    expect(JSON.stringify(HOME.fr)).not.toContain("volant");
    expect(HOME.en.meta.description).toContain("fast food");
    expect(JSON.stringify(HOME.en)).not.toMatch(/drive-through/i);
    expect(HOME.fr.hero.ctaPrimary).toBe("Parlons de votre resto");
    expect(HOME.en.hero.ctaPrimary).toBe("Let's talk about your restaurant");
  });

  it("keeps French typography in package copy (no breakable space before a colon)", () => {
    expect(PACKAGES[0].scope.fr).toContain("fois\u00a0:");
  });
});



describe("frenchNonBreakingSpaces", () => {
  it("binds ? ! : ; and guillemets to the preceding word", () => {
    expect(frenchNonBreakingSpaces("Où sont mes données ? Oui : « ARRET » !")).toBe("Où sont mes données\u00a0? Oui\u00a0: «\u00a0ARRET\u00a0»\u00a0!");
  });

  it("is applied to every french string, never to english", () => {
    expect(JSON.stringify(HOME.fr)).not.toMatch(/ [?!:;»]/);
    expect(HOME.en.faq.items[0].q).toBe("Who films and edits?");
  });
});
